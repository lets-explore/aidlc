import {
  BrownfieldStepResponse,
  BugfixStepResponse,
  AgentHarnessConstitutionSetupResponse,
  AgentHarnessInitializeOptions,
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

  public async startBugFlow(workItemNumber: string, prompt: string, runId?: string): Promise<BugfixStepResponse> {
    if (!this.activeService) {
      throw new Error('AgentHarnessWrapper must be initialized before startBugFlow is called.');
    }

    return this.activeService.startBugFlow(workItemNumber, prompt, runId);
  }

  public async restartBugFlow(runId: string): Promise<BugfixStepResponse> {
    if (!this.activeService) {
      throw new Error('AgentHarnessWrapper must be initialized before restartBugFlow is called.');
    }

    return this.activeService.restartBugFlow(runId);
  }

  public async graphify(options?: AgentHarnessInitializeOptions, includedFolders: string[] = []): Promise<string> {
    if (!this.activeService) {
      throw new Error('AgentHarnessWrapper must be initialized before graphify is called.');
    }

    return this.activeService.graphify(options, includedFolders);
  }

  public async setupConstitution(
    repoPath: string,
    integration?: string,
    _options?: AgentHarnessInitializeOptions
  ): Promise<AgentHarnessConstitutionSetupResponse> {
    if (!this.activeService) {
      throw new Error('AgentHarnessWrapper must be initialized before setupConstitution is called.');
    }

    return this.activeService.setupConstitution(repoPath, integration, _options);
  }

  public async importExternalSkill(platform: string, fileName: string, content: string, prompt: string): Promise<string> {
    if (!this.activeService) {
      throw new Error('AgentHarnessWrapper must be initialized before importExternalSkill is called.');
    }

    return this.activeService.importExternalSkill(platform, fileName, content, prompt);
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