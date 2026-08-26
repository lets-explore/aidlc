import {
  AgentHarnessConstitutionSetupResponse,
  BrownfieldStepResponse,
  BugfixStepResponse,
  AgentHarnessInitializeOptions,
  IAgentHarnessService
} from './IAgentHarnessService';
import { CopilotClient, CopilotSession, approveAll } from "@github/copilot-sdk";
import { randomUUID } from 'crypto';
import { spawnSync } from 'child_process';
import * as fs from 'fs';
import path from 'path';

type BrownfieldSessionRecord = {
  client: CopilotClient;
  userSession: CopilotSession;
  step: string;
  timeoutHandle: NodeJS.Timeout;
};

type BugfixSessionRecord = {
  client: CopilotClient;
  userSession: CopilotSession;
  workItemNumber: string;
  prompt: string;
  timeoutHandle: NodeJS.Timeout;
};

type BrownfieldPromptDetails = {
  requiresInput: boolean;
  promptQuestion?: string;
  options: string[];
};

export class GithubCopilotService implements IAgentHarnessService {
  private static readonly BROWNFIELD_SESSION_TTL_MS = 10 * 60 * 1000;
  private static readonly brownfieldSessions = new Map<string, BrownfieldSessionRecord>();
  private static readonly BUGFIX_SESSION_TTL_MS = 30 * 60 * 1000;
  private static readonly bugfixSessions = new Map<string, BugfixSessionRecord>();

  private initialized = false;
  private patToken = '';
  private clonedRepoPath = '';

  public async initialize(_options?: AgentHarnessInitializeOptions): Promise<string> {
    this.patToken = String(_options?.patToken ?? '').trim();
    this.clonedRepoPath = String(_options?.clonedRepoPath ?? '').trim();

    // 1. Pass a token directly to the client instance
    const client = new CopilotClient({
      gitHubToken: this.patToken,
        useLoggedInUser: false // Disables looking for local machine CLI credentials
    });

    await client.start();

    // 2. Alternatively, pass unique tokens per-session (ideal for multi-user web apps)
    const userSession = await client.createSession({
        model: "auto",
        workingDirectory: this.clonedRepoPath,
        gitHubToken: this.patToken,  // Unique to the calling user
        enableConfigDiscovery: true,            // Automatically discovers local workspace workspace configuration    
        onPermissionRequest: approveAll
    });

    // 5. Use the session (Example: verifying the workspace context)
    // The SDK automatically extracts the branch, repo name, and git details
    const response = await userSession
      .sendAndWait("Act as a techno-functional solution architect. Summarize this repository's architectural design and business value. Describe the high-level system components, the primary workflows, and the core business problems solved. Keep the response under 100 words.")
      .then((result: unknown) => {
        if (result && typeof result === 'object') {
          const messageEnvelope = result as {
            data?: {
              content?: unknown;
            };
          };

          if (typeof messageEnvelope.data?.content === 'string') {
            return messageEnvelope.data.content;
          }
        }

        return '';
      });
    
    await client.stop();
    
    this.initialized = true;

    return response;
  }

  public async graphConversation(input: string): Promise<string> {
    if (!this.initialized) {
      throw new Error('GithubCopilotService must be initialized before graphConversation is called.');
    }

    const prompt = String(input || '').trim();
    if (!prompt) {
      return '';
    }

    const client = new CopilotClient({
      gitHubToken: this.patToken,
      useLoggedInUser: false
    });

    try {
      await client.start();

      const userSession = await client.createSession({
        model: 'auto',
        workingDirectory: this.clonedRepoPath,
        gitHubToken: this.patToken,
        enableConfigDiscovery: true,
        onPermissionRequest: approveAll
      });

      const graphQueryPrompt = [
        `/graphify query ${prompt}`
      ].join('\n');

      const result = await userSession.sendAndWait(graphQueryPrompt, 60000);
      return this.extractContent(result);
    } finally {
      await client.stop();
    }
  }

