import { randomUUID } from 'crypto';
import { CommandHelperService } from './command-helper.service';

export type SpeckitWorkflowResponse = {
  workflowId: string;
  step: string;
  workItemNumber: string;
  message: string;
};

type WorkflowResult = {
  runId?: string;
  workflowId?: string;
  status: string;
  currentStepId?: string;
  currentStepIndex?: number;
  error?: string;
};

export class SpeckitWorkflowService {
  private readonly commandHelperService: CommandHelperService;

  constructor(
    private readonly clonedRepoPath: string,
    private readonly patToken: string,
    commandHelperService?: CommandHelperService
  ) {
    this.commandHelperService = commandHelperService ?? new CommandHelperService();
  }

  public async startFlow(workItemNumber: string, prompt: string, workflowId: string): Promise<SpeckitWorkflowResponse> {
    const normalizedWorkItemNumber = String(workItemNumber || '').trim();
    const normalizedPrompt = String(prompt || '').trim();
    const normalizedWorkflowId = String(workflowId || '').trim();
    if (!normalizedWorkItemNumber && !normalizedPrompt) {
      throw new Error('Either workItemNumber or prompt is required for startFlow.');
    }
    if (!normalizedWorkflowId) throw new Error('workflow_id is required for startFlow.');

    const commandResult = await this.runWorkflowCommand(this.buildWorkflowRunCommand(normalizedWorkflowId, normalizedWorkItemNumber, normalizedPrompt));
    const workflowResult = this.parseWorkflowResult(commandResult.stdout);

    return {
      workflowId: workflowResult.workflowId || randomUUID(),
      step: workflowResult.currentStepId || 'assess',
      workItemNumber: normalizedWorkItemNumber,
      message: JSON.stringify(workflowResult)
    };
  }

  public async restartFlow(runId: string): Promise<SpeckitWorkflowResponse> {
    const normalizedRunId = String(runId || '').trim();
    if (!normalizedRunId) {
      throw new Error('runId is required for restartFlow.');
    }

    const commandResult = await this.runWorkflowCommand(['workflow', 'resume', normalizedRunId, '--json']);
    const workflowResult = this.parseWorkflowResult(commandResult.stdout);

    return {
      workflowId: workflowResult.workflowId || normalizedRunId,
      step: workflowResult.currentStepId || 'assess',
      workItemNumber: '',
      message: JSON.stringify(workflowResult)
    };
  }

  public async resumeFlow(runId: string, verdict: 'approve' | 'reject'): Promise<SpeckitWorkflowResponse> {
    const normalizedRunId = String(runId || '').trim();
    if (!normalizedRunId) {
      throw new Error('runId is required for resumeFlow.');
    }

    const commandResult = await this.runWorkflowCommand([
      'workflow',
      'resume',
      normalizedRunId,
      '--input',
      `spec_verdict=${verdict}`,
      '--json'
    ]);
    const workflowResult = this.parseWorkflowResult(commandResult.stdout);

    return {
      workflowId: workflowResult.workflowId || normalizedRunId,
      step: workflowResult.currentStepId || 'assess',
      workItemNumber: '',
      message: JSON.stringify(workflowResult)
    };
  }

  private async runWorkflowCommand(args: string[]) {
    const commandResult = await this.commandHelperService.runCommand('specify', args, this.clonedRepoPath, {
      timeoutMs: 1800000,
      env: {
        COPILOT_GITHUB_TOKEN: this.patToken,
        GH_TOKEN: this.patToken,
        GITHUB_TOKEN: this.patToken
      }
    });

    if (!commandResult.ok) {
      throw new Error(
        commandResult.stderr.trim() ||
        commandResult.stdout.trim() ||
        commandResult.spawnError ||
        `Spec Kit workflow command failed with exit code ${commandResult.exitCode}.`
      );
    }

    return commandResult;
  }

  private buildWorkflowRunCommand(workflowId: string, workItemNumber: string, prompt: string): string[] {
    const spec = [`Work item: ${workItemNumber || 'not provided'}`, `Bug report: ${prompt || 'not provided'}`].join(' | ');
    return ['workflow', 'run', workflowId, '--json', '-i', `spec="${spec}"`];
  }

  private parseWorkflowResult(raw: string): WorkflowResult {
    const text = String(raw || '').trim();
    const startIndex = text.indexOf('{');
    const endIndex = text.lastIndexOf('}');
    if (startIndex < 0 || endIndex <= startIndex) {
      throw new Error('Workflow command did not return a JSON result.');
    }

    const parsed = JSON.parse(text.slice(startIndex, endIndex + 1)) as {
      run_id?: unknown;
      workflow_id?: unknown;
      status?: unknown;
      current_step_id?: unknown;
      current_step_index?: unknown;
      error?: unknown;
    };
    const status = String(parsed.status ?? '').trim();
    if (!status) {
      throw new Error('Workflow command returned an invalid status.');
    }
    if (status === 'failed' || status === 'aborted') {
      throw new Error(String(parsed.error || `Workflow ${status}.`));
    }

    return {
      runId: String(parsed.run_id ?? '').trim() || undefined,
      workflowId: String(parsed.workflow_id ?? '').trim() || undefined,
      status,
      currentStepId: String(parsed.current_step_id ?? '').trim() || undefined,
      currentStepIndex: typeof parsed.current_step_index === 'number' ? parsed.current_step_index : undefined
    };
  }
}
