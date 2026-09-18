import fs from 'fs';
import os from 'os';
import path from 'path';
import { spawnSync } from 'child_process';
import { simpleGit } from 'simple-git';
import { CommandHelperService } from './command-helper.service';

export class GitHelperService {
  private readonly commandHelperService: CommandHelperService;

  constructor(commandHelperService?: CommandHelperService) {
    this.commandHelperService = commandHelperService ?? new CommandHelperService();
  }

  public getRepositoryClonePath(repositoryUrl: string): string {
    const parsedUrl = new URL(repositoryUrl);
    const repoSegments = parsedUrl.pathname
      .split('/')
      .map((segment) => segment.trim())
      .filter(Boolean)
      .filter((segment) => segment !== '_git');

    const normalizedSegments = repoSegments.map((segment) => segment.replace(/\.git$/i, ''));
    const safeHost = parsedUrl.hostname.replace(/[^a-z0-9.-]+/gi, '_');

    return path.join(path.join(os.homedir(), '.spadd', 'repos'), safeHost, ...normalizedSegments);
  }

  public async cloneRepository(repositoryUrl: string, repositoryPat: string, clonePath: string): Promise<void> {
    await fs.promises.mkdir(path.dirname(clonePath), { recursive: true });

    if (fs.existsSync(clonePath)) {
      await fs.promises.rm(clonePath, { recursive: true, force: true });
    }

    const authenticatedUrl = new URL(repositoryUrl);
    authenticatedUrl.username = 'spadd';
    authenticatedUrl.password = repositoryPat;
    const branchFromHash = authenticatedUrl.hash.replace(/^#/, '').trim();
    authenticatedUrl.hash = '';

    const cloneOptions = branchFromHash
      ? ['--branch', branchFromHash, '--single-branch']
      : [];

    const gitBinary = await this.ensureGitInstalled();
    const git = simpleGit({
      baseDir: path.dirname(clonePath),
      binary: gitBinary
    });
    await git.clone(authenticatedUrl.toString(), clonePath, cloneOptions);
  }

  private getGitBinaryPath(): string {
    const pathLookup = spawnSync(
      process.platform === 'win32' ? 'where.exe' : 'which',
      ['git'],
      { encoding: 'utf8', windowsHide: true }
    );
    const discoveredPath = String(pathLookup.stdout ?? '')
      .split(/\r?\n/)
      .map((entry) => entry.trim())
      .find(Boolean);

    const candidates = [
      discoveredPath,
      process.platform === 'win32' ? path.join(process.env.ProgramFiles ?? '', 'Git', 'cmd', 'git.exe') : undefined,
      process.platform === 'win32' ? path.join(process.env.LOCALAPPDATA ?? '', 'Programs', 'Git', 'cmd', 'git.exe') : undefined,
      'git'
    ].filter((candidate): candidate is string => Boolean(candidate));

    const gitBinary = candidates.find((candidate) => candidate === 'git' || fs.existsSync(candidate));
    if (!gitBinary) {
      throw new Error('Git was not found. Install Git for Windows and ensure git.exe is available in PATH.');
    }

    const versionCheck = spawnSync(gitBinary, ['--version'], {
      encoding: 'utf8',
      windowsHide: true
    });
    if (versionCheck.error || versionCheck.status !== 0) {
      throw new Error(
        `Git was found at '${gitBinary}' but could not be executed: ${versionCheck.error?.message || versionCheck.stderr || 'unknown error'}`
      );
    }

    return gitBinary;
  }

  private async ensureGitInstalled(): Promise<string> {
    try {
      return this.getGitBinaryPath();
    } catch (error) {
      if (process.platform !== 'win32') {
        throw error;
      }

      const winget = await this.commandHelperService.runCommand('winget', ['--version']);
      if (!winget.ok) {
        throw new Error(
          'Git for Windows is not installed and winget is unavailable. Install Git for Windows before connecting a repository.'
        );
      }

      const install = await this.commandHelperService.runCommand('winget', [
        'install',
        '--id',
        'Git.Git',
        '-e',
        '--silent',
        '--accept-package-agreements',
        '--accept-source-agreements'
      ], undefined, { timeoutMs: 600000 });

      if (!install.ok) {
        throw new Error(
          install.stderr.trim() ||
          install.stdout.trim() ||
          install.spawnError ||
          'Git for Windows installation failed.'
        );
      }

      try {
        return this.getGitBinaryPath();
      } catch {
        throw new Error('Git for Windows installation completed, but git.exe is still unavailable. Restart the application and try again.');
      }
    }
  }
}