  public async executeBugfixStep(step: string, workItemNumber: string, prompt: string, workflowId: string): Promise<BugfixStepResponse> {
    if (!this.initialized) {
      throw new Error('GithubCopilotService must be initialized before executeBugfixStep is called.');
    }

    const normalizedStep = String(step || '').trim().toLowerCase();
    const normalizedWorkItemNumber = String(workItemNumber || '').trim();
    const normalizedPrompt = String(prompt || '').trim();
    const normalizedWorkflowId = String(workflowId || '').trim();
    if (!normalizedStep || (!normalizedWorkItemNumber && !normalizedPrompt)) {
      throw new Error('step, and either workItemNumber or prompt are required for executeBugfixStep.');
    }

    const stepInstructions: Record<string, string> = {
      assess: 'Assess the reported bug, identify likely root causes, and list the files or components that should be inspected. Do not modify files.',
      fix: 'Design and implement the smallest appropriate fix for the reported bug. Summarize the files changed and decisions made.',
      test: 'Validate the reported bug fix with focused tests or checks. Summarize the commands run and their results.'
    };
    const instruction = stepInstructions[normalizedStep] || `Execute the ${normalizedStep} bug-fix step.`;
    const bugFixPrompt = [
      instruction,
      `/speckit.bug.${normalizedStep}`,
      `Work item: ${normalizedWorkItemNumber}`,
      `User Prompt: ${normalizedPrompt}`
    ].join('\n');

    let sessionRecord = GithubCopilotService.bugfixSessions.get(normalizedWorkflowId);
    if (sessionRecord && (sessionRecord.workItemNumber !== normalizedWorkItemNumber || sessionRecord.prompt !== normalizedPrompt)) {
      throw new Error('workflowId is already associated with a different bug-fix request.');
    }

    try {
      if (!sessionRecord) {
        const client = new CopilotClient({
          gitHubToken: this.patToken,
          useLoggedInUser: false
        });
        await client.start();
        const userSession = await client.createSession({
          model: 'auto',
          workingDirectory: this.clonedRepoPath,
          gitHubToken: this.patToken,
          enableConfigDiscovery: true,
          onPermissionRequest: approveAll
        });
        sessionRecord = {
          client,
          userSession,
          workItemNumber: normalizedWorkItemNumber,
          prompt: normalizedPrompt,
          timeoutHandle: setTimeout(() => {
            void GithubCopilotService.disposeBugfixSession(normalizedWorkflowId);
          }, GithubCopilotService.BUGFIX_SESSION_TTL_MS)
        };
        GithubCopilotService.bugfixSessions.set(normalizedWorkflowId, sessionRecord);
      } else {
        clearTimeout(sessionRecord.timeoutHandle);
        sessionRecord.timeoutHandle = setTimeout(() => {
          void GithubCopilotService.disposeBugfixSession(normalizedWorkflowId);
        }, GithubCopilotService.BUGFIX_SESSION_TTL_MS);
      }

      const result = await sessionRecord.userSession.sendAndWait(bugFixPrompt, 1800000);

      return {
        workflowId: normalizedWorkflowId,
        step: normalizedStep,
        workItemNumber: normalizedWorkItemNumber,
        message: this.extractContent(result)
      };
    } catch (error) {
      await GithubCopilotService.disposeBugfixSession(normalizedWorkflowId);
      throw error;
    } finally {
      if (normalizedStep === 'test') {
        await GithubCopilotService.disposeBugfixSession(normalizedWorkflowId);
      }
    }
  }

  public async runbrownfieldStep(step: string, _options?: AgentHarnessInitializeOptions): Promise<BrownfieldStepResponse> {
    if (!this.initialized) {
      throw new Error('GithubCopilotService must be initialized before runbrownfieldStep is called.');
    }

    const normalizedStep = String(step || '').trim();
    if (!normalizedStep) {
      return {
        status: 'completed',
        message: ''
      };
    }

    const stepPrompt = [
      `/speckit.brownfield.${normalizedStep}`,
      ...(normalizedStep !== 'migrate'
        ? [
            '',
            'File destination requirement:',
            'All files generated or modified by this brownfield step MUST be saved inside `.specify/memory/`.',
            'Do not create or modify generated artifacts in `.specify/templates/`, the repository root, or any other directory.'
          ]
        : [])
    ].join('\n');

    const client = new CopilotClient({
      gitHubToken: this.patToken,
      useLoggedInUser: false
    });

    let sessionId: string | null = null;

    try {
      await client.start();

      const userSession = await client.createSession({
        model: 'auto',
        workingDirectory: this.clonedRepoPath,
        gitHubToken: this.patToken,
        enableConfigDiscovery: true,
        onPermissionRequest: approveAll
      });

      const result = await userSession.sendAndWait(stepPrompt, 1800000);
      const initialContent = this.extractContent(result);

      const escapedStep = normalizedStep.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const proceedStepPattern = new RegExp(`proceed\\s+with\\s+${escapedStep}\\?`, 'i');

      const requiresYesConfirmation =
        /type\s+`?yes`?\s+to\s+confirm/i.test(initialContent) ||
        proceedStepPattern.test(initialContent);

      const finalMessage = requiresYesConfirmation
        ? [
            initialContent,
            this.extractContent(await userSession.sendAndWait('yes', 600000))
          ]
            .filter((item) => String(item || '').trim().length > 0)
            .join('\n\n')
        : initialContent;

      const promptDetails = await this.extractBrownfieldPromptDetails(finalMessage);
      if (!promptDetails.requiresInput) {
        return {
          status: 'completed',
          message: finalMessage
        };
      }

      sessionId = GithubCopilotService.trackBrownfieldSession(client, userSession, normalizedStep);
      return {
        status: 'needs_input',
        message: finalMessage,
        promptQuestion: promptDetails.promptQuestion,
        options: promptDetails.options,
        sessionId
      };
    } finally {
      if (!sessionId) {
        await client.stop();
      }
    }
  }

