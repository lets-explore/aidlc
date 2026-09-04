import fs from 'fs';
import os from 'os';
import path from 'path';
import { spawn } from 'child_process';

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

  constructor(options?: { timeoutMs?: number; maxOutputChars?: number }) {
    this.defaultTimeoutMs = options?.timeoutMs ?? 180000;
    this.defaultMaxOutputChars = options?.maxOutputChars ?? 20000;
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

    const commandEnv = {
      ...process.env,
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
