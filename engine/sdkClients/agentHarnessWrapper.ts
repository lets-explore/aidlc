import {
  BrownfieldStepResponse,
  AgentHarnessImageAttachment,
  AgentHarnessInitializeOptions,
  AgentHarnessRefineInstructionsResponse,
  IAgentHarnessService
} from './IAgentHarnessService';
import { CodexService } from './codexService';
import { GithubCopilotService } from './githubCopilotService';
import { GithubCopilotTelemetryTraces, GithubCopilotTokenUsageAggregate } from '../services/github-copilot-session.service';

export class AgentHarnessWrapper implements IAgentHarnessService {
  private activeService: IAgentHarnessService | null = null;

  public async initialize(options?: AgentHarnessInitializeOptions): Promise<string> {
    const selectedSdk = String(options?.agentFrameworkSdk ?? '').trim();
    this.activeService = this.resolveService(selectedSdk);
    return this.activeService.initialize(options);
  }

  public getAggregatedTokenUsage(): GithubCopilotTokenUsageAggregate {
    if (!this.activeService) {
      throw new Error('AgentHarnessWrapper must be initialized before getAggregatedTokenUsage is called.');
    }

    return this.activeService.getAggregatedTokenUsage();
  }

  public getTelemetryTraces(): GithubCopilotTelemetryTraces {
    if (!this.activeService) {
      throw new Error('AgentHarnessWrapper must be initialized before getTelemetryTraces is called.');
    }

    return this.activeService.getTelemetryTraces();
  }

  public async graphConversation(input: string): Promise<string> {
    if (!this.activeService) {
      throw new Error('AgentHarnessWrapper must be initialized before graphConversation is called.');
    }

    return this.activeService.graphConversation(input);
  }

  public async runVibeCommand(userPrompt: string, systemPrompt: string, images?: AgentHarnessImageAttachment[]): Promise<string> {
    if (!this.activeService) {
      throw new Error('AgentHarnessWrapper must be initialized before runVibeCommand is called.');
    }

    return this.activeService.runVibeCommand(userPrompt, systemPrompt, images);
  }

  public async runbrownfieldStep(step: string, options?: AgentHarnessInitializeOptions): Promise<BrownfieldStepResponse> {
    if (!this.activeService) {
      throw new Error('AgentHarnessWrapper must be initialized before runbrownfieldStep is called.');
    }

    return this.activeService.runbrownfieldStep(step, options);
  }

  public async continueBrownfieldStep(
    sessionId: string,
    userAnswer: string,
    options?: AgentHarnessInitializeOptions
  ): Promise<BrownfieldStepResponse> {
    if (!this.activeService) {
      throw new Error('AgentHarnessWrapper must be initialized before continueBrownfieldStep is called.');
    }

    return this.activeService.continueBrownfieldStep(sessionId, userAnswer, options);
  }

  public async graphify(options?: AgentHarnessInitializeOptions, includedFolders: string[] = []): Promise<string> {
    if (!this.activeService) {
      throw new Error('AgentHarnessWrapper must be initialized before graphify is called.');
    }

    return this.activeService.graphify(options, includedFolders);
  }

  public async runSpeckitConstitution(prompt: string, options?: AgentHarnessInitializeOptions): Promise<string> {
    if (!this.activeService) {
      throw new Error('AgentHarnessWrapper must be initialized before runSpeckitConstitution is called.');
    }

    return this.activeService.runSpeckitConstitution(prompt, options);
  }

  public async importExternalSkill(platform: string, fileName: string, content: string, prompt: string): Promise<string> {
    if (!this.activeService) {
      throw new Error('AgentHarnessWrapper must be initialized before importExternalSkill is called.');
    }

    return this.activeService.importExternalSkill(platform, fileName, content, prompt);
  }

  public async refineInstructions(
    repoPath: string,
    integration?: string,
    options?: AgentHarnessInitializeOptions
  ): Promise<AgentHarnessRefineInstructionsResponse> {
    if (!this.activeService) {
      throw new Error('AgentHarnessWrapper must be initialized before refineInstructions is called.');
    }

    return this.activeService.refineInstructions(repoPath, integration, options);
  }

  private resolveService(selectedSdk: string): IAgentHarnessService {
    const normalized = selectedSdk.toLowerCase();

    if (normalized === 'github copilot' || normalized === 'githubcopilot' || normalized === 'copilot') {
      return new GithubCopilotService();
    }

    if (normalized === 'codex') {
      return new CodexService();
    }

    throw new Error(`Unsupported agent framework sdk: ${selectedSdk || 'undefined'}`);
  }
}