  public async continueBrownfieldStep(
    sessionId: string,
    userAnswer: string,
    _options?: AgentHarnessInitializeOptions
  ): Promise<BrownfieldStepResponse> {
    if (!this.initialized) {
      throw new Error('GithubCopilotService must be initialized before continueBrownfieldStep is called.');
    }

    const normalizedSessionId = String(sessionId || '').trim();
    if (!normalizedSessionId) {
      throw new Error('sessionId is required for continueBrownfieldStep.');
    }

    const normalizedUserAnswer = String(userAnswer || '').trim();
    if (!normalizedUserAnswer) {
      throw new Error('userAnswer is required for continueBrownfieldStep.');
    }

    const sessionRecord = GithubCopilotService.brownfieldSessions.get(normalizedSessionId);
    if (!sessionRecord) {
      throw new Error('Brownfield session not found or expired. Start the step again.');
    }

    GithubCopilotService.refreshBrownfieldSessionTtl(normalizedSessionId, sessionRecord);

    const result = await sessionRecord.userSession.sendAndWait(normalizedUserAnswer, 600000);
    const content = this.extractContent(result);

    const requiresYesConfirmation =
      /type\s+`?yes`?\s+to\s+confirm/i.test(content) ||
      /proceed\s+with\s+.+\?/i.test(content);

    const finalContent = requiresYesConfirmation
      ? [content, this.extractContent(await sessionRecord.userSession.sendAndWait('yes', 600000))]
          .filter((item) => String(item || '').trim().length > 0)
          .join('\n\n')
      : content;

    const promptDetails = await this.extractBrownfieldPromptDetails(finalContent);
    if (promptDetails.requiresInput) {
      GithubCopilotService.refreshBrownfieldSessionTtl(normalizedSessionId, sessionRecord);
      return {
        status: 'needs_input',
        message: finalContent,
        promptQuestion: promptDetails.promptQuestion,
        options: promptDetails.options,
        sessionId: normalizedSessionId
      };
    }

    await GithubCopilotService.disposeBrownfieldSession(normalizedSessionId);
    return {
      status: 'completed',
      message: finalContent
    };
  }

  public async graphify(_options?: AgentHarnessInitializeOptions, includedFolders: string[] = []): Promise<string> {
    if (!this.initialized) {
      throw new Error('GithubCopilotService must be initialized before graphify is called.');
    }
    
    // 1. Pass a token directly to the client instance
    const client = new CopilotClient({
        gitHubToken: _options?.patToken ?? "",
        useLoggedInUser: false // Disables looking for local machine CLI credentials
    });

    await client.start();

    // 2. Alternatively, pass unique tokens per-session (ideal for multi-user web apps)
    const userSession = await client.createSession({
        model: "auto",
        workingDirectory: _options?.clonedRepoPath ?? "",
        gitHubToken: _options?.patToken ?? "",  // Unique to the calling user
        enableConfigDiscovery: true,            // Automatically discovers local workspace workspace configuration    
        onPermissionRequest: approveAll,
    });

    if (!this.isGraphifyInstalled()) {
      await this.installGraphify(userSession, _options);
      await this.installGraphifyAddOns(userSession, _options);
    }
    
    var response = await this.runGraphify(userSession, _options, includedFolders);

    await client.stop();

    return response;
  }

