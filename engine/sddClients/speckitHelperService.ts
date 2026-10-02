import fs from 'fs';
import os from 'os';
import path from 'path';
import { promises as fsPromises } from 'fs';
import { CommandHelperService, CommandOutcome, RunCommandOptions } from '../services/command-helper.service';

type SpeckitStep = 'check' | 'install' | 'init';

export type SpeckitErrorCode =
  | 'INVALID_REPO_PATH'
  | 'UV_NOT_FOUND'
  | 'SPECIFY_NOT_FOUND'
  | 'INSTALL_FAILED'
  | 'EXTENSION_INSTALL_FAILED'
  | 'INIT_FAILED'
  | 'COMMAND_FAILED'
  | 'COMMAND_TIMEOUT';

export type SpeckitError = {
  step: SpeckitStep;
  code: SpeckitErrorCode;
  message: string;
  command?: string;
  commandArgs?: string[];
  details?: string;
  exitCode?: number | null;
  stdout?: string;
  stderr?: string;
};

export type SpeckitResult<T> =
  | {
      ok: true;
      data: T;
    }
  | {
      ok: false;
      error: SpeckitError;
    };

export { CommandOutcome, RunCommandOptions };

export type SpecifyCheckResult = {
  exists: boolean;
  version?: string;
  command: Pick<CommandOutcome, 'command' | 'args' | 'exitCode' | 'stdout' | 'stderr' | 'durationMs'>;
};

export type SpecifyInstallResult = {
  installed: boolean;
  alreadyPresent: boolean;
  version?: string;
  extensions: SpecifyExtensionInstallResult[];
};

export type SpecifyExtensionInstallResult = {
  name: string;
  source?: string;
  installed: boolean;
  alreadyPresent: boolean;
};

export type SpecifyInitResult = {
  repoPath: string;
  integration: string;
  initialized: boolean;
};

type SpecifyConstitutionResult = {
  repoPath: string;
  integration: string;
  configured: boolean;
};

export type EnsureSpecifyAndInitResult = {
  install: SpecifyInstallResult;
  init: SpecifyInitResult;
};

type ParsedExtensionSpec = {
  name: string;
  source?: string;
};

const DEFAULT_SPECIFY_EXTENSIONS: string[] = [
  'git',
  'bug',
  'azure-devops(https://github.com/pragya247/spec-kit-azure-devops/archive/refs/tags/v1.0.0.zip)',
  'brownfield(https://github.com/Quratulain-bilal/spec-kit-brownfield/archive/refs/tags/v1.0.0.zip)',
  'spec-kit-sync(https://github.com/bgervin/spec-kit-sync/archive/refs/tags/v0.1.0.zip)',
  'markitdown(https://github.com/BenBtg/spec-kit-markitdown/archive/refs/tags/v1.0.0.zip)',
  'diagram(https://github.com/Quratulain-bilal/spec-kit-diagram-/archive/refs/tags/v1.0.0.zip)',
  'loop(https://github.com/formin/spec-kit-loop/archive/refs/tags/v1.0.0.zip)',
  'agent-assign(https://github.com/xymelon/spec-kit-agent-assign/archive/refs/tags/v1.0.0.zip)'
];

export class SpeckitHelperService {
  private readonly timeoutMs: number;
  private readonly maxOutputChars: number;
  private readonly extensionSpecs: ParsedExtensionSpec[];
  private readonly commandHelperService: CommandHelperService;

  constructor(options?: { timeoutMs?: number; maxOutputChars?: number; extensions?: string[]; commandHelperService?: CommandHelperService }) {
    this.timeoutMs = options?.timeoutMs ?? 180000;
    this.maxOutputChars = options?.maxOutputChars ?? 20000;
    this.extensionSpecs = this.resolveExtensionSpecs(options?.extensions);
    this.commandHelperService = options?.commandHelperService ?? new CommandHelperService({
      timeoutMs: this.timeoutMs,
      maxOutputChars: this.maxOutputChars
    });
  }

