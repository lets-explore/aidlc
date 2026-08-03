import { randomUUID } from 'crypto';
import path from 'path';
import { promises as fsPromises } from 'fs';
import os from 'os';
import { JobRecord, JobType, RepoRecord, RepoStatus, SpaddStep } from '../types';
import { CommandRunnerService } from './command-runner.service';
import { PlatformStoreService } from './platform-store.service';
import { WorkspaceService } from './workspace.service';

type QueueOptions = {
  repoId: string;
  type: JobType;
  executable: string;
  args: string[];
  cwd?: string;
  onSuccess?: () => Promise<void> | void;
  onFailure?: (error: string) => Promise<void> | void;
};

type OnboardingConfig = {
  codingAgent?: string;
};

export class RepoPlatformService {
  constructor(
    private readonly store: PlatformStoreService,
    private readonly workspace: WorkspaceService,
    private readonly runner: CommandRunnerService
  ) {}

  public async registerRepo(url: string, branch?: string): Promise<RepoRecord> {
    const id = randomUUID();
    await this.workspace.ensureRoot();

    const repo: RepoRecord = {
      id,
      url,
      branch: branch || 'main',
      localPath: this.workspace.getRepoPath(id),
      status: 'registered',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    return this.store.createRepo(repo);
  }

  public listRepos(): RepoRecord[] {
    return this.store.listRepos();
  }

  public getRepo(repoId: string): RepoRecord | undefined {
    return this.store.getRepo(repoId);
  }

  public listJobs(repoId: string): JobRecord[] {
    return this.store.listJobsByRepo(repoId);
  }

  public getJob(jobId: string): JobRecord | undefined {
    return this.store.getJob(jobId);
  }

  public getJobLogs(jobId: string): string[] {
    return this.store.getLogs(jobId);
  }

  public async queueClone(repoId: string): Promise<JobRecord> {
    const repo = this.requireRepo(repoId);
    await this.workspace.ensureRoot();

    this.store.updateRepo(repoId, { status: 'cloning', lastError: undefined });
    return this.queueJob({
      repoId,
      type: 'clone',
      executable: 'git',
      args: ['clone', '--branch', repo.branch, '--single-branch', repo.url, repo.localPath],
      cwd: this.workspace.getRootPath(),
      onSuccess: () => {
        this.store.updateRepo(repoId, { status: 'ready', lastError: undefined });
      },
      onFailure: (error) => {
        this.store.updateRepo(repoId, { status: 'error', lastError: error });
      }
    });
  }

  public async queuePull(repoId: string): Promise<JobRecord> {
    const repo = this.requireReadyRepo(repoId);
    return this.queueJob({
      repoId,
      type: 'pull',
      executable: 'git',
      args: ['pull', 'origin', repo.branch],
      cwd: repo.localPath
    });
  }

  public async queueSpeckitInit(repoId: string): Promise<JobRecord> {
    const repo = this.requireReadyRepo(repoId);
    const integration = await this.resolveIntegrationFromOnboardingConfig();
    return this.queueJob({
      repoId,
      type: 'speckit-init',
      executable: 'specify',
      args: ['init', '--here', '--integration', integration, '--script', 'ps', '--no-git', '--force'],
      cwd: repo.localPath
    });
  }

  public async queueSpaddStep(repoId: string, step: SpaddStep, feature: string): Promise<JobRecord> {
    const repo = this.requireReadyRepo(repoId);
    const integration = await this.resolveIntegrationFromOnboardingConfig();
    const typeMap: Record<SpaddStep, JobType> = {
      specify: 'spadd-specify',
      plan: 'spadd-plan',
      task: 'spadd-tasks',
      implement: 'spadd-implement'
    };

    const normalizedStep = step === 'task' ? 'tasks' : step;
    const workflowPath = await this.ensureStepWorkflow(repo.localPath, normalizedStep as 'specify' | 'plan' | 'tasks' | 'implement');

    return this.queueJob({
      repoId,
      type: typeMap[step],
      executable: 'specify',
      args: ['workflow', 'run', workflowPath, '-i', `spec=${feature}`, '-i', `integration=${integration}`],
      cwd: repo.localPath
    });
  }

  private async ensureStepWorkflow(
    repoPath: string,
    step: 'specify' | 'plan' | 'tasks' | 'implement'
  ): Promise<string> {
    const workflowDir = path.join(repoPath, '.spadd', 'workflows');
    const workflowPath = path.join(workflowDir, `${step}.yml`);

    const commandMap: Record<'specify' | 'plan' | 'tasks' | 'implement', string> = {
      specify: 'speckit.specify',
      plan: 'speckit.plan',
      tasks: 'speckit.tasks',
      implement: 'speckit.implement'
    };

    const content = [
      'schema_version: "1.0"',
      'workflow:',
      `  id: "spadd-${step}"`,
      `  name: "Spadd ${step}"`,
      '  version: "1.0.0"',
      '  author: "Spadd"',
      `  description: "Run the ${step} step for a single repo workspace"`,
      '',
      'requires:',
      '  integrations:',
      '    any: ["copilot", "claude", "gemini"]',
      '',
      'inputs:',
      '  spec:',
      '    type: string',
      '    required: true',
      '  integration:',
      '    type: string',
      '    default: "copilot"',
      '',
      'steps:',
      `  - id: ${step}`,
      `    command: ${commandMap[step]}`,
      '    integration: "{{ inputs.integration }}"',
      '    input:',
      '      args: "{{ inputs.spec }}"',
      ''
    ].join('\n');

    await fsPromises.mkdir(workflowDir, { recursive: true });
    await fsPromises.writeFile(workflowPath, content, 'utf8');

    return workflowPath;
  }

  private async resolveIntegrationFromOnboardingConfig(): Promise<string> {
    const configPath = path.resolve(os.homedir(), '.spadd', '.configs', 'onboarding-config.json');

    try {
      const raw = await fsPromises.readFile(configPath, 'utf8');
      const config = JSON.parse(raw) as OnboardingConfig;
      return String(config.codingAgent ?? '').trim().toLowerCase() || 'copilot';
    } catch {
      return 'copilot';
    }
  }

  private requireRepo(repoId: string): RepoRecord {
    const repo = this.store.getRepo(repoId);
    if (!repo) {
      throw new Error(`Repository '${repoId}' not found.`);
    }
    return repo;
  }

  private requireReadyRepo(repoId: string): RepoRecord {
    const repo = this.requireRepo(repoId);
    if (repo.status !== 'ready') {
      throw new Error(`Repository '${repoId}' is not ready. Current status: ${repo.status}.`);
    }
    return repo;
  }

  private async queueJob(options: QueueOptions): Promise<JobRecord> {
    const repo = this.requireRepo(options.repoId);
    const commandText = [options.executable, ...options.args].join(' ');
    const job: JobRecord = {
      id: randomUUID(),
      repoId: options.repoId,
      type: options.type,
      command: commandText,
      status: 'queued',
      createdAt: new Date().toISOString()
    };

    this.store.createJob(job);

    setImmediate(async () => {
      this.store.markJobRunning(job.id);
      this.store.appendLog(job.id, `Running command: ${commandText}`);

      try {
        const exitCode = await this.runner.run(options.executable, options.args, options.cwd || repo.localPath, (line) => {
          this.store.appendLog(job.id, line);
        });

        if (exitCode === 0) {
          this.store.markJobCompleted(job.id, exitCode);
          if (options.onSuccess) {
            await options.onSuccess();
          }
          return;
        }

        const errorMessage = `Command failed with exit code ${exitCode}.`;
        this.store.markJobFailed(job.id, errorMessage, exitCode);
        if (options.onFailure) {
          await options.onFailure(errorMessage);
        }
      } catch (error: any) {
        const message = error?.message || String(error);
        this.store.markJobFailed(job.id, message);
        if (options.onFailure) {
          await options.onFailure(message);
        }
      }
    });

    return job;
  }
}
