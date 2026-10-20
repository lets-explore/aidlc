import { GithubCopilotTelemetryTraces, GithubCopilotTokenUsageAggregate } from '../services/github-copilot-session.service';

export type AgentHarnessInitializeOptions = {
  agentFrameworkSdk?: string;
  patToken?: string;
  clonedRepoPath?: string;
  model?: string;
  copilotByokEnabled?: boolean;
  copilotByokProfiles?: CopilotByokProfile[];
  activeCopilotByokProfileId?: string;
  runCopilotInitializationPrompt?: boolean;
  [key: string]: unknown;
};

export type CopilotByokProfile = {
  id: string;
  name: string;
  type: 'openai' | 'azure' | 'anthropic';
  baseUrl: string;
  modelId: string;
  wireModel?: string;
  apiKey?: string;
  wireApi?: 'completions' | 'responses';
  azureApiVersion?: string;
};

export type AgentHarnessImageAttachment = {
  data: string;
  displayName: string;
  mimeType: string;
};

export type BrownfieldStepResponse = {
  status: 'completed' | 'needs_input';
  message: string;
  promptQuestion?: string;
  options?: string[];
  sessionId?: string;
};

export type AgentHarnessRefineInstructionsError = {
  message: string;
  details?: string;
};

export type AgentHarnessRefineInstructionsResult = {
  repoPath: string;
  integration: string;
  configured: boolean;
  response: string;
};

export type AgentHarnessRefineInstructionsResponse =
  | {
      ok: true;
      data: AgentHarnessRefineInstructionsResult;
    }
  | {
      ok: false;
      error: AgentHarnessRefineInstructionsError;
    };

export interface IAgentHarnessService {
  initialize(options?: AgentHarnessInitializeOptions): Promise<string>;
  graphConversation(input: string): Promise<string>;
  runVibeCommand(userPrompt: string, systemPrompt: string, images?: AgentHarnessImageAttachment[]): Promise<string>;
  runbrownfieldStep(step: string, options?: AgentHarnessInitializeOptions): Promise<BrownfieldStepResponse>;
  continueBrownfieldStep(sessionId: string, userAnswer: string, options?: AgentHarnessInitializeOptions): Promise<BrownfieldStepResponse>;
  graphify(options?: AgentHarnessInitializeOptions, includedFolders?: string[]): Promise<string>;
  runSpeckitConstitution(prompt: string, options?: AgentHarnessInitializeOptions): Promise<string>;
  refineInstructions(repoPath: string, integration?: string, options?: AgentHarnessInitializeOptions): Promise<AgentHarnessRefineInstructionsResponse>;
  importExternalSkill(platform: string, fileName: string, content: string, prompt: string): Promise<string>;
  getAggregatedTokenUsage(): GithubCopilotTokenUsageAggregate;
  getTelemetryTraces(): GithubCopilotTelemetryTraces;
}