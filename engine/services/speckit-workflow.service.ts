import { randomUUID } from 'crypto';
import { ChildProcess, spawn } from 'child_process';
import { mkdir, rm, writeFile } from 'fs/promises';
import path from 'path';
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
  private static readonly detachedProcesses = new Map<string, ChildProcess>();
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
    const normalizedSlug = this.normalizeBugSlug(normalizedWorkItemNumber, normalizedPrompt);

    const workflowResult = await this.startDetachedWorkflow(
      this.buildWorkflowRunCommand(normalizedWorkflowId, normalizedWorkItemNumber, normalizedPrompt, normalizedSlug),
      normalizedWorkflowId,
      normalizedSlug
    );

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
      `verdict=${verdict}`,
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

  public async killFlow(runId: string): Promise<{ runId: string; killed: boolean; status: string }> {
    const normalizedRunId = String(runId || '').trim();
    if (!/^[A-Za-z0-9_-]+$/.test(normalizedRunId)) {
      throw new Error('runId is required for killFlow.');
    }

    const child = SpeckitWorkflowService.detachedProcesses.get(normalizedRunId);
    if (child?.pid) {
      if (process.platform === 'win32') {
        const result = await this.commandHelperService.runCommand('taskkill', ['/PID', String(child.pid), '/T', '/F']);
        if (!result.ok) {
          throw new Error(result.stderr.trim() || result.stdout.trim() || result.spawnError || 'Failed to terminate workflow process.');
        }
      } else if (!child.kill('SIGTERM')) {
        throw new Error('Failed to terminate workflow process.');
      }
    }

    SpeckitWorkflowService.detachedProcesses.delete(normalizedRunId);
    await rm(path.join(this.clonedRepoPath, '.specify', 'workflows', 'runs', normalizedRunId), { recursive: true, force: true });

    return { runId: normalizedRunId, killed: Boolean(child?.pid), status: child?.pid ? 'aborted' : 'not-running' };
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

  private async startDetachedWorkflow(args: string[], workflowId: string, slug: string): Promise<WorkflowResult> {
    const commandEnv = {
      ...process.env,
      COPILOT_GITHUB_TOKEN: this.patToken,
      GH_TOKEN: this.patToken,
      GITHUB_TOKEN: this.patToken
    };
    const child = spawn('specify', args, {
      cwd: this.clonedRepoPath,
      detached: true,
      stdio: ['pipe', 'pipe', 'pipe'],
      windowsHide: true,
      env: commandEnv
    });

    let stdout = '';
    let stderr = '';
    child.stdout?.on('data', (chunk: Buffer | string) => { stdout += chunk.toString(); });
    child.stderr?.on('data', (chunk: Buffer | string) => { stderr += chunk.toString(); });
    child.once('close', (code, signal) => {
      void this.writeWorkflowProcessOutput(slug, stdout, stderr, code, signal);
    });

    child.stdin?.end();
    child.unref();

    for (let attempt = 0; attempt < 10; attempt += 1) {
      const statusResult = await this.runWorkflowCommand(['workflow', 'status', '--json']);
      const workflowResult = this.parseWorkflowStatus(statusResult.stdout, workflowId);
      if (workflowResult) {
        SpeckitWorkflowService.detachedProcesses.set(workflowResult.runId || '', child);
        child.once('close', () => {
          if (workflowResult.runId) {
            SpeckitWorkflowService.detachedProcesses.delete(workflowResult.runId);
          }
        });
        return workflowResult;
      }

      await new Promise<void>((resolve) => {
        setTimeout(resolve, 100);
      });
    }

    throw new Error(`Detached workflow '${workflowId}' started, but its run ID was not available yet.`);
  }

  private async writeWorkflowProcessOutput(slug: string, stdout: string, stderr: string, code: number | null, signal: NodeJS.Signals | null): Promise<void> {
    const bugDirectory = path.join(this.clonedRepoPath, '.specify', 'bugs', slug);
    const outputPath = path.join(bugDirectory, 'workflow-process.log');
    const output = [
      `exit_code=${code ?? 'null'}`,
      `signal=${signal ?? 'null'}`,
      '',
      '[stdout]',
      stdout,
      '',
      '[stderr]',
      stderr
    ].join('\n');

    try {
      await mkdir(bugDirectory, { recursive: true });
      await writeFile(outputPath, output, 'utf8');
    } catch {
      // Process output must not affect workflow completion or status handling.
    }
  }

  private buildWorkflowRunCommand(workflowId: string, workItemNumber: string, prompt: string, slug: string): string[] {
    const spec = [`slug=${slug}`, `Work item: ${workItemNumber || 'not provided'}`, `Bug report: ${prompt || 'not provided'}`].join(' | ');
    return ['workflow', 'run', workflowId, '--json', '-i', `spec=${spec}`];
  }

  private normalizeBugSlug(workItemNumber: string, prompt: string): string {
    const normalized = [workItemNumber, prompt].join('-')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80);
    return normalized || `bug-${Date.now()}`;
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

  private parseWorkflowStatus(raw: string, workflowId: string): WorkflowResult | null {
    const parsed = JSON.parse(String(raw || '{}')) as {
      runs?: Array<{
        run_id?: unknown;
        workflow_id?: unknown;
        status?: unknown;
        updated_at?: unknown;
      }>;
    };
    const matchingRun = (parsed.runs || [])
      .filter((run) => String(run.workflow_id ?? '').trim() === workflowId)
      .sort((left, right) => String(right.updated_at ?? '').localeCompare(String(left.updated_at ?? '')))[0];

    if (!matchingRun?.run_id) {
      return null;
    }

    return {
      runId: String(matchingRun.run_id),
      workflowId: String(matchingRun.workflow_id ?? workflowId),
      status: String(matchingRun.status ?? 'created'),
      currentStepId: undefined,
      currentStepIndex: undefined
    };
  }
}
