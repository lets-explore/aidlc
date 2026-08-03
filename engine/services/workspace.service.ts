import path from 'path';
import os from 'os';
import { promises as fsPromises } from 'fs';

export class WorkspaceService {
  private readonly rootPath: string;

  constructor(rootPath?: string) {
    this.rootPath = rootPath || path.resolve(os.homedir(), '.spadd', 'workspaces');
  }

  public getRootPath(): string {
    return this.rootPath;
  }

  public getRepoPath(repoId: string): string {
    return path.join(this.rootPath, repoId);
  }

  public async ensureRoot(): Promise<void> {
    await fsPromises.mkdir(this.rootPath, { recursive: true });
  }

  public async ensureRepoWorkspace(repoId: string): Promise<string> {
    const repoPath = this.getRepoPath(repoId);
    await fsPromises.mkdir(repoPath, { recursive: true });
    return repoPath;
  }
}