  public async setupConstitution(
    repoPath: string,
    integration = 'copilot',
    _options?: AgentHarnessInitializeOptions
  ): Promise<AgentHarnessConstitutionSetupResponse> {
    if (!this.initialized) {
      throw new Error('GithubCopilotService must be initialized before setupConstitution is called.');
    }   
    
    // 1. Pass a token directly to the client instance
    const client = new CopilotClient({
        gitHubToken: _options?.patToken ?? "",
        useLoggedInUser: false // Disables looking for local machine CLI credentials
    });

    await client.start();

    // 2. Alternatively, pass unique tokens per-session (ideal for multi-user web apps)
    const userSession = await client.createSession({
        model: "auto",
        workingDirectory: _options?.clonedRepoPath ?? "",
        gitHubToken: _options?.patToken ?? "",  // Unique to the calling user
        enableConfigDiscovery: true,            // Automatically discovers local workspace workspace configuration    
        onPermissionRequest: approveAll,
    });
    const constitutionPrompt = "Enrich consititution by looking at architecture guidelines and patterns of the repository.";
    const graphQueryPrompt = [
        `/speckit.constitution ${constitutionPrompt}`
      ].join('\n');

    const result = await userSession.sendAndWait(graphQueryPrompt, 600000);
    var content = this.extractContent(result);

    return {
      ok: true,
      data: {
        repoPath: repoPath,
        integration: integration,
        configured: true,
        response: content
      }
    };
  }

  private isGraphifyInstalled(): boolean {
    const check = spawnSync('graphify', ['--version'], {
      shell: false,
      stdio: 'ignore'
    });

    return check.status === 0;
  }

  private static trackBrownfieldSession(client: CopilotClient, userSession: CopilotSession, step: string): string {
    const sessionId = randomUUID();

    const timeoutHandle = setTimeout(() => {
      void GithubCopilotService.disposeBrownfieldSession(sessionId);
    }, GithubCopilotService.BROWNFIELD_SESSION_TTL_MS);

    GithubCopilotService.brownfieldSessions.set(sessionId, {
      client,
      userSession,
      step,
      timeoutHandle
    });

    return sessionId;
  }

  private static refreshBrownfieldSessionTtl(sessionId: string, record: BrownfieldSessionRecord): void {
    clearTimeout(record.timeoutHandle);
    record.timeoutHandle = setTimeout(() => {
      void GithubCopilotService.disposeBrownfieldSession(sessionId);
    }, GithubCopilotService.BROWNFIELD_SESSION_TTL_MS);
  }

  private static async disposeBrownfieldSession(sessionId: string): Promise<void> {
    const record = GithubCopilotService.brownfieldSessions.get(sessionId);
    if (!record) {
      return;
    }

    clearTimeout(record.timeoutHandle);
    GithubCopilotService.brownfieldSessions.delete(sessionId);

    try {
      await record.client.stop();
    } catch {
      // Swallow shutdown errors to avoid leaking session state.
    }
  }

  private static async disposeBugfixSession(workflowId: string): Promise<void> {
    const record = GithubCopilotService.bugfixSessions.get(workflowId);
    if (!record) {
      return;
    }

    clearTimeout(record.timeoutHandle);
    GithubCopilotService.bugfixSessions.delete(workflowId);

    try {
      await record.client.stop();
    } catch {
      // Keep cleanup failures from masking the step result.
    }
  }

  private async extractBrownfieldPromptDetails(message: string): Promise<BrownfieldPromptDetails> {
    const aiDetails = await this.extractBrownfieldPromptDetailsWithAi(message);
    if (aiDetails) {
      return aiDetails;
    }

    return this.extractBrownfieldPromptDetailsWithRegex(message);
  }

