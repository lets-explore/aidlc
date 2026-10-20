import {
  BrownfieldStepResponse,
  AgentHarnessImageAttachment,
  AgentHarnessInitializeOptions,
  AgentHarnessRefineInstructionsResponse,
  IAgentHarnessService,
  CopilotByokProfile
} from './IAgentHarnessService';
import { CopilotClient, CopilotSession } from "@github/copilot-sdk";
import { randomUUID } from 'crypto';
import { spawnSync } from 'child_process';
import * as fs from 'fs';
import path from 'path';
import os from 'os';
import { GithubCopilotSessionService, GithubCopilotTelemetryTraces, GithubCopilotTokenUsageAggregate } from '../services/github-copilot-session.service';
import { CommandHelperService, CommandOutcome } from '../services/command-helper.service';

type BrownfieldSessionRecord = {
  client: CopilotClient;
  userSession: CopilotSession;
  step: string;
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

  private initialized = false;
  private patToken = '';
  private clonedRepoPath = '';
  private readonly sessionService = new GithubCopilotSessionService();
  private readonly commandHelperService = new CommandHelperService();

  public async initialize(_options?: AgentHarnessInitializeOptions): Promise<string> {
    this.patToken = String(_options?.patToken ?? '').trim();
    this.clonedRepoPath = String(_options?.clonedRepoPath ?? '').trim();
    let savedByokConfig: {
      copilotByokEnabled?: unknown;
      copilotByokProfiles?: unknown;
      activeCopilotByokProfileId?: unknown;
    } = {};
    try {
      savedByokConfig = JSON.parse(fs.readFileSync(path.join(os.homedir(), '.spadd', '.configs', 'onboarding-config.json'), 'utf8'));
    } catch {
      // BYOK profiles are optional; existing GitHub Copilot authentication remains the default.
    }
    const copilotByokEnabled = _options?.copilotByokEnabled ?? savedByokConfig.copilotByokEnabled === true;
    const copilotByokProfiles = _options?.copilotByokProfiles
      ?? (Array.isArray(savedByokConfig.copilotByokProfiles) ? savedByokConfig.copilotByokProfiles as CopilotByokProfile[] : []);
    const activeCopilotByokProfileId = String(
      _options?.activeCopilotByokProfileId ?? savedByokConfig.activeCopilotByokProfileId ?? ''
    ).trim();
    this.sessionService.setByokProfiles(copilotByokEnabled ? copilotByokProfiles : [], activeCopilotByokProfileId);

    let response = '';
    if (_options?.runCopilotInitializationPrompt === true) {
      const { client, session: userSession } = await this.sessionService.createSession({
        gitHubToken: this.patToken,
        workingDirectory: this.clonedRepoPath,
        metadata: {
          module: 'onboarding',
          activity: 'setupCopilot',
          step: 'initialize'
        }
      });

      try {
        response = this.extractContent(await userSession.sendAndWait("Act as a simple code analyzer, with no reasoning. Summarize this repository footprint in terms of number of files, directories, and overall structure. Keep the response under 100 words."));
      } finally {
        await client.stop();
      }
    }
    
    this.initialized = true;

    return response;
  }

  public async graphConversation(input: string): Promise<string> {
    const prompt = String(input || '').trim();
    if (!prompt) {
      return '';
    }

    let client: CopilotClient | undefined;

    try {
      const createdSession = await this.sessionService.createSession({
        gitHubToken: this.patToken,
        workingDirectory: this.clonedRepoPath,
        metadata: {
          module: 'graph',
          activity: 'graphConversation',
          step: 'query'
        }
      });
      client = createdSession.client;
      const userSession = createdSession.session;

      const graphQueryPrompt = [
        `/graphify query ${prompt}`
      ].join('\n');

      const result = await userSession.sendAndWait(graphQueryPrompt, 60000);
      return this.extractContent(result);
    } finally {
      await client?.stop();
    }
  }

  public async runVibeCommand(userPrompt: string, systemPrompt: string, images: AgentHarnessImageAttachment[] = []): Promise<string> {
    if (!this.initialized) {
      throw new Error('GithubCopilotService must be initialized before running a Vibe command.');
    }
    const normalizedUserPrompt = String(userPrompt ?? '').trim();
    const normalizedSystemPrompt = String(systemPrompt ?? '').trim();
    if (!normalizedUserPrompt) return '';

    const { client, session } = await this.sessionService.createSession({
      gitHubToken: this.patToken,
      workingDirectory: this.clonedRepoPath,
      systemMessage: normalizedSystemPrompt ? { mode: 'append', content: normalizedSystemPrompt } : undefined,
      metadata: {
        module: 'vibe',
        activity: 'command',
        step: 'execute'
      }
    });

    try {
      const result = await session.sendAndWait({
        prompt: normalizedUserPrompt,
        attachments: images.map((image) => ({
          type: 'blob' as const,
          data: image.data,
          displayName: image.displayName,
          mimeType: image.mimeType
        }))
      }, 900000);
      return this.extractContent(result);
    } finally {
      await client.stop();
    }
  }

  public async runbrownfieldStep(step: string, _options?: AgentHarnessInitializeOptions): Promise<BrownfieldStepResponse> {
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
            'All templates generated or modified by this brownfield step MUST be saved inside `.specify/templates/`.',
            'All non templates generated or modified by this brownfield step MUST be saved inside `.specify/memory/`.',
            'Do not create or modify generated artifacts in the repository root, or any other directory.'
          ]
        : [])
    ].join('\n');

    let client: CopilotClient | undefined;

    let sessionId: string | null = null;

    try {
      const createdSession = await this.sessionService.createSession({
        gitHubToken: this.patToken,
        workingDirectory: this.clonedRepoPath,
        metadata: {
          module: 'onboarding',
          activity: 'brownfield',
          step: normalizedStep
        }
      });
      client = createdSession.client;
      const userSession = createdSession.session;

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
        await client?.stop();
      }
    }
  }

  public async continueBrownfieldStep(
    sessionId: string,
    userAnswer: string,
    _options?: AgentHarnessInitializeOptions
  ): Promise<BrownfieldStepResponse> {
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
    const cwd = String(_options?.clonedRepoPath ?? this.clonedRepoPath ?? '').trim() || path.resolve(os.homedir(), '.spadd');

    // The copilot CLI child process snapshots PATH at spawn time, so python/uv must be resolved before createSession.
    await this.ensurePathForTools(cwd);

    // 1. Pass a token directly to the client instance
    const { client, session: userSession } = await this.sessionService.createSession({
      gitHubToken: _options?.patToken ?? "",
      workingDirectory: _options?.clonedRepoPath ?? "",
      metadata: {
        module: 'onboarding',
        activity: 'setupGraphify',
        step: 'graphify'
      }
    });

    await this.installGraphify(userSession, _options);
    await this.installGraphifyAddOns(userSession, _options);   
    await this.installGraphifyForCopilot(cwd);   
    
    var response = await this.runGraphify(userSession, _options, includedFolders);
    await this.configureCopilotToUseGraphify(userSession, _options);

    await client.stop();

    return response;
  }

  public async runSpeckitConstitution(
    prompt: string,
    _options?: AgentHarnessInitializeOptions
  ): Promise<string> {
    const { client, session: userSession } = await this.sessionService.createSession({
      gitHubToken: _options?.patToken ?? this.patToken,
      workingDirectory: _options?.clonedRepoPath ?? this.clonedRepoPath,
      metadata: {
        module: 'onboarding',
        activity: 'runSpeckitConstitution',
        step: 'constitution'
      }
    });

    try {
      const result = await userSession.sendAndWait(
        `/speckit.constitution ${String(prompt || '').trim()}`,
        600000
      );
      return this.extractContent(result);
    } finally {
      await client.stop();
    }
  }

  public async refineInstructions(
    repoPath: string,
    integration = 'copilot',
    _options?: AgentHarnessInitializeOptions
  ): Promise<AgentHarnessRefineInstructionsResponse> {
    const { client, session: userSession } = await this.sessionService.createSession({
      gitHubToken: _options?.patToken ?? "",
      workingDirectory: _options?.clonedRepoPath ?? "",
      metadata: {
        module: 'onboarding',
        activity: 'refineInstructions',
        step: 'constitution'
      }
    });

    try {
      const instructionRefinementPrompt = [
        'Refine .github/copilot-instructions.md for this repository.',
        '',
        'Review every skill defined under .github/skills, and incorporate the relevant guidance from',
        'each one: when it applies, what conventions or workflows it expects, and any tools or commands',
        'it relies on.',
        '',
        'Keep the result concise, accurate to the current codebase, and organized so a coding agent can',
        'quickly find the conventions and skills relevant to a given task. Respect the existing content:',
        'preserve any pre-existing instructions that are still accurate, and do not delete or discard them.',
        'Only correct or remove parts that are outdated or incorrect; merge in new guidance additively.',
        '',
        'Write the result to .github/copilot-instructions.md.'
      ].join('\n');
      const graphQueryPrompt = instructionRefinementPrompt;

      const result = await userSession.sendAndWait(graphQueryPrompt, 600000);
      const content = this.extractContent(result);

      return {
        ok: true,
        data: {
          repoPath: repoPath,
          integration: integration,
          configured: true,
          response: content
        }
      };
    } finally {
      await client.stop();
    }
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

    let client: CopilotClient | undefined;

    try {
      const createdSession = await this.sessionService.createSession({
        gitHubToken: this.patToken,
        workingDirectory: this.clonedRepoPath,
        metadata: {
          module: 'onboarding',
          activity: 'brownfield',
          step: 'classify'
        }
      });
      client = createdSession.client;
      const session = createdSession.session;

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
      await client?.stop();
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

  private async ensurePathForTools(cwd: string): Promise<void> {
    const uvBin = await this.commandHelperService.runCommand('uv', ['tool', 'dir', '--bin'], cwd);
    if (uvBin.ok) {
      const dir = (uvBin.stdout || uvBin.stderr).trim().split(/\r?\n/)[0];
      if (dir && fs.existsSync(dir)) {
        this.addPathToEnv(dir);
      }
    }

    for (const pyCmd of ['python', 'py']) {
      const sysConfig = await this.commandHelperService.runCommand(pyCmd, ['-c', "import sysconfig; print(sysconfig.get_path('scripts'))"], cwd);
      if (sysConfig.ok) {
        const dir = (sysConfig.stdout || sysConfig.stderr).trim().split(/\r?\n/)[0];
        if (dir && fs.existsSync(dir)) {
          this.addPathToEnv(dir);
        }
      }
    }
  }

  private addPathToEnv(dirPath: string): void {
    const resolved = path.resolve(dirPath);
    const pathEntries = (process.env.PATH || '').split(path.delimiter).filter(Boolean);
    if (!pathEntries.some((entry) => path.resolve(entry) === resolved)) {
      process.env.PATH = [resolved, ...pathEntries].join(path.delimiter);
    }
  }

  private async installGraphify(_userSession: CopilotSession, _options?: AgentHarnessInitializeOptions): Promise<string> {    
    const cwd = String(_options?.clonedRepoPath ?? this.clonedRepoPath ?? '').trim() || path.resolve(os.homedir(), '.spadd');

    const pkgResult = await this.commandHelperService.runCommand('uv', ['tool','install', '--force','graphifyy'], cwd);

    return [
      pkgResult.stdout || pkgResult.stderr,
    ].filter(Boolean).join('\n');
  }

  private async installGraphifyForCopilot(cwd: string): Promise<string> {
    const projectResult = await this.commandHelperService.runCommand('graphify', ['install', '--platform', 'copilot'], cwd);
    return [
      projectResult.stdout || projectResult.stderr
    ].filter(Boolean).join('\n');
  }

  private async installGraphifyAddOns(_userSession: CopilotSession, _options?: AgentHarnessInitializeOptions): Promise<string> {    
    const cwd = String(_options?.clonedRepoPath ?? this.clonedRepoPath ?? '').trim() || path.resolve(os.homedir(), '.spadd');

    const result = await this.commandHelperService.runCommand('graphify', ['install', '--all'], cwd);

    return result.stdout || result.stderr || '';
  }

  private async configureCopilotToUseGraphify(_userSession: CopilotSession, _options?: AgentHarnessInitializeOptions): Promise<string> {    
    const cwd = String(_options?.clonedRepoPath ?? this.clonedRepoPath ?? '').trim() || path.resolve(os.homedir(), '.spadd');

    const copilotResult = await this.commandHelperService.runCommand('graphify', [
      'copilot',
      'install'
    ], cwd);
    const hookResult = await this.commandHelperService.runCommand('graphify', [
      'hook',
      'install'
    ], cwd);

    return [
      copilotResult.stdout || copilotResult.stderr,
      hookResult.stdout || hookResult.stderr
    ].filter(Boolean).join('\n');
  }

  private async runGraphify(
    userSession: CopilotSession,
    options?: AgentHarnessInitializeOptions,
    includedFolders: string[] = []
  ): Promise<string> {
    const clonedRepoPath = String(options?.clonedRepoPath ?? this.clonedRepoPath ?? '').trim();
    const foldersToProcess = this.normalizeFolderList(includedFolders);
    const folders = foldersToProcess.length > 0 ? foldersToProcess : ['.'];
    const graphIgnoreEntries = this.buildGraphIgnoreEntries(clonedRepoPath, foldersToProcess);
    const graphIgnorePath = this.writeGraphIgnoreFile(clonedRepoPath, graphIgnoreEntries);
    const folderResults: { response: string }[] = [];

      const updateFlag = ' --update';
      const graphifyResult = await userSession.sendAndWait(`/graphify . ${updateFlag}`, 1800000);
      folderResults.push({
        response: this.extractContent(graphifyResult)
      });

    return [
      `Graph ignore file: ${graphIgnorePath}`,
      `Ignored entries: ${graphIgnoreEntries.join(', ') || 'None'}`,
      `Graph output: ${path.join(clonedRepoPath, 'graphify-out')}`,
      `Processed folders: ${folders.join(', ')}`,
      ...folderResults.map((item) => `- ${item.response || 'No response returned.'}`)
    ].join('\n');
  }

  public async importExternalSkill(_platform: string, fileName: string, content: string, prompt: string): Promise<string> {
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

    let client: CopilotClient | undefined;

    try {
      const createdSession = await this.sessionService.createSession({
        gitHubToken: this.patToken,
        workingDirectory: this.clonedRepoPath,
        metadata: {
          module: 'onboarding',
          activity: 'setupPlatform',
          step: 'importExternalSkill'
        }
      });
      client = createdSession.client;
      const userSession = createdSession.session;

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
      await client?.stop();
    }

    return skillPath;
  }

  public getAggregatedTokenUsage(): GithubCopilotTokenUsageAggregate {
    return this.sessionService.getAggregatedTokenUsage();
  }

  public getTelemetryTraces(): GithubCopilotTelemetryTraces {
    return this.sessionService.getTelemetryTraces();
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

  private buildGraphIgnoreEntries(clonedRepoPath: string, includedFolders: string[] = []): string[] {
    const includedFolderNames = new Set(
      includedFolders
        .map((folder) => this.normalizeFolderName(folder).split(/[\\/]/)[0])
        .filter(Boolean)
    );

    const ignoredFolders = this.getTopLevelFolders(clonedRepoPath)
      .filter((name) => !includedFolderNames.has(this.normalizeFolderName(name)));

    const seen = new Set<string>();
    const merged: string[] = [];
    for (const value of ignoredFolders) {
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