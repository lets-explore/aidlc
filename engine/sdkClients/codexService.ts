import {
  BrownfieldStepResponse,
  AgentHarnessImageAttachment,
  AgentHarnessInitializeOptions,
  AgentHarnessRefineInstructionsResponse,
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

  public async runVibeCommand(_userPrompt: string, _systemPrompt: string, _images?: AgentHarnessImageAttachment[]): Promise<string> {
    if (!this.initialized) {
      throw new Error('CodexService must be initialized before runVibeCommand is called.');
    }

    throw new Error('Vibe commands are not supported by the Codex service yet.');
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

  public async graphify(options?: AgentHarnessInitializeOptions, _includedFolders: string[] = []): Promise<string> {
    if (!this.initialized) {
      throw new Error('CodexService must be initialized before graphify is called.');
    }

    return options?.clonedRepoPath ?? '';
  }

  public async runSpeckitConstitution(
    _prompt: string,
    _options?: AgentHarnessInitializeOptions
  ): Promise<string> {
    if (!this.initialized) {
      throw new Error('CodexService must be initialized before runSpeckitConstitution is called.');
    }

    return '';
  }

  public async refineInstructions(
    repoPath: string,
    integration = 'copilot',
    _options?: AgentHarnessInitializeOptions
  ): Promise<AgentHarnessRefineInstructionsResponse> {
    if (!this.initialized) {
      throw new Error('CodexService must be initialized before refineInstructions is called.');
    }

    return {
      ok: true,
      data: {
        repoPath: repoPath,
        integration: integration,
        configured: false,
        response: ''
      }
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