  public async checkSpecifyExists(): Promise<SpeckitResult<SpecifyCheckResult>> {
    const outcome = await this.runCommand('specify', ['--version']);
    const exists = outcome.ok;
    const version = exists ? (outcome.stdout || outcome.stderr).trim().split(/\r?\n/)[0] : undefined;

    return {
      ok: true,
      data: {
        exists,
        version,
        command: {
          command: outcome.command,
          args: outcome.args,
          exitCode: outcome.exitCode,
          stdout: outcome.stdout,
          stderr: outcome.stderr,
          durationMs: outcome.durationMs
        }
      }
    };
  }

  private getEngineDirectory(): string {
    const normalizedDirectory = path.normalize(__dirname).toLowerCase();
    const distClientSuffix = path.normalize(path.join('dist', 'sddClients')).toLowerCase();
    return normalizedDirectory.endsWith(distClientSuffix)
      ? path.resolve(__dirname, '..', '..')
      : path.resolve(__dirname, '..');
  }

  private getExternalResourcePath(directory: string, resourceName: string): string {
    const executableResourcePath = path.join(path.dirname(process.execPath), directory, resourceName);
    return fs.existsSync(executableResourcePath)
      ? executableResourcePath
      : path.join(this.getEngineDirectory(), directory, resourceName);
  }

  public async setupLocalPresets(repoPath: string, presetName: string, env?: NodeJS.ProcessEnv): Promise<void> {
    const presetPath = this.getExternalResourcePath('presets', presetName);
    const presetInfoResult = await this.runCommand(
      'specify',
      ['preset', 'info', presetName],
      repoPath,
      { env }
    );

    if (presetInfoResult.timedOut || presetInfoResult.spawnError) {
      throw new Error(
        presetInfoResult.stderr.trim() ||
        presetInfoResult.stdout.trim() ||
        presetInfoResult.spawnError ||
        `Failed to check the ${presetName} preset with exit code ${presetInfoResult.exitCode}.`
      );
    }

    if (presetInfoResult.ok) {
      const removeResult = await this.runCommand(
        'specify',
        ['preset', 'remove', presetName],
        repoPath,
        { env }
      );

      if (!removeResult.ok) {
        throw new Error(
          removeResult.stderr.trim() ||
          removeResult.stdout.trim() ||
          removeResult.spawnError ||
          `Failed to remove the existing ${presetName} preset with exit code ${removeResult.exitCode}.`
        );
      }
    }

    const commandResult = await this.runCommand(
      'specify',
      ['preset', 'add', '--dev', presetPath, '--priority', '5'],
      repoPath,
      { env }
    );

    if (!commandResult.ok) {
      throw new Error(
        commandResult.stderr.trim() ||
        commandResult.stdout.trim() ||
        commandResult.spawnError ||
        `Failed to install the local ${presetName} preset with exit code ${commandResult.exitCode}.`
      );
    }
  }

  public async runWithoutLocalPreset<T>(
    repoPath: string,
    presetName: string,
    action: () => Promise<T>
  ): Promise<T> {
    const presetPath = path.join(repoPath, '.specify', 'presets', presetName);
    if (!fs.existsSync(presetPath)) {
      return action();
    }

    const backupPath = path.join(
      path.dirname(repoPath),
      `.spadd-${presetName}-preset-backup-${process.pid}-${Date.now()}`
    );

    await fsPromises.rename(presetPath, backupPath);
    try {
      return await action();
    } finally {
      await fsPromises.rename(backupPath, presetPath);
    }
  }

