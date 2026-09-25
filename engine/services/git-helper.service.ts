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
      binary: gitBinary,
      // gitBinary is discovered from the local filesystem/PATH (not user input); simple-git's
      // default validator rejects paths with spaces (e.g. "C:\Program Files\Git\cmd\git.exe").
      unsafe: { allowUnsafeCustomBinary: true }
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
      process.platform === 'win32' ? path.join(os.homedir(), '.spadd', 'tools', 'git', 'cmd', 'git.exe') : undefined,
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
      if (winget.ok) {
        const install = await this.commandHelperService.runCommand('winget', [
          'install',
          '--id',
          'Git.Git',
          '-e',
          '--silent',
          '--accept-package-agreements',
          '--accept-source-agreements'
        ], undefined, { timeoutMs: 600000 });

        if (install.ok) {
          try {
            return this.getGitBinaryPath();
          } catch {
            // fall through to the direct-download installer below
          }
        }
      }

      const directInstall = await this.installGitForWindowsDirect();
      if (!directInstall.ok) {
        throw new Error(
          directInstall.details ||
          'Git for Windows is not installed and could not be installed automatically (winget unavailable/failed and the direct installer download failed). Install Git for Windows before connecting a repository.'
        );
      }

      try {
        return this.getGitBinaryPath();
      } catch {
        throw new Error('Git for Windows installation completed, but git.exe is still unavailable. Restart the application and try again.');
      }
    }
  }

  private async installGitForWindowsDirect(): Promise<{ ok: boolean; details?: string }> {
    // Fallback for machines where winget is missing/blocked: download the official
    // Git for Windows installer directly and run it silently (mirrors the Azure CLI MSI fallback).
    const script = [
      "$ProgressPreference='SilentlyContinue';",
      "$release = Invoke-RestMethod -Uri 'https://api.github.com/repos/git-for-windows/git/releases/latest';",
      "$asset = $release.assets | Where-Object { $_.name -match '64-bit\\.exe$' } | Select-Object -First 1;",
      "if (-not $asset) { throw 'Could not locate the Git for Windows 64-bit installer asset.' };",
      "$installerPath = Join-Path $env:TEMP 'GitForWindowsInstaller.exe';",
      "Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $installerPath;",
      "Start-Process -FilePath $installerPath -ArgumentList '/VERYSILENT','/NORESTART','/NOCANCEL','/SP-','/SUPPRESSMSGBOXES','/CLOSEAPPLICATIONS','/RESTARTAPPLICATIONS' -Wait;",
      "Remove-Item $installerPath -Force -ErrorAction SilentlyContinue;"
    ].join(' ');

    // Pass as -EncodedCommand: the script's pipe/semicolon characters would otherwise be
    // parsed as cmd.exe metacharacters (spawn uses shell:true on win32), breaking the pipeline.
    const encodedScript = Buffer.from(script, 'utf16le').toString('base64');
    const install = await this.commandHelperService.runCommand(
      'powershell',
      ['-NoProfile', '-EncodedCommand', encodedScript],
      undefined,
      { timeoutMs: 600000 }
    );

    return {
      ok: install.ok,
      details: install.ok ? undefined : (install.stderr.trim() || install.stdout.trim() || install.spawnError)
    };
  }
}
