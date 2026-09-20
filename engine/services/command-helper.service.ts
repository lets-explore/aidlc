import fs from 'fs';
import os from 'os';
import path from 'path';
import { spawn, spawnSync } from 'child_process';

export type CommandOutcome = {
  ok: boolean;
  command: string;
  args: string[];
  cwd: string;
  exitCode: number | null;
  timedOut: boolean;
  stdout: string;
  stderr: string;
  durationMs: number;
  spawnError?: string;
};

export type RunCommandOptions = {
  stdinText?: string;
  timeoutMs?: number;
  maxOutputChars?: number;
  shell?: boolean | string;
  env?: NodeJS.ProcessEnv;
};

export class CommandHelperService {
  private readonly defaultTimeoutMs: number;
  private readonly defaultMaxOutputChars: number;
  // undefined = not computed yet, null = unavailable on this machine.
  private static cachedCaBundlePath: string | null | undefined;

  constructor(options?: { timeoutMs?: number; maxOutputChars?: number }) {
    this.defaultTimeoutMs = options?.timeoutMs ?? 180000;
    this.defaultMaxOutputChars = options?.maxOutputChars ?? 20000;
  }

  // Node (and therefore npm) ignores the Windows certificate store, so on machines behind a
  // TLS-inspecting corporate proxy (which injects a root CA that Windows trusts but Node
  // doesn't) npm fails with SELF_SIGNED_CERT_IN_CHAIN. Export the OS-trusted root CAs once
  // and point NODE_EXTRA_CA_CERTS at them so spawned Node-based CLIs (npm, etc.) trust them too.
  private static getWindowsCaBundlePath(): string | undefined {
    if (process.platform !== 'win32') {
      return undefined;
    }

    if (CommandHelperService.cachedCaBundlePath !== undefined) {
      return CommandHelperService.cachedCaBundlePath ?? undefined;
    }

    const bundlePath = path.join(os.homedir(), '.spadd', 'certs', 'windows-root-ca-bundle.pem');

    try {
      if (fs.existsSync(bundlePath) && fs.statSync(bundlePath).size > 0) {
        CommandHelperService.cachedCaBundlePath = bundlePath;
        return bundlePath;
      }
    } catch {
      // fall through and try to regenerate
    }

    try {
      fs.mkdirSync(path.dirname(bundlePath), { recursive: true });
      const escapedBundlePath = bundlePath.replace(/'/g, "''");
      const script = [
        "$ErrorActionPreference = 'Stop';",
        "$stores = @('Cert:\\LocalMachine\\Root','Cert:\\CurrentUser\\Root');",
        "$lines = foreach ($store in $stores) {",
        "  Get-ChildItem -Path $store -ErrorAction SilentlyContinue | ForEach-Object {",
        "    '-----BEGIN CERTIFICATE-----';",
        "    [Convert]::ToBase64String($_.RawData, 'InsertLineBreaks');",
        "    '-----END CERTIFICATE-----';",
        "  }",
        "};",
        `$lines -join [Environment]::NewLine | Set-Content -Path '${escapedBundlePath}' -Encoding ascii;`
      ].join(' ');
      const encodedScript = Buffer.from(script, 'utf16le').toString('base64');
      const result = spawnSync('powershell', ['-NoProfile', '-EncodedCommand', encodedScript], {
        encoding: 'utf8',
        windowsHide: true,
        timeout: 30000
      });

      if (!result.error && fs.existsSync(bundlePath) && fs.statSync(bundlePath).size > 0) {
        CommandHelperService.cachedCaBundlePath = bundlePath;
        return bundlePath;
      }
    } catch {
      // ignore; fall back to no bundle below
    }

    CommandHelperService.cachedCaBundlePath = null;
    return undefined;
  }

  public async runCommand(
    command: string,
    args: string[],
    cwd = path.resolve(os.homedir(), '.spadd'),
    options?: RunCommandOptions
  ): Promise<CommandOutcome> {
    const startedAt = Date.now();
    const timeoutMs = options?.timeoutMs ?? this.defaultTimeoutMs;
    const maxOutputChars = options?.maxOutputChars ?? this.defaultMaxOutputChars;
    const caBundlePath = CommandHelperService.getWindowsCaBundlePath();

    const commandEnv = {
      ...process.env,
      ...(caBundlePath ? { NODE_EXTRA_CA_CERTS: process.env.NODE_EXTRA_CA_CERTS || caBundlePath } : {}),
      PYTHONUTF8: process.env.PYTHONUTF8 || '1',
      PYTHONIOENCODING: process.env.PYTHONIOENCODING || 'utf-8',
      LANG: process.env.LANG || 'C.UTF-8',
      LC_ALL: process.env.LC_ALL || 'C.UTF-8',
      NO_COLOR: process.env.NO_COLOR || '1',
      CLICOLOR: process.env.CLICOLOR || '0',
      FORCE_COLOR: process.env.FORCE_COLOR || '0',
      TERM: process.env.TERM || 'dumb',
      ...options?.env
    };

    return new Promise<CommandOutcome>((resolve) => {
      const useShell = options?.shell ?? (process.platform === 'win32');
      const child = spawn(command, args, {
        cwd,
        shell: useShell,
        env: commandEnv
      });

      if (options?.stdinText) {
        child.stdin?.write(options.stdinText, 'utf8', () => {
          child.stdin?.end();
        });
      }

      let stdout = '';
      let stderr = '';
      let finished = false;
      let timedOut = false;
      let spawnError: string | undefined;

      child.stdout?.setEncoding('utf8');
      child.stderr?.setEncoding('utf8');

      const appendOutput = (current: string, nextChunk: string): string => {
        const combined = current + nextChunk;
        if (combined.length <= maxOutputChars) {
          return combined;
        }

        return combined.slice(combined.length - maxOutputChars);
      };

      const finish = (exitCode: number | null): void => {
        if (finished) {
          return;
        }

        finished = true;
        clearTimeout(timeoutRef);

        resolve({
          ok: exitCode === 0 && !timedOut && !spawnError,
          command,
          args,
          cwd,
          exitCode,
          timedOut,
          stdout,
          stderr,
          durationMs: Date.now() - startedAt,
          spawnError
        });
      };

      child.stdout.on('data', (chunk: Buffer | string) => {
        stdout = appendOutput(stdout, typeof chunk === 'string' ? chunk : chunk.toString('utf8'));
      });

      child.stderr.on('data', (chunk: Buffer | string) => {
        stderr = appendOutput(stderr, typeof chunk === 'string' ? chunk : chunk.toString('utf8'));
      });

      child.on('error', (error) => {
        spawnError = error.message;
      });

      child.on('close', (code) => {
        finish(code);
      });

      const timeoutRef = setTimeout(() => {
        timedOut = true;
        child.kill();
      }, timeoutMs);
    });
  }
}
