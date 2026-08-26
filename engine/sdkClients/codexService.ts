import {
  AgentHarnessConstitutionSetupResult,
  AgentHarnessConstitutionSetupResponse,
  BrownfieldStepResponse,
  BugfixStepResponse,
  AgentHarnessInitializeOptions,
  IAgentHarnessService
} from './IAgentHarnessService';

export class CodexService implements IAgentHarnessService {
  private initialized = false;

  public async initialize(_options?: AgentHarnessInitializeOptions): Promise<string> {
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

  public async executeBugfixStep(step: string, workItemNumber: string, prompt: string, workflowId: string): Promise<BugfixStepResponse> {
    if (!this.initialized) {
      throw new Error('CodexService must be initialized before executeBugfixStep is called.');
    }

    return {
      workflowId: String(workflowId || '').trim(),
      step: String(step || '').trim(),
      workItemNumber: String(workItemNumber || '').trim(),
      message: `Codex bug-fix step ${String(step || '').trim()} received prompt: ${String(prompt || '').trim()}`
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
}