import path from 'path';
import os from 'os';
import fs from 'fs';
import { promises as fsPromises } from 'fs';
import { Request, Response } from 'express';
import { CommandHelperService } from '../services/command-helper.service';

type VersionInfo = { version: string; available: boolean };

export class AboutController {
  private static readonly commandHelperService = new CommandHelperService();

  private static async readEngineVersion(): Promise<string> {
    try {
      const packagePath = path.join(process.cwd(), 'package.json');
      const packageJson = JSON.parse(await fsPromises.readFile(packagePath, 'utf8')) as { version?: unknown };
      return String(packageJson.version ?? 'Unavailable');
    } catch {
      try {
        const packageJson = JSON.parse(await fsPromises.readFile(path.join(__dirname, '..', '..', 'package.json'), 'utf8')) as { version?: unknown };
        return String(packageJson.version ?? 'Unavailable');
      } catch {
        return 'Unavailable';
      }
    }
  }

  private static async readCommandVersion(
    command: string,
    args: string[],
    parser?: (output: string) => string,
    env?: NodeJS.ProcessEnv
  ): Promise<VersionInfo> {
    try {
      const result = await AboutController.commandHelperService.runCommand(command, args, undefined, { env });
      const output = `${result.stdout}\n${result.stderr}`.trim();
      if (!result.ok || !output) return { version: 'Unavailable', available: false };
      return { version: parser ? parser(output) : output.split(/\r?\n/)[0].trim(), available: true };
    } catch {
      return { version: 'Unavailable', available: false };
    }
  }

  private static async readSpecifyVersion(): Promise<VersionInfo> {
    const userToolBin = path.join(os.homedir(), '.spadd', 'tools', 'uv', 'bin');
    const pathKey = Object.keys(process.env).find((key) => key.toLowerCase() === 'path') || 'PATH';
    const commandEnv: NodeJS.ProcessEnv = {
      UV_TOOL_BIN_DIR: userToolBin,
      [pathKey]: [userToolBin, path.join(os.homedir(), '.spadd', 'tools', 'uv'), process.env[pathKey] || '']
        .filter(Boolean)
        .join(path.delimiter)
    };
    const candidates = process.platform === 'win32'
      ? [
          path.join(userToolBin, 'specify.exe'),
          path.join(userToolBin, 'specify.cmd'),
          path.join(userToolBin, 'specify'),
          'specify'
        ]
      : [path.join(userToolBin, 'specify'), 'specify'];

    for (const candidate of candidates) {
      if (path.isAbsolute(candidate) && !fs.existsSync(candidate)) {
        continue;
      }

      const version = await AboutController.readCommandVersion(candidate, ['--version'], undefined, commandEnv);
      if (version.available) {
        return version;
      }
    }

    return { version: 'Unavailable', available: false };
  }

  public static async getVersions(_req: Request, res: Response): Promise<void> {
    const [engineVersion, copilotCli, speckit, azureCli] = await Promise.all([
      AboutController.readEngineVersion(),
      AboutController.readCommandVersion('copilot', ['--version'], (output) => output.match(/GitHub Copilot CLI\s+([^\r\n]+)/i)?.[1]?.trim() || output.split(/\r?\n/)[0].trim()),
      AboutController.readSpecifyVersion(),
      AboutController.readCommandVersion('az', ['version'], (output) => {
        try {
          const parsed = JSON.parse(output) as { 'azure-cli'?: unknown };
          return String(parsed['azure-cli'] ?? output.split(/\r?\n/)[0].trim());
        } catch {
          return output.split(/\r?\n/)[0].trim();
        }
      })
    ]);

    res.status(200).json({
      ok: true,
      versions: {
        engine: { version: engineVersion, available: engineVersion !== 'Unavailable' },
        ui: { version: '1.0.0', available: true },
        copilotCli,
        speckit,
        azureCli
      }
    });
  }
}