  private async extractBrownfieldPromptDetailsWithAi(message: string): Promise<BrownfieldPromptDetails | null> {
    const text = String(message || '').trim();
    if (!text) {
      return {
        requiresInput: false,
        options: []
      };
    }

    const client = new CopilotClient({
      gitHubToken: this.patToken,
      useLoggedInUser: false
    });

    try {
      await client.start();

      const session = await client.createSession({
        model: 'auto',
        workingDirectory: this.clonedRepoPath,
        gitHubToken: this.patToken,
        enableConfigDiscovery: true,
        onPermissionRequest: approveAll
      });

      const classifierPrompt = [
        'You are a strict classifier for brownfield workflow messages.',
        'Determine whether the message requires more user input before work can continue.',
        'Return JSON only with this exact shape:',
        '{"requiresInput": boolean, "promptQuestion": string | null, "options": string[]}',
        'Rules:',
        '- requiresInput=true when the message asks for confirmation, adjustments, a selection, or any next response from user.',
        '- requiresInput=false when the message is fully completed and does not ask for further user action.',
        '- options should include explicit choices if listed; otherwise [].',
        '- promptQuestion should be the best concise question/prompt for user if present; otherwise null.',
        '',
        'Message:',
        text
      ].join('\n');

      const result = await session.sendAndWait(classifierPrompt, 120000);
      const content = this.extractContent(result);
      return this.tryParseBrownfieldPromptDetails(content);
    } catch {
      return null;
    } finally {
      await client.stop();
    }
  }

  private tryParseBrownfieldPromptDetails(raw: string): BrownfieldPromptDetails | null {
    const content = String(raw || '').trim();
    if (!content) {
      return null;
    }

    const withoutCodeFence = content
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    const startIndex = withoutCodeFence.indexOf('{');
    const endIndex = withoutCodeFence.lastIndexOf('}');
    const jsonCandidate =
      startIndex >= 0 && endIndex > startIndex
        ? withoutCodeFence.slice(startIndex, endIndex + 1)
        : withoutCodeFence;

    try {
      const parsed = JSON.parse(jsonCandidate) as {
        requiresInput?: unknown;
        promptQuestion?: unknown;
        options?: unknown;
      };

      if (typeof parsed.requiresInput !== 'boolean') {
        return null;
      }

      const promptQuestion =
        typeof parsed.promptQuestion === 'string' && parsed.promptQuestion.trim().length > 0
          ? parsed.promptQuestion.trim()
          : undefined;

      const options = Array.isArray(parsed.options)
        ? parsed.options
            .filter((item): item is string => typeof item === 'string')
            .map((item) => item.trim())
            .filter((item) => item.length > 0)
        : [];

      return {
        requiresInput: parsed.requiresInput,
        promptQuestion,
        options
      };
    } catch {
      return null;
    }
  }

