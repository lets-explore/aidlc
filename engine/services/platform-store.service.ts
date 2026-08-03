import { JobRecord, JobStatus, JobType, RepoRecord, RepoStatus } from '../types';

export class PlatformStoreService {
  private readonly repos = new Map<string, RepoRecord>();
  private readonly jobs = new Map<string, JobRecord>();
  private readonly jobLogs = new Map<string, string[]>();

  public createRepo(repo: RepoRecord): RepoRecord {
    this.repos.set(repo.id, repo);
    return repo;
  }

  public listRepos(): RepoRecord[] {
    return Array.from(this.repos.values()).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  }

  public getRepo(repoId: string): RepoRecord | undefined {
    return this.repos.get(repoId);
  }

  public updateRepo(repoId: string, patch: Partial<RepoRecord>): RepoRecord | undefined {
    const existing = this.repos.get(repoId);
    if (!existing) {
      return undefined;
    }

    const next: RepoRecord = {
      ...existing,
      ...patch,
      updatedAt: new Date().toISOString()
    };

    this.repos.set(repoId, next);
    return next;
  }

  public createJob(job: JobRecord): JobRecord {
    this.jobs.set(job.id, job);
    this.jobLogs.set(job.id, []);
    return job;
  }

  public getJob(jobId: string): JobRecord | undefined {
    return this.jobs.get(jobId);
  }

  public listJobsByRepo(repoId: string): JobRecord[] {
    return Array.from(this.jobs.values())
      .filter((job) => job.repoId === repoId)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  }

  public appendLog(jobId: string, message: string): void {
    const logs = this.jobLogs.get(jobId);
    if (!logs) {
      return;
    }

    logs.push(`[${new Date().toISOString()}] ${message}`);
  }

  public getLogs(jobId: string): string[] {
    return this.jobLogs.get(jobId) || [];
  }

  public markJobRunning(jobId: string): JobRecord | undefined {
    const job = this.jobs.get(jobId);
    if (!job) {
      return undefined;
    }

    const next: JobRecord = {
      ...job,
      status: 'running',
      startedAt: new Date().toISOString()
    };

    this.jobs.set(jobId, next);
    return next;
  }

  public markJobCompleted(jobId: string, exitCode: number): JobRecord | undefined {
    const job = this.jobs.get(jobId);
    if (!job) {
      return undefined;
    }

    const next: JobRecord = {
      ...job,
      status: 'completed',
      finishedAt: new Date().toISOString(),
      exitCode
    };

    this.jobs.set(jobId, next);
    return next;
  }

  public markJobFailed(jobId: string, error: string, exitCode?: number): JobRecord | undefined {
    const job = this.jobs.get(jobId);
    if (!job) {
      return undefined;
    }

    const next: JobRecord = {
      ...job,
      status: 'failed',
      finishedAt: new Date().toISOString(),
      error,
      exitCode
    };

    this.jobs.set(jobId, next);
    return next;
  }
}