  public async setupLocalExtensions(repoPath: string, extensionName: string, env?: NodeJS.ProcessEnv): Promise<void> {
    const extensionPath = this.getExternalResourcePath('extensions', extensionName);
    const listResult = await this.runCommand(
      'specify',
      ['extension', 'list', '--json'],
      repoPath,
      { env }
    );

    if (!listResult.ok) {
      throw new Error(
        listResult.stderr.trim() ||
        listResult.stdout.trim() ||
        listResult.spawnError ||
        `Failed to list extensions with exit code ${listResult.exitCode}.`
      );
    }

    const escapedExtensionName = extensionName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const extensionAlreadyExists = new RegExp(`(^|[\\s|])${escapedExtensionName}(?=$|[\\s|])`, 'i')
      .test(`${listResult.stdout}\n${listResult.stderr}`);

    if (extensionAlreadyExists) {
      const removeResult = await this.runCommand(
        'specify',
        ['extension', 'remove', extensionName],
        repoPath,
        { env, stdinText: 'y\n' }
      );

      if (!removeResult.ok) {
        throw new Error(
          removeResult.stderr.trim() ||
          removeResult.stdout.trim() ||
          removeResult.spawnError ||
          `Failed to remove the existing ${extensionName} extension with exit code ${removeResult.exitCode}.`
        );
      }
    }

    const commandResult = await this.runCommand(
      'specify',
      ['extension', 'add', '--dev', extensionPath],
      repoPath,
      { env }
    );

    if (!commandResult.ok) {
      throw new Error(
        commandResult.stderr.trim() ||
        commandResult.stdout.trim() ||
        commandResult.spawnError ||
        `Failed to install the local ${extensionName} extension with exit code ${commandResult.exitCode}.`
      );
    }
  }

  public async setupLocalWorkflows(
    repoPath: string,
    workflowName: string,
    workflowFileName: string,
    env?: NodeJS.ProcessEnv
  ): Promise<void> {
    const workflowPath = this.getExternalResourcePath('overlays', workflowFileName);
    const catalogResult = await this.runCommand(
      'specify',
      ['workflow', 'list'],
      repoPath,
      { env }
    );

    if (!catalogResult.ok) {
      throw new Error(
        catalogResult.stderr.trim() ||
        catalogResult.stdout.trim() ||
        catalogResult.spawnError ||
        `Failed to list workflows with exit code ${catalogResult.exitCode}.`
      );
    }

    const escapedWorkflowName = workflowName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const workflowAlreadyExists = new RegExp(`(^|[\\s|])${escapedWorkflowName}(?=$|[\\s|])`, 'i')
      .test(`${catalogResult.stdout}\n${catalogResult.stderr}`);

    if (workflowAlreadyExists) {
      const removeResult = await this.runCommand(
        'specify',
        ['workflow', 'remove', workflowName],
        repoPath,
        { env, stdinText: 'y\n' }
      );

      if (!removeResult.ok) {
        throw new Error(
          removeResult.stderr.trim() ||
          removeResult.stdout.trim() ||
          removeResult.spawnError ||
          `Failed to remove the existing ${workflowName} workflow with exit code ${removeResult.exitCode}.`
        );
      }
    }

    const commandResult = await this.runCommand(
      'specify',
      ['workflow', 'add', '--dev', workflowPath],
      repoPath,
      { env }
    );

    if (!commandResult.ok) {
      throw new Error(
        commandResult.stderr.trim() ||
        commandResult.stdout.trim() ||
        commandResult.spawnError ||
        `Failed to install the local bug workflow with exit code ${commandResult.exitCode}.`
      );
    }
  }