  private extractBrownfieldPromptDetailsWithRegex(message: string): BrownfieldPromptDetails {
    const text = String(message || '');
    const lines = text
      .split(/\r?\n/)
      .map((line) => line.trim());

    const optionLines = lines.filter((line) => /^-\s+\*\*Option\s+/i.test(line));

    const tableFeatureRows = lines.filter((line) => /^\|\s*`?[^|`]+`?\s*\|\s*[^|]+\|\s*$/i.test(line));

    const numberedChoiceLines = lines.filter((line) => /^\d+\.\s+\*\*[^*]+\*\*\s*[—:\-]?/i.test(line));
    const bulletChoiceLines = lines.filter((line) => /^[-*]\s+`[^`]+`\s*(?:—|-|:)/i.test(line));
    const markdownLinkChoiceLines = lines.filter((line) => /^[-*]\s+\[[^\]]+\]\([^)]+\)\s*(?:—|-|:)/i.test(line));

    const questionMatches = text.match(/[^\n\r?]*\?/g) || [];
    const promptQuestion = questionMatches.length > 0
      ? questionMatches[questionMatches.length - 1].trim()
      : undefined;

    const asksToPickTarget =
      /pick\s+one\s+target/i.test(text) ||
      /select\s+(?:one\s+)?target/i.test(text) ||
      /choose\s+(?:one\s+)?target/i.test(text) ||
      /choose\s+(?:one\s+)?feature/i.test(text) ||
      /which\s+target\s+would\s+you\s+like/i.test(text) ||
      /which\s+feature\s+would\s+you\s+like\s+to\s+migrate\s+first\??/i.test(text);

    const asksForNextInput =
      /what\s+would\s+you\s+prefer\??/i.test(text) ||
      /let\s+me\s+know\s+(?:which|what)\s+/i.test(text) ||
      /provide\s+(?:a\s+)?specific\s+feature\s+name/i.test(text) ||
      /pick\s+one\s+(?:target|feature)/i.test(text) ||
      /reply\s+with\s+(?:option\s+)?[a-z]/i.test(text);

    const asksForConfirmationDecision =
      /ready\s+to\s+proceed/i.test(text) ||
      /confirm\s+to\s+proceed/i.test(text) ||
      /confirm\s+to\s+continue/i.test(text) ||
      /confirm\s+to\s+generate/i.test(text) ||
      /confirm\s+to\s+run/i.test(text) ||
      /request\s+adjustments?/i.test(text) ||
      /proceed\s*,?\s*or\s+request\s+adjustments?/i.test(text) ||
      /confirm\s+to\s+proceed\s*,?\s*or/i.test(text);

    const hasDetectedTargetsSection = /detected\s+migration\s+targets/i.test(text);
    const hasTargetTable = hasDetectedTargetsSection && tableFeatureRows.length > 0;

    const hasStructuredChoiceList =
      optionLines.length > 0 ||
      numberedChoiceLines.length >= 2 ||
      bulletChoiceLines.length >= 2 ||
      markdownLinkChoiceLines.length >= 2;

    const hasPromptIntentWithoutQuestionMark =
      /(pick|select|choose|provide|reply)\b/i.test(text) &&
      /(target|feature|option)\b/i.test(text);

    const requiresInput =
      hasStructuredChoiceList ||
      asksForNextInput ||
      asksForConfirmationDecision ||
      asksToPickTarget ||
      hasTargetTable ||
      hasPromptIntentWithoutQuestionMark;

    return {
      requiresInput,
      promptQuestion,
      options: optionLines.length > 0
        ? optionLines
        : numberedChoiceLines.length > 0
          ? numberedChoiceLines
          : bulletChoiceLines.length > 0
            ? bulletChoiceLines
            : markdownLinkChoiceLines
    };
  }

  private async installGraphify(userSession: CopilotSession, _options?: AgentHarnessInitializeOptions): Promise<string> {    
    // 1. Use the session (Example: verifying the workspace context)
    // The SDK automatically extracts the branch, repo name, and git details
    const response = await userSession
      .sendAndWait("`graphify install --project --platform copilot`", 1800000)
      .then((result: unknown) => {
        if (result && typeof result === 'object') {
          const messageEnvelope = result as {
            data?: {
              content?: unknown;
            };
          };

          if (typeof messageEnvelope.data?.content === 'string') {
            return messageEnvelope.data.content;
          }
        }

        return '';
      });

    return response;
  }

  
  private async installGraphifyAddOns(userSession: CopilotSession, _options?: AgentHarnessInitializeOptions): Promise<string> {    
    // 1. Use the session (Example: verifying the workspace context)
    // The SDK automatically extracts the branch, repo name, and git details
    const response = await userSession
      .sendAndWait("`graphifyy[all]`", 1800000)
      .then((result: unknown) => {
        if (result && typeof result === 'object') {
          const messageEnvelope = result as {
            data?: {
              content?: unknown;
            };
          };

          if (typeof messageEnvelope.data?.content === 'string') {
            return messageEnvelope.data.content;
          }
        }

        return '';
      });

    return response;
  }

  private async runGraphify(
    userSession: CopilotSession,
    options?: AgentHarnessInitializeOptions,
    includedFolders: string[] = []
  ): Promise<string> {
    const clonedRepoPath = String(options?.clonedRepoPath ?? this.clonedRepoPath ?? '').trim();
    const graphIgnoreEntries = this.buildGraphIgnoreEntries(clonedRepoPath);
    const graphIgnorePath = this.writeGraphIgnoreFile(clonedRepoPath, graphIgnoreEntries);

    const foldersToProcess = this.normalizeFolderList(includedFolders);

    const folderResults = await Promise.all(
      (foldersToProcess.length > 0 ? foldersToProcess : ['.']).map(async (folder) => {
        const targetPath = folder === '.' ? '.' : `./${folder}`;
        const graphifyResult = await userSession.sendAndWait(`/graphify ${targetPath} --update`, 1800000);
        return {
          folder,
          response: this.extractContent(graphifyResult)
        };
      })
    );

    return [
      `Graph ignore file: ${graphIgnorePath}`,
      `Ignored entries: ${graphIgnoreEntries.join(', ') || 'None'}`,
      `Processed folders: ${(foldersToProcess.length > 0 ? foldersToProcess : ['.']).join(', ')}`,
      ...folderResults.map((item) => `- ${item.folder}: ${item.response || 'No response returned.'}`)
    ].join('\n');
  }

  public async importExternalSkill(_platform: string, fileName: string, content: string, prompt: string): Promise<string> {
    if (!this.initialized) {
      throw new Error('GithubCopilotService must be initialized before importExternalSkill is called.');
    }

    if (!this.clonedRepoPath) {
      throw new Error('A cloned repository path is required before importing an external skill.');
    }

    const safeSkillName = String(fileName || 'external-skill')
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-z0-9_-]/gi, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .toLowerCase() || 'external-skill';

    const platformDirectory = path.join(this.clonedRepoPath, '.specify', 'memory', _platform);
    const sourcePath = path.join(platformDirectory, fileName);
    const skillPath = path.join(platformDirectory, `${safeSkillName}.md`);

    fs.mkdirSync(platformDirectory, { recursive: true });
    fs.writeFileSync(sourcePath, content, 'utf8');

    const client = new CopilotClient({
      gitHubToken: this.patToken,
      useLoggedInUser: false
    });

    try {
      await client.start();
      const userSession = await client.createSession({
        model: 'auto',
        workingDirectory: this.clonedRepoPath,
        gitHubToken: this.patToken,
        enableConfigDiscovery: true,
        onPermissionRequest: approveAll
      });

      const response = await userSession.sendAndWait(
        [
          `/speckit.markitdown.convert file=${sourcePath} output=${skillPath}`,
          `User prompt: ${prompt}`
        ].join('\n'),
        600000
      );

      if (!fs.existsSync(skillPath)) {
        throw new Error(`Skill conversion did not create ${safeSkillName}.`);
      }

    } finally {
      await client.stop();
    }

    return skillPath;
  }

  private getTopLevelFolders(clonedRepoPath: string): string[] {
    if (!clonedRepoPath) {
      return [];
    }

    let entries: fs.Dirent[] = [];

    try {
      entries = fs.readdirSync(clonedRepoPath, { withFileTypes: true });
    } catch {
      return [];
    }

    return entries
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .filter(Boolean);
  }

  private buildGraphIgnoreEntries(clonedRepoPath: string): string[] {
    const dotPrefixedFolders = this.getTopLevelFolders(clonedRepoPath)
      .filter((name) => name.startsWith('.'));

    const seen = new Set<string>();
    const merged: string[] = [];
    for (const value of dotPrefixedFolders) {
      const key = value.toLowerCase();
      if (seen.has(key)) {
        continue;
      }

      seen.add(key);
      merged.push(value);
    }

    return merged;
  }

  private normalizeFolderList(folders: string[]): string[] {
    const seen = new Set<string>();
    const normalized: string[] = [];

    for (const folder of folders) {
      const normalizedFolder = this.normalizeFolderName(folder);
      if (!normalizedFolder || seen.has(normalizedFolder)) {
        continue;
      }

      seen.add(normalizedFolder);
      normalized.push(normalizedFolder);
    }

    return normalized;
  }

  private writeGraphIgnoreFile(clonedRepoPath: string, entries: string[]): string {
    const graphIgnorePath = path.join(clonedRepoPath, '.graphifyignore');
    const gitIgnorePath = path.join(clonedRepoPath, '.gitignore');

    let inheritedGitIgnore = '';
    try {
      if (fs.existsSync(gitIgnorePath)) {
        inheritedGitIgnore = fs.readFileSync(gitIgnorePath, 'utf8');
      }
    } catch {
      inheritedGitIgnore = '';
    }

    const sections: string[] = [];

    if (inheritedGitIgnore.trim().length > 0) {
      const normalizedGitIgnore = inheritedGitIgnore.endsWith('\n')
        ? inheritedGitIgnore
        : inheritedGitIgnore + '\n';
      sections.push(normalizedGitIgnore);
    }

    if (entries.length > 0) {
      sections.push(`${entries.join('\n')}\n`);
    }

    fs.writeFileSync(graphIgnorePath, sections.join(''), 'utf8');
    return graphIgnorePath;
  }

  private normalizeFolderName(value: string): string {
    return String(value || '')
      .trim()
      .replace(/^\.\/+/, '')
      .replace(/[\\/]+$/, '')
      .toLowerCase();
  }

  private extractContent(result: unknown): string {
    if (result && typeof result === 'object') {
      const messageEnvelope = result as {
        data?: {
          content?: unknown;
        };
      };

      if (typeof messageEnvelope.data?.content === 'string') {
        return messageEnvelope.data.content;
      }
    }

    return '';
  }

}