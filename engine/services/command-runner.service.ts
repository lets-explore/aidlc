import { spawn } from 'child_process';

export class CommandRunnerService {
  public run(command: string, args: string[], cwd: string, onLog?: (line: string) => void): Promise<number> {
    return new Promise((resolve, reject) => {
      const proc = spawn(command, args, {
        cwd,
        env: process.env
      });

      proc.stdout.on('data', (chunk: Buffer) => {
        const text = chunk.toString().trim();
        if (text && onLog) {
          onLog(text);
        }
      });

      proc.stderr.on('data', (chunk: Buffer) => {
        const text = chunk.toString().trim();
        if (text && onLog) {
          onLog(text);
        }
      });

      proc.on('error', (error) => {
        reject(error);
      });

      proc.on('close', (code) => {
        resolve(code ?? 1);
      });
    });
  }
}