  public async installSpecifyIfMissing(repoPath?: string): Promise<SpeckitResult<SpecifyInstallResult>> {
    const existing = await this.checkSpecifyExists();
    if (!existing.ok) {
      return existing;
    }    

    if (existing.data.exists) {
      return {
        ok: true,
        data: {
          installed: false,
          alreadyPresent: true,
          version: existing.data.version,
          extensions: []
        }
      };
    }

    const uvCheck = await this.runCommand('uv', ['--version']);
    if (!uvCheck.ok) {
      return {
        ok: false,
        error: {
          step: 'install',
          code: 'UV_NOT_FOUND',
          message: 'uv is not installed or not available in PATH.',
          command: uvCheck.command,
          commandArgs: uvCheck.args,
          details: uvCheck.spawnError || uvCheck.stderr || uvCheck.stdout,
          exitCode: uvCheck.exitCode,
          stdout: uvCheck.stdout,
          stderr: uvCheck.stderr
        }
      };
    }

    const installOutcome = await this.runCommand('uv', [
      'tool',
      'install',
      '--upgrade',
      'specify-cli',
      '--from',
      'git+https://github.com/github/spec-kit.git'
    ]);

    if (!installOutcome.ok) {
      return {
        ok: false,
        error: {
          step: 'install',
          code: installOutcome.timedOut ? 'COMMAND_TIMEOUT' : 'INSTALL_FAILED',
          message: installOutcome.timedOut
            ? 'Timed out while installing specify-cli via uv.'
            : 'Failed to install specify-cli via uv.',
          command: installOutcome.command,
          commandArgs: installOutcome.args,
          details: installOutcome.spawnError || installOutcome.stderr || installOutcome.stdout,
          exitCode: installOutcome.exitCode,
          stdout: installOutcome.stdout,
          stderr: installOutcome.stderr
        }
      };
    }

    const finalCheck = await this.checkSpecifyExists();
    if (!finalCheck.ok) {
      return finalCheck;
    }

    if (!finalCheck.data.exists) {
      return {
        ok: false,
        error: {
          step: 'install',
          code: 'SPECIFY_NOT_FOUND',
          message: 'specify command is still unavailable after installation.',
          details: 'Verify PATH for the service user session.'
        }
      };
    }

    return {
      ok: true,
      data: {
        installed: true,
        alreadyPresent: false,
        version: finalCheck.data.version,
        extensions: []
      }
    };
  }

  public async runSpeckitInit(repoPath: string, integration = 'copilot'): Promise<SpeckitResult<SpecifyInitResult>> {
    const normalizedRepoPath = path.resolve(String(repoPath || '').trim());
    const normalizedIntegration = String(integration || '').trim() || 'copilot';

    if (!normalizedRepoPath) {
      return {
        ok: false,
        error: {
          step: 'init',
          code: 'INVALID_REPO_PATH',
          message: 'repoPath is required.'
        }
      };
    }

    if (!fs.existsSync(normalizedRepoPath)) {
      return {
        ok: false,
        error: {
          step: 'init',
          code: 'INVALID_REPO_PATH',
          message: 'repoPath does not exist.',
          details: normalizedRepoPath
        }
      };
    }

    const stats = fs.statSync(normalizedRepoPath);
    if (!stats.isDirectory()) {
      return {
        ok: false,
        error: {
          step: 'init',
          code: 'INVALID_REPO_PATH',
          message: 'repoPath must point to a directory.',
          details: normalizedRepoPath
        }
      };
    }

    const outcome = await this.runCommand(
      'specify',
      ['init', '--here', '--integration', normalizedIntegration, '--script', 'ps', '--force','--integration-options',"--skills"],
      normalizedRepoPath
    );

    if (!outcome.ok) {
      return {
        ok: false,
        error: {
          step: 'init',
          code: outcome.timedOut ? 'COMMAND_TIMEOUT' : 'INIT_FAILED',
          message: outcome.timedOut ? 'Speckit initialization timed out.' : 'Speckit initialization failed.',
          command: outcome.command,
          commandArgs: outcome.args,
          details: outcome.spawnError || outcome.stderr || outcome.stdout,
          exitCode: outcome.exitCode,
          stdout: outcome.stdout,
          stderr: outcome.stderr
        }
      };
    }

    return {
      ok: true,
      data: {
        repoPath: normalizedRepoPath,
        integration: normalizedIntegration,
        initialized: true
      }
    };
  }

