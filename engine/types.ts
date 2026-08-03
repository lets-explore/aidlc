export type SpaddStep = 'specify' | 'plan' | 'task' | 'implement';

export type RepoStatus = 'registered' | 'cloning' | 'ready' | 'error';
export type JobStatus = 'queued' | 'running' | 'completed' | 'failed';
export type JobType = 'clone' | 'pull' | 'speckit-init' | 'spadd-specify' | 'spadd-plan' | 'spadd-tasks' | 'spadd-implement';

export interface RepoRecord {
  id: string;
  url: string;
  branch: string;
  localPath: string;
  status: RepoStatus;
  createdAt: string;
  updatedAt: string;
  lastError?: string;
}

export interface JobRecord {
  id: string;
  repoId: string;
  type: JobType;
  command: string;
  status: JobStatus;
  createdAt: string;
  startedAt?: string;
  finishedAt?: string;
  exitCode?: number;
  error?: string;
}