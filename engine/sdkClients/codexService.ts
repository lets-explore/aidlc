import {
  AgentHarnessConstitutionSetupResult,
  AgentHarnessConstitutionSetupResponse,
  BrownfieldStepResponse,
  BugfixStepResponse,
  AgentHarnessInitializeOptions,
  IAgentHarnessService
} from './IAgentHarnessService';
import fs from 'fs/promises';
import path from 'path';
import {
  GithubCopilotSessionService,
  GithubCopilotTelemetryTraces,
  GithubCopilotTokenUsageAggregate
} from '../services/github-copilot-session.service';

export class CodexService implements IAgentHarnessService {
  private initialized = false;
  private clonedRepoPath = '';
  private readonly sessionService = new GithubCopilotSessionService();

  public async initialize(_options?: AgentHarnessInitializeOptions): Promise<string> {
    this.clonedRepoPath = String(_options?.clonedRepoPath ?? '').trim();
    this.initialized = true;
    return 'Codex service initialized';
  }

  public async graphConversation(input: string): Promise<string> {
    if (!this.initialized) {
      throw new Error('CodexService must be initialized before graphConversation is called.');
    }

    return input;
  }

  public async runbrownfieldStep(step: string, _options?: AgentHarnessInitializeOptions): Promise<BrownfieldStepResponse> {
    if (!this.initialized) {
      throw new Error('CodexService must be initialized before runbrownfieldStep is called.');
    }

    return {
      status: 'completed',
      message: String(step || '').trim()
    };
  }

  public async continueBrownfieldStep(
    _sessionId: string,
    userAnswer: string,
    _options?: AgentHarnessInitializeOptions
  ): Promise<BrownfieldStepResponse> {
    if (!this.initialized) {
      throw new Error('CodexService must be initialized before continueBrownfieldStep is called.');
    }

    return {
      status: 'completed',
      message: String(userAnswer || '').trim()
    };
  }

  public async startBugFlow(workItemNumber: string, prompt: string): Promise<BugfixStepResponse> {
    if (!this.initialized) {
      throw new Error('CodexService must be initialized before startBugFlow is called.');
    }

    return {
      workflowId: '',
      step: 'assess',
      workItemNumber: String(workItemNumber || '').trim(),
      message: `Codex bug flow received prompt: ${String(prompt || '').trim()}`
    };
  }

  public async restartBugFlow(runId: string): Promise<BugfixStepResponse> {
    if (!this.initialized) {
      throw new Error('CodexService must be initialized before restartBugFlow is called.');
    }

    return {
      workflowId: String(runId || '').trim(),
      step: 'assess',
      workItemNumber: '',
      message: `Codex restarted bug workflow: ${String(runId || '').trim()}`
    };
  }

  public async graphify(options?: AgentHarnessInitializeOptions, _includedFolders: string[] = []): Promise<string> {
    if (!this.initialized) {
      throw new Error('CodexService must be initialized before graphify is called.');
    }

    return options?.clonedRepoPath ?? '';
  }

  public async setupConstitution(
    repoPath: string,
    integration = 'copilot',
    _options?: AgentHarnessInitializeOptions
  ): Promise<AgentHarnessConstitutionSetupResponse> {
    if (!this.initialized) {
      throw new Error('CodexService must be initialized before setupConstitution is called.');
    }

    const data: AgentHarnessConstitutionSetupResult = {
      repoPath: repoPath,
      integration: integration,
      configured: false,
      response: ''
    };

    return {
      ok: true,
      data
    };
  }

  public async importExternalSkill(_platform: string, fileName: string, content: string, prompt: string): Promise<string> {
    if (!this.initialized) {
      throw new Error('CodexService must be initialized before importExternalSkill is called.');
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
    const skillPath = path.join(this.clonedRepoPath, '.github', 'skills', safeSkillName, `${safeSkillName}.md`);
    await fs.mkdir(path.dirname(skillPath), { recursive: true });
    await fs.writeFile(skillPath, `## Import instructions\n\n${prompt}\n\n${content}`, 'utf8');
    return skillPath;
  }

  public getAggregatedTokenUsage(): GithubCopilotTokenUsageAggregate {
    return this.sessionService.getAggregatedTokenUsage();
  }

  public getTelemetryTraces(): GithubCopilotTelemetryTraces {
    return this.sessionService.getTelemetryTraces();
  }
}