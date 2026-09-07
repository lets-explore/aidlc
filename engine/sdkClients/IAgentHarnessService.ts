import { GithubCopilotTelemetryTraces, GithubCopilotTokenUsageAggregate } from '../services/github-copilot-session.service';

export type AgentHarnessInitializeOptions = {
  agentFrameworkSdk?: string;
  patToken?: string;
  clonedRepoPath?: string;
  model?: string;
  runCopilotInitializationPrompt?: boolean;
  [key: string]: unknown;
};

export type AgentHarnessConstitutionSetupError = {
  step: 'check' | 'install' | 'init';
  code:
    | 'INVALID_REPO_PATH'
    | 'UV_NOT_FOUND'
    | 'SPECIFY_NOT_FOUND'
    | 'INSTALL_FAILED'
    | 'EXTENSION_INSTALL_FAILED'
    | 'INIT_FAILED'
    | 'COMMAND_FAILED'
    | 'COMMAND_TIMEOUT';
  message: string;
  command?: string;
  commandArgs?: string[];
  details?: string;
  exitCode?: number | null;
  stdout?: string;
  stderr?: string;
};

export type AgentHarnessConstitutionSetupResult = {
  repoPath: string;
  integration: string;
  configured: boolean;
  response: string;
};

export type AgentHarnessConstitutionSetupResponse =
  | {
      ok: true;
      data: AgentHarnessConstitutionSetupResult;
    }
  | {
      ok: false;
      error: AgentHarnessConstitutionSetupError;
    };

export type BrownfieldStepResponse = {
  status: 'completed' | 'needs_input';
  message: string;
  promptQuestion?: string;
  options?: string[];
  sessionId?: string;
};

export type BugfixStepResponse = {
  workflowId: string;
  step: string;
  workItemNumber: string;
  message: string;
};

export interface IAgentHarnessService {
  initialize(options?: AgentHarnessInitializeOptions): Promise<string>;
  graphConversation(input: string): Promise<string>;
  runbrownfieldStep(step: string, options?: AgentHarnessInitializeOptions): Promise<BrownfieldStepResponse>;
  continueBrownfieldStep(sessionId: string, userAnswer: string, options?: AgentHarnessInitializeOptions): Promise<BrownfieldStepResponse>;
  startBugFlow(workItemNumber: string, prompt: string, runId?: string): Promise<BugfixStepResponse>;
  restartBugFlow(runId: string): Promise<BugfixStepResponse>;
  graphify(options?: AgentHarnessInitializeOptions, includedFolders?: string[]): Promise<string>;
  setupConstitution(repoPath: string, integration?: string, _options?: AgentHarnessInitializeOptions): Promise<AgentHarnessConstitutionSetupResponse>;
  importExternalSkill(platform: string, fileName: string, content: string, prompt: string): Promise<string>;
  getAggregatedTokenUsage(): GithubCopilotTokenUsageAggregate;
  getTelemetryTraces(): GithubCopilotTelemetryTraces;
}