  public async ensureSpecifyAndInit(repoPath: string, integration = 'copilot'): Promise<SpeckitResult<EnsureSpecifyAndInitResult>> {
    const install = await this.installSpecifyIfMissing(repoPath);
    if (!install.ok) {
      return install;
    }

    const init = await this.runSpeckitInit(repoPath, integration);
    if (!init.ok) {
      return init;
    }

    const extensionInstall = await this.installConfiguredExtensions(repoPath);
    if (!extensionInstall.ok) {
      return extensionInstall;
    }

    await this.disableAutomaticExtensionHooks(repoPath);

    return {
      ok: true,
      data: {
        install: {
          ...install.data,
          extensions: extensionInstall.data
        },
        init: init.data
      }
    };
  }

  private async disableAutomaticExtensionHooks(repoPath: string): Promise<void> {
    const configPath = path.join(repoPath, '.specify', 'extensions.yml');
    let content: string;
    try {
      content = await fsPromises.readFile(configPath, 'utf8');
    } catch (error: any) {
      if (error?.code === 'ENOENT') return;
      throw error;
    }

    const lines = content.split(/\r?\n/);
    const indentationOf = (line: string): number => line.match(/^\s*/)?.[0].length ?? 0;
    const isIgnorableLine = (line: string): boolean => !line.trim() || line.trimStart().startsWith('#');
    const setBooleanValue = (line: string, key: string): string | null => {
      const match = line.match(new RegExp(`^(\\s*${key}:\\s*)([^#]*?)(\\s+#.*)?$`, 'i'));
      return match ? `${match[1]}false${match[3] ?? ''}` : null;
    };

    let settingsIndex = lines.findIndex((line) => /^settings:\s*(?:#.*)?$/.test(line));
    if (settingsIndex < 0) {
      lines.splice(0, 0, 'settings:', '  auto_execute_hooks: false');
      settingsIndex = 0;
    } else {
      const settingsIndent = indentationOf(lines[settingsIndex]);
      let settingsEnd = lines.length;
      for (let index = settingsIndex + 1; index < lines.length; index += 1) {
        if (isIgnorableLine(lines[index])) continue;
        if (indentationOf(lines[index]) <= settingsIndent) {
          settingsEnd = index;
          break;
        }
      }

      const autoExecuteIndexes: number[] = [];
      for (let index = settingsIndex + 1; index < settingsEnd; index += 1) {
        if (indentationOf(lines[index]) !== settingsIndent + 2) continue;
        const updatedLine = setBooleanValue(lines[index], 'auto_execute_hooks');
        if (updatedLine !== null) {
          autoExecuteIndexes.push(index);
          lines[index] = updatedLine;
        }
      }
      if (autoExecuteIndexes.length === 0) {
        lines.splice(settingsEnd, 0, `${' '.repeat(settingsIndent + 2)}auto_execute_hooks: false`);
      }
    }

    const hooksIndex = lines.findIndex((line) => /^hooks:\s*(?:#.*)?$/.test(line));
    if (hooksIndex >= 0) {
      const hooksIndent = indentationOf(lines[hooksIndex]);
      let hooksEnd = lines.length;
      for (let index = hooksIndex + 1; index < lines.length; index += 1) {
        if (isIgnorableLine(lines[index])) continue;
        if (indentationOf(lines[index]) <= hooksIndent) {
          hooksEnd = index;
          break;
        }
      }

      for (let sectionIndex = hooksIndex + 1; sectionIndex < hooksEnd;) {
        const sectionIndent = indentationOf(lines[sectionIndex]);
        const sectionMatch = lines[sectionIndex].trim().match(/^([A-Za-z0-9_-]+):\s*(?:#.*)?$/);
        if (!sectionMatch || sectionIndent <= hooksIndent) {
          sectionIndex += 1;
          continue;
        }

        let sectionEnd = hooksEnd;
        for (let index = sectionIndex + 1; index < hooksEnd; index += 1) {
          if (isIgnorableLine(lines[index])) continue;
          const indentation = indentationOf(lines[index]);
          if (indentation < sectionIndent
            || (indentation === sectionIndent && !lines[index].trimStart().startsWith('-'))) {
            sectionEnd = index;
            break;
          }
        }

        const firstItem = lines.slice(sectionIndex + 1, sectionEnd)
          .map((line, offset) => ({ line, index: sectionIndex + 1 + offset, match: line.match(/^(\s*)-\s+/) }))
          .find((entry) => entry.match !== null);
        if (!firstItem?.match) {
          sectionIndex = sectionEnd;
          continue;
        }

        const itemIndent = firstItem.match[1].length;
        for (let itemIndex = firstItem.index; itemIndex < sectionEnd;) {
          const itemMatch = lines[itemIndex].match(/^(\s*)-\s+/);
          if (!itemMatch || itemMatch[1].length !== itemIndent) {
            itemIndex += 1;
            continue;
          }

          let itemEnd = sectionEnd;
          for (let index = itemIndex + 1; index < sectionEnd; index += 1) {
            if (isIgnorableLine(lines[index])) continue;
            const indentation = indentationOf(lines[index]);
            const isSiblingItem = lines[index].match(/^(\s*)-\s+/)?.[1].length === itemIndent;
            if (indentation < itemIndent || (indentation === itemIndent && !isSiblingItem) || isSiblingItem) {
              itemEnd = index;
              break;
            }
          }

          const enabledIndexes: number[] = [];
          for (let index = itemIndex + 1; index < itemEnd; index += 1) {
            if (indentationOf(lines[index]) !== itemIndent + 2) continue;
            const updatedLine = setBooleanValue(lines[index], 'enabled');
            if (updatedLine !== null) {
              enabledIndexes.push(index);
              lines[index] = updatedLine;
            }
          }

          if (enabledIndexes.length === 0) {
            lines.splice(itemIndex + 1, 0, `${' '.repeat(itemIndent + 2)}enabled: false`);
            itemEnd += 1;
            sectionEnd += 1;
            hooksEnd += 1;
          }
          itemIndex = itemEnd;
        }

        sectionIndex = sectionEnd;
      }
    }

    const lineEnding = content.includes('\r\n') ? '\r\n' : '\n';
    const updatedContent = lines.join(lineEnding);
    if (updatedContent !== content) await fsPromises.writeFile(configPath, updatedContent, 'utf8');
  }

  public async installConfiguredExtensions(repoPath?: string): Promise<SpeckitResult<SpecifyExtensionInstallResult[]>> {
    const cwd = this.resolveInstallCwd(repoPath);
    const results: SpecifyExtensionInstallResult[] = [];

    for (const extension of this.extensionSpecs) {
      const listOutcome = await this.runCommand('specify', ['extension', 'list'], cwd);
      if (!listOutcome.ok) {
        return {
          ok: false,
          error: {
            step: 'install',
            code: listOutcome.timedOut ? 'COMMAND_TIMEOUT' : 'EXTENSION_INSTALL_FAILED',
            message: listOutcome.timedOut
              ? 'Timed out while checking installed Specify extensions.'
              : 'Failed to check installed Specify extensions.',
            command: listOutcome.command,
            commandArgs: listOutcome.args,
            details: listOutcome.spawnError || listOutcome.stderr || listOutcome.stdout,
            exitCode: listOutcome.exitCode,
            stdout: listOutcome.stdout,
            stderr: listOutcome.stderr
          }
        };
      }

      const escapedExtensionName = extension.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const extensionInstalled = new RegExp(`(^|[\\s|])${escapedExtensionName}(?=$|[\\s|])`, 'i')
        .test(`${listOutcome.stdout}\n${listOutcome.stderr}`);

      if (extensionInstalled) {
        const removeOutcome = await this.runCommand(
          'specify',
          ['extension', 'remove', extension.name],
          cwd,
          { stdinText: 'y\n' }
        );
        if (!removeOutcome.ok) {
          return {
            ok: false,
            error: {
              step: 'install',
              code: removeOutcome.timedOut ? 'COMMAND_TIMEOUT' : 'EXTENSION_INSTALL_FAILED',
              message: removeOutcome.timedOut
                ? `Timed out while removing Specify extension ${extension.name}.`
                : `Failed to remove Specify extension ${extension.name}.`,
              command: removeOutcome.command,
              commandArgs: removeOutcome.args,
              details: removeOutcome.spawnError || removeOutcome.stderr || removeOutcome.stdout,
              exitCode: removeOutcome.exitCode,
              stdout: removeOutcome.stdout,
              stderr: removeOutcome.stderr
            }
          };
        }
      }

      if (extension.name.toLowerCase() === 'markitdown') {
        const markitdownResult = await this.ensureMarkitdownCli();
        if (!markitdownResult.ok) {
          return markitdownResult;
        }
      }

      const commandArgs = extension.source
        ? ['extension', 'add', extension.name, '--from', extension.source, '--force']
        : ['extension', 'add', extension.name];

      const outcome = await this.runCommand(
        'specify',
        commandArgs,
        cwd,
        extension.source ? { stdinText: 'y\n' } : undefined
      );
      if (!outcome.ok) {
        return {
          ok: false,
          error: {
            step: 'install',
            code: outcome.timedOut ? 'COMMAND_TIMEOUT' : 'EXTENSION_INSTALL_FAILED',
            message: outcome.timedOut
              ? `Timed out while installing Specify extension ${extension.name}.`
              : `Failed to install Specify extension ${extension.name}.`,
            command: outcome.command,
            commandArgs: outcome.args,
            details: outcome.spawnError || outcome.stderr || outcome.stdout,
            exitCode: outcome.exitCode,
            stdout: outcome.stdout,
            stderr: outcome.stderr
          }
        };
      }

      const output = `${outcome.stdout}\n${outcome.stderr}`;
      const alreadyPresent = /already\s+installed|already\s+exists|is\s+already/i.test(output);

      results.push({
        name: extension.name,
        source: extension.source,
        installed: !alreadyPresent,
        alreadyPresent
      });
    }

    return {
      ok: true,
      data: results
    };
  }

  private async ensureMarkitdownCli(): Promise<SpeckitResult<true>> {
    const existing = await this.runCommand('markitdown', ['--version']);
    if (existing.ok) {
      return { ok: true, data: true };
    }

    const uvCheck = await this.runCommand('uv', ['--version']);
    if (!uvCheck.ok) {
      return {
        ok: false,
        error: {
          step: 'install',
          code: 'UV_NOT_FOUND',
          message: 'uv is required to install the MarkItDown CLI.',
          command: uvCheck.command,
          commandArgs: uvCheck.args,
          details: uvCheck.spawnError || uvCheck.stderr || uvCheck.stdout,
          exitCode: uvCheck.exitCode,
          stdout: uvCheck.stdout,
          stderr: uvCheck.stderr
        }
      };
    }

    const installOutcome = await this.runCommand('uv', [
      'tool',
      'install',
      '--upgrade',
      'markitdown[all]'
    ]);

    if (!installOutcome.ok) {
      return {
        ok: false,
        error: {
          step: 'install',
          code: installOutcome.timedOut ? 'COMMAND_TIMEOUT' : 'EXTENSION_INSTALL_FAILED',
          message: installOutcome.timedOut
            ? 'Timed out while installing the MarkItDown CLI via uv.'
            : 'Failed to install the MarkItDown CLI via uv.',
          command: installOutcome.command,
          commandArgs: installOutcome.args,
          details: installOutcome.spawnError || installOutcome.stderr || installOutcome.stdout,
          exitCode: installOutcome.exitCode,
          stdout: installOutcome.stdout,
          stderr: installOutcome.stderr
        }
      };
    }

    const binDirectory = await this.runCommand('uv', ['tool', 'dir', '--bin']);
    if (binDirectory.ok) {
      const resolvedBinDirectory = (binDirectory.stdout || binDirectory.stderr).trim().split(/\r?\n/)[0];
      if (resolvedBinDirectory) {
        const pathEntries = (process.env.PATH || '').split(path.delimiter).filter(Boolean);
        if (!pathEntries.some((entry) => path.resolve(entry) === path.resolve(resolvedBinDirectory))) {
          process.env.PATH = [resolvedBinDirectory, ...pathEntries].join(path.delimiter);
        }
      }
    }

    const finalCheck = await this.runCommand('markitdown', ['--version']);
    if (!finalCheck.ok) {
      return {
        ok: false,
        error: {
          step: 'install',
          code: 'EXTENSION_INSTALL_FAILED',
          message: 'MarkItDown was installed but its CLI is not available in PATH.',
          details: finalCheck.spawnError || finalCheck.stderr || finalCheck.stdout,
          command: finalCheck.command,
          commandArgs: finalCheck.args,
          exitCode: finalCheck.exitCode,
          stdout: finalCheck.stdout,
          stderr: finalCheck.stderr
        }
      };
    }

    return { ok: true, data: true };
  }

  private resolveInstallCwd(repoPath?: string): string {
    const candidate = String(repoPath || '').trim();
    if (!candidate) {
      return path.resolve(os.homedir(), '.spadd');
    }

    const normalized = path.resolve(candidate);
    if (!fs.existsSync(normalized)) {
      return path.resolve(os.homedir(), '.spadd');
    }

    const stats = fs.statSync(normalized);
    return stats.isDirectory() ? normalized : path.resolve(os.homedir(), '.spadd');
  }

  private resolveExtensionSpecs(overrides?: string[]): ParsedExtensionSpec[] {
    const rawSpecs = Array.isArray(overrides) && overrides.length > 0
      ? overrides
      : DEFAULT_SPECIFY_EXTENSIONS;

    const parsedSpecs = rawSpecs
      .map((spec) => this.parseExtensionSpec(spec))
      .filter((spec): spec is ParsedExtensionSpec => spec !== null);

    const deduped = new Map<string, ParsedExtensionSpec>();
    for (const spec of parsedSpecs) {
      deduped.set(spec.name.toLowerCase(), spec);
    }

    return [...deduped.values()];
  }

  private parseExtensionSpec(spec: string): ParsedExtensionSpec | null {
    const normalized = String(spec || '').trim();
    if (!normalized) {
      return null;
    }

    const withoutCommentPrefix = normalized.replace(/^#\s*/, '');

    const markdownMatch = withoutCommentPrefix.match(/^\[([^\]]+)\]\s*\((https?:\/\/[^)]+)\)$/i);
    if (markdownMatch) {
      return {
        name: markdownMatch[1].trim(),
        source: markdownMatch[2].trim()
      };
    }

    const namedSourceMatch = withoutCommentPrefix.match(/^([^()]+?)\s*\((https?:\/\/[^)]+)\)$/i);
    if (namedSourceMatch) {
      return {
        name: namedSourceMatch[1].trim(),
        source: namedSourceMatch[2].trim()
      };
    }

    return {
      name: withoutCommentPrefix
    };
  }

  private async runCommand(
    command: string,
    args: string[],
    cwd = path.resolve(os.homedir(), '.spadd'),
    options?: RunCommandOptions
  ): Promise<CommandOutcome> {
    const userToolBin = path.join(os.homedir(), '.spadd', 'tools', 'uv', 'bin');
    const toolPaths = process.platform === 'win32'
      ? [path.join(os.homedir(), '.spadd', 'tools', 'git', 'cmd'), path.join(os.homedir(), '.spadd', 'tools', 'uv'), userToolBin]
      : [];
    const pathKey = Object.keys(process.env).find((key) => key.toLowerCase() === 'path') || 'PATH';
    const commandEnv = { ...(options?.env || {}), UV_TOOL_BIN_DIR: userToolBin, [pathKey]: [...toolPaths, process.env[pathKey] || ''].join(path.delimiter) };
    return this.commandHelperService.runCommand(command, args, cwd, { ...options, env: commandEnv });
  }
}
