import { Request, Response } from 'express';
import os from 'os';
import path from 'path';
import fs from 'fs';
import { promises as fsPromises } from 'fs';
import { AgentHarnessWrapper } from '../sdkClients/agentHarnessWrapper';
import type { CopilotByokProfile } from '../sdkClients/IAgentHarnessService';
import { SpeckitHelperService } from '../sddClients/speckitHelperService';
import { CommandHelperService } from '../services/command-helper.service';
import { GitHelperService } from '../services/git-helper.service';
import { respondWithAgentError } from '../utils/agent-error.util';

type AzureCliCheckResult = {
  installed: boolean;
  alreadyPresent: boolean;
  version?: string;
  error?: string;
};

type AzureDevOpsCliAuthResult = {
  attempted: boolean;
  authenticated: boolean;
  error?: string;
};

type OnboardingConfig = {
  provider?: string;
  repositoryUrl?: string;
  repositoryPat?: string;
  clonePath?: string;
  framework?: string;
  codingAgent?: string;
  speckitIntegration?: string;
  agenticFrameworkPat?: string;
  ctrmPlatform?: string;
  ctrmVersion?: string;
  externalSkills?: string[];
  graphifyIncludedFolders?: string[];
  copilotByokEnabled?: boolean;
  copilotByokProfiles?: CopilotByokProfile[];
  activeCopilotByokProfileId?: string;
  indexedAt?: string;
  lastUpdated?: string;
};

const SPECKIT_CONSTITUTION_PROMPT = [
  'Create a Spec Kit constitution for this software project.',
  '',
  'Analyze the repository structure, README, existing engineering standards, security configuration, deployment scripts, and build workflows before writing it.',
  '',
  'The constitution must define practical, enforceable principles for:',
  '1. Secure handling of credentials, tokens, licenses, and private keys.',
  '2. Separation of source code, generated artifacts, runtime data, and release packages.',
  '3. Reproducible builds and dependency management.',
  '4. Native Windows release packaging and executable distribution.',
  '5. API design, validation, error handling, and observability.',
  '6. Testing, type safety, and regression prevention.',
  '7. Git, repository, and workspace safety.',
  '8. Backward compatibility and minimal, focused changes.',
  '9. Documentation requirements for operational workflows.',
  '10. Code review and security review expectations.',
  '',
  'For each principle, include a clear title, the rule, why it matters, and specific verification or acceptance criteria.',
  '',
  'Use concise, team-oriented language. Avoid vague slogans. Write the result to .specify/memory/constitution.md.'
].join('\n');

export class InitController {
  private static async getAzureDevOpsConfigPath(): Promise<string> {
    const onboardingConfig = await InitController.readJsonFile<OnboardingConfig>(InitController.getOnboardingConfigPath());
    const clonePath = String(onboardingConfig?.clonePath ?? '').trim();

    return path.join(clonePath, '.speckit', 'ado-config.json');
  }

  private static getOnboardingConfigPath(): string {
    return path.join(os.homedir(), '.spadd', '.configs', 'onboarding-config.json');
  }

  private static async getConstitutionPath(): Promise<string> {
    const onboardingConfig = await InitController.readJsonFile<OnboardingConfig>(InitController.getOnboardingConfigPath());
    const clonePath = String(onboardingConfig?.clonePath ?? '').trim();

    if (!clonePath) {
      const error = new Error('Onboarding config is missing clonePath.') as Error & { code?: string };
      error.code = 'ENOENT';
      throw error;
    }

    return path.join(clonePath, '.specify', 'memory', 'constitution.md');
  }

  private static getSpecsDirectory(): string {
    return path.resolve(os.homedir(), '.spadd', 'specs');
  }

  private static getDefaultsDirectory(): string {
    const normalizedDirectory = path.normalize(__dirname).toLowerCase();
    const distControllerSuffix = path.normalize(path.join('dist', 'controllers')).toLowerCase();
    const engineDirectory = normalizedDirectory.endsWith(distControllerSuffix)
      ? path.resolve(__dirname, '..', '..')
      : path.resolve(__dirname, '..');
    return path.join(engineDirectory, 'defaults');
  }

  private static getOverlaysDirectory(): string {
    const executableOverlaysDirectory = path.join(path.dirname(process.execPath), 'overlays');
    if (fs.existsSync(path.join(executableOverlaysDirectory, 'git-config.yml'))) {
      return executableOverlaysDirectory;
    }

    const normalizedDirectory = path.normalize(__dirname).toLowerCase();
    const distControllerSuffix = path.normalize(path.join('dist', 'controllers')).toLowerCase();
    const engineDirectory = normalizedDirectory.endsWith(distControllerSuffix)
      ? path.resolve(__dirname, '..', '..')
      : path.resolve(__dirname, '..');
    return path.join(engineDirectory, 'overlays');
  }

  private static sanitizePathSegment(value: string): string {
    return value.replace(/[^a-z0-9]/gi, '').toLowerCase();
  }

  private static async copyDirectoryRecursive(sourceDir: string, destinationDir: string): Promise<void> {
    await fsPromises.mkdir(destinationDir, { recursive: true });
    const entries = await fsPromises.readdir(sourceDir, { withFileTypes: true });

    for (const entry of entries) {
      const sourcePath = path.join(sourceDir, entry.name);
      const destinationPath = path.join(destinationDir, entry.name);

      if (entry.isDirectory()) {
        // Preserve destination content by recursing into existing folders.
        await InitController.copyDirectoryRecursive(sourcePath, destinationPath);
        continue;
      }

      if (entry.isFile()) {
        // Allow overrides for files that also exist in source, without deleting anything else.
        await fsPromises.copyFile(sourcePath, destinationPath);
      }
    }
  }

  private static async copyDirectoryChildrenIntoTarget(sourceDir: string, targetDir: string): Promise<void> {
    await fsPromises.mkdir(targetDir, { recursive: true });
    const entries = await fsPromises.readdir(sourceDir, { withFileTypes: true });

    for (const entry of entries) {
      const sourcePath = path.join(sourceDir, entry.name);
      const destinationPath = path.join(targetDir, entry.name);

      if (entry.isDirectory()) {
        await InitController.copyDirectoryRecursive(sourcePath, destinationPath);
        continue;
      }

      if (entry.isFile()) {
        await fsPromises.copyFile(sourcePath, destinationPath);
      }
    }
  }

  private static async copyTechnologyDefaultsIfPresent(
    ctrmPlatform: string,
    ctrmVersion: string,
    clonePath: string
  ): Promise<{ copied: boolean; sourceFolder?: string; destinationFolder?: string }> {
    const defaultsRoot = InitController.getDefaultsDirectory();
    const exactFolderName = `${ctrmPlatform}${ctrmVersion}`;
    const normalizedTarget = InitController.sanitizePathSegment(exactFolderName);
    const normalizedPlatform = InitController.sanitizePathSegment(ctrmPlatform);

    let defaultsEntries: fs.Dirent[] = [];
    try {
      defaultsEntries = await fsPromises.readdir(defaultsRoot, { withFileTypes: true });
    } catch (error: any) {
      if (error?.code === 'ENOENT') {
        return { copied: false };
      }

      throw error;
    }

    const directoryEntries = defaultsEntries.filter((entry) => entry.isDirectory());

    // Priority 1: exact match using concatenated platform + version.
    let matchingFolder = directoryEntries.find((entry) => {
      const exactMatch = entry.name === exactFolderName;
      const normalizedMatch = InitController.sanitizePathSegment(entry.name) === normalizedTarget;
      return exactMatch || normalizedMatch;
    });

    // Priority 2: platform-only partial match when exact platform+version folder is missing.
    if (!matchingFolder && normalizedPlatform) {
      const platformCandidates = directoryEntries
        .map((entry) => ({
          entry,
          normalizedName: InitController.sanitizePathSegment(entry.name)
        }))
        .filter((item) => item.normalizedName.includes(normalizedPlatform))
        .sort((a, b) => {
          const aStarts = a.normalizedName.startsWith(normalizedPlatform);
          const bStarts = b.normalizedName.startsWith(normalizedPlatform);

          if (aStarts !== bStarts) {
            return aStarts ? -1 : 1;
          }

          return a.normalizedName.length - b.normalizedName.length;
        });

      matchingFolder = platformCandidates[0]?.entry;
    }

    if (!matchingFolder) {
      return { copied: false };
    }

    if (!clonePath) {
      throw new Error('clonePath is not configured. Complete repository onboarding before applying platform defaults.');
    }

    const sourceFolder = path.join(defaultsRoot, matchingFolder.name);
    const destinationFolder = clonePath;
    await InitController.copyDirectoryChildrenIntoTarget(sourceFolder, destinationFolder);

    return {
      copied: true,
      sourceFolder,
      destinationFolder
    };
  }

  private static async copySpaddGitConfigs(clonePath: string): Promise<void> {
    if (!clonePath) {
      throw new Error('clonePath is not configured. Complete repository onboarding before applying Git configuration.');
    }

    const sourcePath = path.join(InitController.getOverlaysDirectory(), 'git-config.yml');
    const destinationPath = path.join(clonePath, '.specify', 'extensions', 'git', 'git-config.yml');
    await fsPromises.mkdir(path.dirname(destinationPath), { recursive: true });
    await fsPromises.copyFile(sourcePath, destinationPath);
  }

  private static readonly commandHelperService = new CommandHelperService();
  private static readonly gitHelperService = new GitHelperService();

  private static getAzureCliCandidates(): string[] {
    if (process.platform !== 'win32') return ['az'];
    return [
      path.join(process.env.LOCALAPPDATA ?? '', 'Programs', 'Azure CLI', 'wbin', 'az.cmd'),
      path.join(process.env.LOCALAPPDATA ?? '', 'Programs', 'Azure CLI', 'bin', 'az.cmd'),
      path.join(os.homedir(), '.spadd', 'tools', 'azure-cli', 'wbin', 'az.cmd'),
      path.join(os.homedir(), '.spadd', 'tools', 'azure-cli', 'bin', 'az.cmd'),
      'az'
    ];
  }

  private static getAzureCliCommand(): string {
    const command = InitController.getAzureCliCandidates().find((candidate) => candidate === 'az' || fs.existsSync(candidate)) || 'az';
    if (command !== 'az') {
      const directory = path.dirname(command);
      const pathKey = Object.keys(process.env).find((key) => key.toLowerCase() === 'path') || 'PATH';
      const entries = (process.env[pathKey] || '').split(path.delimiter).filter(Boolean);
      if (!entries.some((entry) => entry.toLowerCase() === directory.toLowerCase())) {
        process.env[pathKey] = [directory, ...entries].join(path.delimiter);
      }
    }
    return command;
  }

  private static async checkAzureCliVersion(): Promise<string | undefined> {
    const outcome = await InitController.commandHelperService.runCommand(InitController.getAzureCliCommand(), ['--version']);
    if (!outcome.ok) return undefined;
    return (outcome.stdout || outcome.stderr).trim().split(/\r?\n/)[0];
  }

  private static async installAzureCli(): Promise<{ ok: boolean; details?: string }> {
    if (process.platform === 'win32') {
      const winget = await InitController.commandHelperService.runCommand('winget', ['--version']);
      if (winget.ok) {
        const install = await InitController.commandHelperService.runCommand('winget', [
          'install', '--id', 'Microsoft.AzureCLI', '-e', '--scope', 'user', '--silent',
          '--accept-package-agreements', '--accept-source-agreements'
        ], undefined, { timeoutMs: 600000 });
        if (install.ok) return { ok: true };
      }

      return { ok: false, details: 'Azure CLI is unavailable. WinGet user-scope installation failed; no elevated MSI installation was attempted.' };
    }

    if (process.platform === 'darwin') {
      const brew = await InitController.commandHelperService.runCommand('brew', ['--version']);
      if (!brew.ok) return { ok: false, details: 'Homebrew is required to install Azure CLI on macOS.' };
      const install = await InitController.commandHelperService.runCommand('brew', ['install', 'azure-cli'], undefined, { timeoutMs: 600000 });
      return { ok: install.ok, details: install.ok ? undefined : (install.stderr.trim() || install.stdout.trim() || install.spawnError) };
    }

    const install = await InitController.commandHelperService.runCommand(
      'bash',
      ['-c', 'curl -sL https://aka.ms/InstallAzureCLIDeb | bash'],
      undefined,
      { timeoutMs: 600000 }
    );
    return { ok: install.ok, details: install.ok ? undefined : (install.stderr.trim() || install.stdout.trim() || install.spawnError) };
  }

  private static isWingetSourceError(outcome: { ok: boolean; stdout: string; stderr: string }): boolean {
    const text = `${outcome.stdout}\n${outcome.stderr}`;
    return !outcome.ok && /0x8a15000f|failed when opening source|source reset/i.test(text);
  }

  private static async runWingetCommand(args: string[], timeoutMs: number): Promise<import('../services/command-helper.service').CommandOutcome> {
    const outcome = await InitController.commandHelperService.runCommand('winget', args, undefined, { timeoutMs });
    if (!InitController.isWingetSourceError(outcome)) {
      return outcome;
    }

    // winget's local source index can become corrupted; reset it once and retry.
    await InitController.commandHelperService.runCommand('winget', ['source', 'reset', '--force'], undefined, { timeoutMs: 60000 });
    return InitController.commandHelperService.runCommand('winget', args, undefined, { timeoutMs });
  }

  private static async ensureGithubCopilotCliInstalled(): Promise<void> {
    if (process.platform === 'win32') {
      try {
        await InitController.installGithubCopilotCliWithWinget();
      } catch (wingetError: any) {
        try {
          await InitController.installGithubCopilotCliWithNpm();
        } catch (npmError: any) {
          const wingetDetails = wingetError?.message || String(wingetError);
          const npmDetails = npmError?.message || String(npmError);
          throw new Error(`WinGet user-scope installation failed: ${wingetDetails}\nUser-local npm fallback failed: ${npmDetails}`);
        }
      }
    } else {
      await InitController.installGithubCopilotCliWithNpm();
    }

    const npmGlobalPrefixDir = InitController.getNpmGlobalPrefixDir();
    const finalStandaloneCliPath = process.platform === 'win32'
      ? [
          path.join(process.env.LOCALAPPDATA ?? '', 'Microsoft', 'WinGet', 'Links', 'copilot.exe'),
          ...InitController.getWinGetCopilotExecutableCandidates(),
          path.join(process.env.APPDATA ?? '', 'npm', 'copilot.cmd'),
          path.join(npmGlobalPrefixDir, 'copilot.cmd')
        ].find((candidate) => fs.existsSync(candidate))
      : [
          (await InitController.commandHelperService.runCommand('which', ['copilot'])).stdout.trim(),
          path.join(npmGlobalPrefixDir, 'bin', 'copilot')
        ].find((candidate) => candidate && fs.existsSync(candidate));

    if (!finalStandaloneCliPath) {
      throw new Error('GitHub Copilot CLI was confirmed by the package manager, but its executable could not be located.');
    }

    const executableDirectory = path.dirname(finalStandaloneCliPath);
    const pathKey = Object.keys(process.env).find((key) => key.toLowerCase() === 'path') || 'PATH';
    const currentPath = process.env[pathKey] || '';
    const pathEntries = currentPath.split(path.delimiter).filter(Boolean);
    if (!pathEntries.some((entry) => entry.toLowerCase() === executableDirectory.toLowerCase())) {
      process.env[pathKey] = [executableDirectory, ...pathEntries].join(path.delimiter);
    }

    const finalCheck = await InitController.commandHelperService.runCommand(finalStandaloneCliPath, ['--version']);
    if (!finalCheck.ok) {
      throw new Error(
        finalCheck.stderr.trim() ||
        finalCheck.stdout.trim() ||
        finalCheck.spawnError ||
        'GitHub Copilot CLI was found but could not be executed.'
      );
    }
  }

  private static async installGithubCopilotCliWithWinget(): Promise<void> {
    const existingUserInstall = await InitController.runWingetCommand([
      'list',
      '--id',
      'GitHub.Copilot',
      '-e',
      '--source',
      'winget',
      '--scope',
      'user'
    ], 60000);
    const existingVersionText = `${existingUserInstall.stdout}\n${existingUserInstall.stderr}`;
    if (existingUserInstall.ok && /GitHub\.Copilot[\s|]+[^\r\n]*v?\d+\.\d+\.\d+/i.test(existingVersionText)) {
      return;
    }

    const install = await InitController.runWingetCommand([
      'install',
      '--id',
      'GitHub.Copilot',
      '-e',
      '--source',
      'winget',
      '--scope',
      'user',
      '--accept-package-agreements',
      '--accept-source-agreements'
    ], 600000);

    if (!install.ok) {
      throw new Error(
        install.stderr.trim() ||
        install.stdout.trim() ||
        install.spawnError ||
        'Failed to install the GitHub Copilot CLI with winget.'
      );
    }

    const installedVersion = await InitController.runWingetCommand([
      'list',
      '--id',
      'GitHub.Copilot',
      '-e',
      '--source',
      'winget',
      '--scope',
      'user'
    ], 60000);
    const versionText = `${installedVersion.stdout}\n${installedVersion.stderr}`;
    if (!installedVersion.ok || !/GitHub\.Copilot[\s|]+[^\r\n]*v?\d+\.\d+\.\d+/i.test(versionText)) {
      throw new Error('GitHub Copilot CLI installation could not be confirmed by winget.');
    }
  }

  private static getNpmGlobalPrefixDir(): string {
    return path.join(os.homedir(), '.spadd', 'npm-global');
  }

  private static isTransientNpmRegistryError(outcome: { ok: boolean; stdout: string; stderr: string }): boolean {
    const text = `${outcome.stdout}\n${outcome.stderr}`;
    return !outcome.ok && /\b(503|502|504|ECONNRESET|ETIMEDOUT)\b/i.test(text);
  }

  private static async installGithubCopilotCliWithNpm(): Promise<void> {
    // Pin npm's global prefix explicitly: leaving it to ambient resolution can land on an
    // unexpected/unsafe location (e.g. C:\Windows\System32) in elevated or restricted shells.
    const npmGlobalPrefixDir = InitController.getNpmGlobalPrefixDir();
    fs.mkdirSync(npmGlobalPrefixDir, { recursive: true });
    const npmGlobalEnv: NodeJS.ProcessEnv = { NPM_CONFIG_PREFIX: npmGlobalPrefixDir };

    const npmInstalled = await InitController.commandHelperService.runCommand('npm', [
      'list',
      '--global',
      '--depth=0',
      '@github/copilot',
      '--json'
    ], undefined, { timeoutMs: 60000, env: npmGlobalEnv });
    if (npmInstalled.ok) {
      await InitController.commandHelperService.runCommand('npm', [
        'uninstall',
        '--global',
        '@github/copilot'
      ], undefined, { timeoutMs: 600000, env: npmGlobalEnv });
    }

    let install = await InitController.commandHelperService.runCommand(
      'npm',
      [
        'install',
        '--global',
        '@github/copilot',
        '--fetch-retries=5',
        '--fetch-retry-mintimeout=2000',
        '--fetch-retry-maxtimeout=30000'
      ],
      undefined,
      { timeoutMs: 600000, env: npmGlobalEnv }
    );

    if (!install.ok && InitController.isTransientNpmRegistryError(install)) {
      // npm's own fetch-retries can still all land on registry outages; one more attempt after a pause.
      await new Promise((resolve) => setTimeout(resolve, 5000));
      install = await InitController.commandHelperService.runCommand(
        'npm',
        [
          'install',
          '--global',
          '@github/copilot',
          '--fetch-retries=5',
          '--fetch-retry-mintimeout=2000',
          '--fetch-retry-maxtimeout=30000'
        ],
        undefined,
        { timeoutMs: 600000, env: npmGlobalEnv }
      );
    }

    if (!install.ok) {
      throw new Error(
        install.stderr.trim() ||
        install.stdout.trim() ||
        install.spawnError ||
        'Failed to install the GitHub Copilot CLI.'
      );
    }
  }

  private static getWinGetCopilotExecutableCandidates(): string[] {
    const packagesDirectory = path.join(
      process.env.LOCALAPPDATA ?? '',
      'Microsoft',
      'WinGet',
      'Packages'
    );

    try {
      return fs.readdirSync(packagesDirectory, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && /^GitHub\.Copilot_/i.test(entry.name))
        .map((entry) => path.join(packagesDirectory, entry.name, 'copilot.exe'));
    } catch {
      return [];
    }
  }

  private static async ensureAzureCliInstalled(): Promise<AzureCliCheckResult> {
    const existingVersion = await InitController.checkAzureCliVersion();
    if (existingVersion) {
      return { installed: false, alreadyPresent: true, version: existingVersion };
    }

    const installResult = await InitController.installAzureCli();
    if (!installResult.ok) {
      return { installed: false, alreadyPresent: false, error: installResult.details || 'Failed to install Azure CLI.' };
    }

    const version = await InitController.checkAzureCliVersion();
    if (!version) {
      return { installed: false, alreadyPresent: false, error: 'Azure CLI install completed but az is still unavailable in PATH.' };
    }

    return { installed: true, alreadyPresent: false, version };
  }

  private static async ensureAzureDevOpsCliAuthenticated(
    organization: string,
    project: string,
    pat: string
  ): Promise<AzureDevOpsCliAuthResult> {
    if (!pat) {
      return { attempted: false, authenticated: false, error: 'No Azure DevOps PAT is configured on this repository connection.' };
    }

    const organizationUrl = `https://dev.azure.com/${organization}`;

    const login = await InitController.commandHelperService.runCommand(
      InitController.getAzureCliCommand(),
      ['devops', 'login', '--organization', organizationUrl],
      undefined,
      { stdinText: pat, timeoutMs: 60000 }
    );

    if (!login.ok) {
      return {
        attempted: true,
        authenticated: false,
        error: login.stderr.trim() || login.stdout.trim() || login.spawnError || 'az devops login failed.'
      };
    }

    const configure = await InitController.commandHelperService.runCommand(
      InitController.getAzureCliCommand(),
      ['devops', 'configure', '--defaults', `organization=${organizationUrl}`, `project=${project}`],
      undefined,
      { timeoutMs: 60000 }
    );

    if (!configure.ok) {
      return {
        attempted: true,
        authenticated: false,
        error: configure.stderr.trim() || configure.stdout.trim() || configure.spawnError || 'az devops configure --defaults failed.'
      };
    }

    return { attempted: true, authenticated: true };
  }

  private static async readJsonFile<T>(filePath: string): Promise<T | null> {
    try {
      const raw = await fsPromises.readFile(filePath, 'utf8');
      return JSON.parse(raw) as T;
    } catch (error: any) {
      if (error?.code === 'ENOENT') {
        return null;
      }

      throw error;
    }
  }

  private static async writeJsonFile(filePath: string, value: unknown): Promise<void> {
    await fsPromises.mkdir(path.dirname(filePath), { recursive: true });
    await fsPromises.writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
  }

  private static async getOnboardingStatus(): Promise<{
    azureDevOps: {
      done: boolean;
      organization: string;
      project: string;
      areaPath: string;
    };
    cloneRepo: {
      done: boolean;
      provider: string;
      repositoryUrl: string;
      clonePath: string;
    };
    agenticOrchestratorSdk: {
      done: boolean;
      codingAgent: string;
      agenticFrameworkPatConfigured: boolean;
      copilotByokEnabled: boolean;
      activeCopilotByokProfileId: string;
      copilotByokProfiles: Array<Omit<CopilotByokProfile, 'apiKey'> & { apiKeyConfigured: boolean }>;
    };
    technologyPlatform: {
      done: boolean;
      ctrmPlatform: string;
      ctrmVersion: string;
    };
    indexCodebase: {
      done: boolean;
      indexedFiles: number;
      graphifyIncludedFolders: string[];
      includeFolders: string[];
    };
    externalSkills: string[];
    completedSteps: number;
    totalSteps: number;
  }> {
    const onboardingConfig = (await InitController.readJsonFile<OnboardingConfig>(InitController.getOnboardingConfigPath())) || {};
    const azureDevOpsConfig = await InitController.readJsonFile<{ Organization?: string; Project?: string; AreaPath?: string }>(
      await InitController.getAzureDevOpsConfigPath()
    );

    const azureDevOpsOrganization = String(azureDevOpsConfig?.Organization ?? '').trim();
    const azureDevOpsProject = String(azureDevOpsConfig?.Project ?? '').trim();
    const azureDevOpsAreaPath = String(azureDevOpsConfig?.AreaPath ?? '').trim();

    const clonePath = String(onboardingConfig.clonePath ?? '').trim();
    const repositoryUrl = String(onboardingConfig.repositoryUrl ?? '').trim();
    const provider = String(onboardingConfig.provider ?? '').trim();

    const repositoryAccessDone = Boolean(repositoryUrl) && Boolean(clonePath) && fs.existsSync(InitController.getOnboardingConfigPath());
    const cloneRepoDone = Boolean(clonePath) && fs.existsSync(clonePath);

    let indexedFiles = 0;
    try {
      const entries = await fsPromises.readdir(InitController.getSpecsDirectory(), { withFileTypes: true });
      indexedFiles = entries.filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.md')).length;
    } catch (error: any) {
      if (error?.code !== 'ENOENT') {
        throw error;
      }
    }

    const codingAgent = String(onboardingConfig.codingAgent ?? '').trim();
    const agenticFrameworkPat = String(onboardingConfig.agenticFrameworkPat ?? '').trim();
    const ctrmPlatform = String(onboardingConfig.ctrmPlatform ?? '').trim();
    const ctrmVersion = String(onboardingConfig.ctrmVersion ?? '').trim();
    const indexedAt = String(onboardingConfig.indexedAt ?? '').trim();
    const graphifyIncludedFolders = Array.isArray(onboardingConfig.graphifyIncludedFolders)
      ? onboardingConfig.graphifyIncludedFolders.map((item) => String(item || '').trim()).filter(Boolean)
      : [];
    const copilotByokProfiles = Array.isArray(onboardingConfig.copilotByokProfiles)
      ? onboardingConfig.copilotByokProfiles.map(({ apiKey, ...profile }) => ({ ...profile, apiKeyConfigured: Boolean(apiKey) }))
      : [];
    const externalSkills = Array.isArray(onboardingConfig.externalSkills)
      ? onboardingConfig.externalSkills.map((item) => String(item || '').trim()).filter(Boolean)
      : [];

    const steps = [
      Boolean(azureDevOpsOrganization) && Boolean(azureDevOpsProject),
      cloneRepoDone,
      Boolean(codingAgent) && Boolean(agenticFrameworkPat),
      Boolean(ctrmPlatform),
      Boolean(indexedAt)
    ];

    return {
      azureDevOps: {
        done: Boolean(azureDevOpsOrganization) && Boolean(azureDevOpsProject),
        organization: azureDevOpsOrganization,
        project: azureDevOpsProject,
        areaPath: azureDevOpsAreaPath
      },
      cloneRepo: {
        done: repositoryAccessDone && cloneRepoDone,
        provider,
        repositoryUrl,
        clonePath
      },
      agenticOrchestratorSdk: {
        done: Boolean(codingAgent) && Boolean(agenticFrameworkPat),
        codingAgent,
        agenticFrameworkPatConfigured: Boolean(agenticFrameworkPat),
        copilotByokEnabled: onboardingConfig.copilotByokEnabled === true,
        activeCopilotByokProfileId: String(onboardingConfig.activeCopilotByokProfileId ?? ''),
        copilotByokProfiles
      },
      technologyPlatform: {
        done: Boolean(ctrmPlatform),
        ctrmPlatform,
        ctrmVersion
      },
      indexCodebase: {
        done: Boolean(indexedAt),
        indexedFiles,
        graphifyIncludedFolders,
        includeFolders: graphifyIncludedFolders
      },
      externalSkills,
      completedSteps: steps.filter(Boolean).length,
      totalSteps: 5
    };
  }

  public static async upsertOnboardTechnologyPlatform(req: Request, res: Response): Promise<void> {
    const payload = req.body as {
      ctrmPlatform?: string;
      ctrmVersion?: string;
    };

    const ctrmPlatform = String(payload.ctrmPlatform ?? '').trim();
    const ctrmVersion = String(payload.ctrmVersion ?? '').trim();

    if (!ctrmPlatform) {
      res.status(400).json({
        ok: false,
        error: 'ctrmPlatform is required.'
      });
      return;
    }

    const configPath = InitController.getOnboardingConfigPath();

    try {
      const fileExisted = fs.existsSync(configPath);
      const currentConfig = (await InitController.readJsonFile<OnboardingConfig>(configPath)) || {};
      const { agenticFrameworkPat: _agenticFrameworkPat, repositoryPat: _repositoryPat, ...responseConfig } = currentConfig;

      const clonePath = String(currentConfig.clonePath ?? '').trim();
      const defaultsCopyResult = await InitController.copyTechnologyDefaultsIfPresent(
        ctrmPlatform,
        ctrmVersion,
        clonePath
      );
      await InitController.copySpaddGitConfigs(clonePath);

      const resolvedCodingAgent = String(currentConfig.codingAgent ?? '').trim() || 'copilot';
      const resolvedAgenticFrameworkPat = String(currentConfig.agenticFrameworkPat ?? '').trim();
      const resolvedSpeckitIntegration = resolvedCodingAgent.toLowerCase();

      if (resolvedCodingAgent.toLowerCase() === 'copilot') {
        await InitController.ensureGithubCopilotCliInstalled();
      }

      const speckitHelper = new SpeckitHelperService();
      const specifyInstallResult = await speckitHelper.installSpecifyIfMissing(clonePath);
      if (!specifyInstallResult.ok) {
        throw new Error(
          specifyInstallResult.error.details ||
          specifyInstallResult.error.message ||
          'Failed to install or locate the Specify CLI.'
        );
      }

      await speckitHelper.setupLocalExtensions(clonePath, 'pr', {
        COPILOT_GITHUB_TOKEN: resolvedAgenticFrameworkPat,
        GH_TOKEN: resolvedAgenticFrameworkPat,
        GITHUB_TOKEN: resolvedAgenticFrameworkPat
      });

      await speckitHelper.setupLocalPresets(clonePath, 'auto-commit-push', {
        COPILOT_GITHUB_TOKEN: resolvedAgenticFrameworkPat,
        GH_TOKEN: resolvedAgenticFrameworkPat,
        GITHUB_TOKEN: resolvedAgenticFrameworkPat
      });

      await speckitHelper.setupLocalPresets(clonePath, 'azure-devops', {
        COPILOT_GITHUB_TOKEN: resolvedAgenticFrameworkPat,
        GH_TOKEN: resolvedAgenticFrameworkPat,
        GITHUB_TOKEN: resolvedAgenticFrameworkPat
      });

      await speckitHelper.setupLocalPresets(clonePath, 'git-feature-from-origin', {
        COPILOT_GITHUB_TOKEN: resolvedAgenticFrameworkPat,
        GH_TOKEN: resolvedAgenticFrameworkPat,
        GITHUB_TOKEN: resolvedAgenticFrameworkPat
      });

      await speckitHelper.setupLocalWorkflows(clonePath, 'bug-workflow', 'bug-workflow.yml', {
        COPILOT_GITHUB_TOKEN: resolvedAgenticFrameworkPat,
        GH_TOKEN: resolvedAgenticFrameworkPat,
        GITHUB_TOKEN: resolvedAgenticFrameworkPat
      });

      await speckitHelper.setupLocalWorkflows(clonePath, 'feature-workflow', 'feature-workflow.yml', {
        COPILOT_GITHUB_TOKEN: resolvedAgenticFrameworkPat,
        GH_TOKEN: resolvedAgenticFrameworkPat,
        GITHUB_TOKEN: resolvedAgenticFrameworkPat
      });

      await speckitHelper.setupLocalWorkflows(clonePath, 'quick-feature-workflow', 'quick-feature-workflow.yml', {
        COPILOT_GITHUB_TOKEN: resolvedAgenticFrameworkPat,
        GH_TOKEN: resolvedAgenticFrameworkPat,
        GITHUB_TOKEN: resolvedAgenticFrameworkPat
      });

      const agentHarnessWrapper = new AgentHarnessWrapper();
      const harnessInitializeOptions = {
        agentFrameworkSdk: resolvedCodingAgent,
        patToken: resolvedAgenticFrameworkPat,
        clonedRepoPath: clonePath
      };

      await agentHarnessWrapper.initialize(harnessInitializeOptions);
      const constitutionSetupResult = await agentHarnessWrapper.refineInstructions(
        clonePath,
        resolvedSpeckitIntegration,
        harnessInitializeOptions
      );

      if (!constitutionSetupResult.ok) {
        const setupError = constitutionSetupResult.error;
        throw new Error(setupError.details || setupError.message);
      }

      const savedConfig = {
        ...currentConfig,
        ctrmPlatform,
        ctrmVersion,
        lastUpdated: new Date().toISOString()
      };

      await InitController.writeJsonFile(configPath, savedConfig);

      res.status(fileExisted ? 200 : 201).json({
        ok: true,
        action: fileExisted ? 'updated' : 'created',
        path: configPath,
        defaultsCopied: defaultsCopyResult.copied,
        defaultsSourcePath: defaultsCopyResult.sourceFolder,
        defaultsDestinationPath: defaultsCopyResult.destinationFolder,
        constitutionSetup: constitutionSetupResult.data,
        config: {
          ...responseConfig,
          ctrmPlatform: savedConfig.ctrmPlatform,
          ctrmVersion: savedConfig.ctrmVersion,
          lastUpdated: savedConfig.lastUpdated
        }
      });
    } catch (error: any) {
      respondWithAgentError(res, error, 'Failed to save onboarding technology platform config.');
    }
  }

  public static async upsertConstitution(req: Request, res: Response): Promise<void> {
    const { markdown, principles, title } = req.body as {
      markdown?: string;
      principles?: string[];
      title?: string;
    };

    const hasMarkdown = typeof markdown === 'string' && markdown.trim().length > 0;
    const hasPrinciples = Array.isArray(principles) && principles.length > 0;

    if (!hasMarkdown && !hasPrinciples) {
      res.status(400).json({
        error: 'Provide constitution content via markdown (string) or principles (string array).'
      });
      return;
    }

    let content = '';
    if (hasMarkdown && markdown) {
      content = markdown.trim();
    } else {
      const heading = typeof title === 'string' && title.trim() ? title.trim() : 'Spec Kit Constitution';
      const lines = [
        `# ${heading}`,
        '',
        `Last updated: ${new Date().toISOString()}`,
        '',
        '## Principles',
        ...(principles as string[]).map((p, i) => `${i + 1}. ${String(p).trim()}`)
      ];
      content = lines.join('\n').trim();
    }

    try {
      const constitutionPath = await InitController.getConstitutionPath();
      await fsPromises.mkdir(path.dirname(constitutionPath), { recursive: true });
      const fileExisted = fs.existsSync(constitutionPath);
      await fsPromises.writeFile(constitutionPath, `${content}\n`, 'utf8');

      res.status(fileExisted ? 200 : 201).json({
        ok: true,
        action: fileExisted ? 'updated' : 'created',
        path: constitutionPath
      });
    } catch (error: any) {
      res.status(500).json({
        ok: false,
        error: 'Failed to create or update constitution.',
        details: error?.message || String(error)
      });
    }
  }

  public static async upsertAzureDevOpsConnection(req: Request, res: Response): Promise<void> {
    const payload = req.body as {
      organization?: string;
      project?: string;
      areaPath?: string;
      Organization?: string;
      Project?: string;
      AreaPath?: string;
    };

    const organization = String(payload.organization ?? payload.Organization ?? '').trim();
    const project = String(payload.project ?? payload.Project ?? '').trim();
    const areaPath = String(payload.areaPath ?? payload.AreaPath ?? '').trim();

    if (!organization || !project) {
      res.status(400).json({
        ok: false,
        error: 'organization and project are required.'
      });
      return;
    }

    const configPath = await InitController.getAzureDevOpsConfigPath();

    if (!path.isAbsolute(configPath)) {
      res.status(409).json({
        ok: false,
        error: 'Clone the repository first. Azure DevOps config is stored inside the cloned repo.'
      });
      return;
    }

    const config = {
      Organization: organization,
      Project: project,
      AreaPath: areaPath,
      LastUpdated: new Date().toISOString()
    };

    let azureCli: AzureCliCheckResult;
    try {
      azureCli = await InitController.ensureAzureCliInstalled();
    } catch (error: any) {
      azureCli = { installed: false, alreadyPresent: false, error: error?.message || String(error) };
    }

    let azureDevOpsCliAuth: AzureDevOpsCliAuthResult;
    try {
      const onboardingConfig = (await InitController.readJsonFile<OnboardingConfig>(InitController.getOnboardingConfigPath())) || {};
      const pat = String(onboardingConfig.agenticFrameworkPat ?? onboardingConfig.repositoryPat ?? '').trim();
      azureDevOpsCliAuth = await InitController.ensureAzureDevOpsCliAuthenticated(organization, project, pat);
    } catch (error: any) {
      azureDevOpsCliAuth = { attempted: false, authenticated: false, error: error?.message || String(error) };
    }

    try {
      await fsPromises.mkdir(path.dirname(configPath), { recursive: true });
      const fileExisted = fs.existsSync(configPath);
      await fsPromises.writeFile(configPath, `${JSON.stringify(config, null, 2)}\n`, 'utf8');

      res.status(fileExisted ? 200 : 201).json({
        ok: true,
        action: fileExisted ? 'updated' : 'created',
        path: configPath,
        config,
        azureCli,
        azureDevOpsCliAuth
      });
    } catch (error: any) {
      res.status(500).json({
        ok: false,
        error: 'Failed to save Azure DevOps connection config.',
        details: error?.message || String(error)
      });
    }
  }

  public static async upsertRepositoryConnection(req: Request, res: Response): Promise<void> {
    const payload = req.body as {
      provider?: string;
      repositoryUrl?: string;
      repoUrl?: string;
      url?: string;
      repositoryPat?: string;
      repoPat?: string;
      pat?: string;
    };

    const provider = String(payload.provider ?? '').trim();
    const repositoryUrl = String(payload.repositoryUrl ?? payload.repoUrl ?? payload.url ?? '').trim();
    const repositoryPat = String(payload.repositoryPat ?? payload.repoPat ?? payload.pat ?? '').trim();

    if (!repositoryUrl || !repositoryPat) {
      res.status(400).json({
        ok: false,
        error: 'repositoryUrl and repositoryPat are required.'
      });
      return;
    }

    let clonePath: string;

    try {
      clonePath = InitController.gitHelperService.getRepositoryClonePath(repositoryUrl);
    } catch (error: any) {
      res.status(400).json({
        ok: false,
        error: 'repositoryUrl must be a valid https:// URL.',
        details: error?.message || String(error)
      });
      return;
    }

    const configPath = InitController.getOnboardingConfigPath();

    try {
      const currentConfig = (await InitController.readJsonFile<OnboardingConfig>(configPath)) || {};
      const config = {
        ...currentConfig,
        provider,
        repositoryUrl,
        repositoryPat,
        clonePath,
        lastUpdated: new Date().toISOString()
      };

      const fileExisted = fs.existsSync(configPath);
      await InitController.writeJsonFile(configPath, config);

      await InitController.gitHelperService.cloneRepository(repositoryUrl, repositoryPat, clonePath);

      res.status(fileExisted ? 200 : 201).json({
        ok: true,
        action: fileExisted ? 'updated' : 'created',
        path: configPath,
        config: {
          provider,
          repositoryUrl,
          repositoryPatConfigured: true,
          clonePath,
          lastUpdated: config.lastUpdated
        }
      });
    } catch (error: any) {
      res.status(500).json({
        ok: false,
        error: 'Failed to save repository connection config.',
        details: error?.message || String(error)
      });
    }
  }

  public static async getOnboardStatus(_req: Request, res: Response): Promise<void> {
    try {
      const onboarding = await InitController.getOnboardingStatus();

      res.status(200).json({
        ok: true,
        onboarding
      });
    } catch (error: any) {
      res.status(500).json({
        ok: false,
        error: 'Failed to read onboarding status.',
        details: error?.message || String(error)
      });
    }
  }

  public static async factoryReset(_req: Request, res: Response): Promise<void> {
    try {
      const configDirectory = path.join(os.homedir(), '.spadd', '.configs');
      const onboardingConfigPath = InitController.getOnboardingConfigPath();
      const onboarding = await InitController.readJsonFile<OnboardingConfig>(onboardingConfigPath);
      const clonePath = String(onboarding?.clonePath ?? '').trim();
      const managedRepositoriesRoot = path.resolve(os.homedir(), '.spadd', 'repos');

      if (clonePath) {
        const resolvedClonePath = path.resolve(clonePath);
        if (resolvedClonePath !== managedRepositoriesRoot && !resolvedClonePath.startsWith(`${managedRepositoriesRoot}${path.sep}`)) {
          res.status(400).json({ ok: false, error: 'Configured clone path is outside the managed repository directory.' });
          return;
        }
        await fsPromises.rm(resolvedClonePath, { recursive: true, force: true });
      }

      const configEntries = await fsPromises.readdir(configDirectory, { withFileTypes: true }).catch((error: any) => {
        if (error?.code === 'ENOENT') return [] as fs.Dirent[];
        throw error;
      });
      for (const entry of configEntries) {
        if (entry.isFile()) {
          await fsPromises.rm(path.join(configDirectory, entry.name), { force: true });
        }
      }

      res.status(200).json({ ok: true, clonePathDeleted: Boolean(clonePath), configFilesDeleted: configEntries.filter((entry) => entry.isFile()).length });
    } catch (error: any) {
      respondWithAgentError(res, error, 'Failed to factory reset onboarding.');
    }
  }

  private static async upsertOnboardFramework(
    clonePath: string,
    codingAgent: string,
    agenticFrameworkPat: string,
    agentHarnessWrapper: AgentHarnessWrapper,
    copilotByokEnabled: boolean,
    copilotByokProfiles: CopilotByokProfile[],
    activeCopilotByokProfileId: string
  ): Promise<void> {
    if (!clonePath) {
      throw new Error('Repository must be cloned before Speckit initialization.');
    }

    const resolvedSpeckitIntegration = codingAgent.toLowerCase();
    const speckitHelper = new SpeckitHelperService();
    const speckitResult = await speckitHelper.ensureSpecifyAndInit(clonePath, resolvedSpeckitIntegration);
    if (!speckitResult.ok) {
      throw new Error(
        speckitResult.error.details ||
        speckitResult.error.message ||
        'Failed to initialize Speckit for onboarding.'
      );
    }

    await speckitHelper.setupLocalExtensions(clonePath, 'spectest', {
      COPILOT_GITHUB_TOKEN: agenticFrameworkPat,
      GH_TOKEN: agenticFrameworkPat,
      GITHUB_TOKEN: agenticFrameworkPat
    });

    const harnessInitializeOptions = {
      agentFrameworkSdk: codingAgent,
      patToken: agenticFrameworkPat,
      clonedRepoPath: clonePath,
      copilotByokEnabled,
      copilotByokProfiles,
      activeCopilotByokProfileId
    };
    await speckitHelper.runWithoutLocalPreset(
      clonePath,
      'auto-commit-push',
      () => agentHarnessWrapper.runSpeckitConstitution(
        SPECKIT_CONSTITUTION_PROMPT,
        harnessInitializeOptions
      )
    );
  }

  public static async upsertOnboardAgenticOrchestratorSdk(req: Request, res: Response): Promise<void> {
    const payload = req.body as {
      codingAgent?: string;
      agenticFrameworkPat?: string;
      copilotByokEnabled?: boolean;
      copilotByokProfiles?: unknown[];
      activeCopilotByokProfileId?: string;
    };

    const codingAgent = String(payload.codingAgent ?? '').trim();
    const agenticFrameworkPat = String(payload.agenticFrameworkPat ?? '').trim();

    if (!codingAgent || !agenticFrameworkPat) {
      res.status(400).json({
        ok: false,
        error: 'codingAgent and agenticFrameworkPat are required.'
      });
      return;
    }

    const configPath = InitController.getOnboardingConfigPath();

    try {
      const fileExisted = fs.existsSync(configPath);
      const currentConfig = (await InitController.readJsonFile<OnboardingConfig>(configPath)) || {};
      const {
        agenticFrameworkPat: _existingAgenticFrameworkPat,
        repositoryPat: _repositoryPat,
        copilotByokProfiles: _copilotByokProfiles,
        ...responseConfig
      } = currentConfig;
      const clonePath = String(currentConfig.clonePath ?? '').trim();

      if (!clonePath) {
        res.status(400).json({
          ok: false,
          error: 'Repository must be cloned before initializing the agentic SDK.'
        });
        return;
      }

      const existingProfiles = Array.isArray(currentConfig.copilotByokProfiles) ? currentConfig.copilotByokProfiles : [];
      const existingProfilesById = new Map(existingProfiles.map((profile) => [profile.id, profile]));
      const requestedProfiles = Array.isArray(payload.copilotByokProfiles)
        ? payload.copilotByokProfiles
        : existingProfiles;
      if (requestedProfiles.length > 10) {
        res.status(400).json({ ok: false, error: 'A maximum of 10 BYOK provider profiles can be configured.' });
        return;
      }

      const copilotByokProfiles: CopilotByokProfile[] = [];
      const profileIds = new Set<string>();
      for (const value of requestedProfiles) {
        if (!value || typeof value !== 'object') {
          res.status(400).json({ ok: false, error: 'Each BYOK provider profile must be an object.' });
          return;
        }
        const profile = value as Record<string, unknown>;
        const id = String(profile.id ?? '').trim();
        const name = String(profile.name ?? '').trim();
        const type = String(profile.type ?? '').trim().toLowerCase();
        const baseUrl = String(profile.baseUrl ?? '').trim();
        const modelId = String(profile.modelId ?? '').trim();
        const priorProfile = existingProfilesById.get(id);
        const apiKey = String(profile.apiKey ?? '').trim() || String(priorProfile?.apiKey ?? '').trim();
        const wireModel = String(profile.wireModel ?? '').trim();
        const wireApi = String(profile.wireApi ?? 'completions').trim().toLowerCase();
        const azureApiVersion = String(profile.azureApiVersion ?? '').trim();

        if (!/^[a-z0-9][a-z0-9_-]{0,39}$/i.test(id) || profileIds.has(id)) {
          res.status(400).json({ ok: false, error: 'BYOK profile IDs must be unique and contain only letters, numbers, underscores, or hyphens.' });
          return;
        }
        if (!name || name.length > 64 || !['openai', 'azure', 'anthropic'].includes(type) || !modelId || modelId.length > 160) {
          res.status(400).json({ ok: false, error: 'Each BYOK profile requires a name, supported provider type, and model ID.' });
          return;
        }
        let endpoint: URL;
        try {
          endpoint = new URL(baseUrl);
        } catch {
          res.status(400).json({ ok: false, error: `BYOK profile '${name}' requires a valid HTTP(S) endpoint.` });
          return;
        }
        if (!['http:', 'https:'].includes(endpoint.protocol) || endpoint.username || endpoint.password || endpoint.hash) {
          res.status(400).json({ ok: false, error: `BYOK profile '${name}' endpoint must be HTTP(S) and must not embed credentials or fragments.` });
          return;
        }
        if (!['completions', 'responses'].includes(wireApi)) {
          res.status(400).json({ ok: false, error: `BYOK profile '${name}' has an unsupported wire API.` });
          return;
        }
        const isLocalEndpoint = ['localhost', '127.0.0.1', '::1'].includes(endpoint.hostname.toLowerCase());
        if (!apiKey && !isLocalEndpoint) {
          res.status(400).json({ ok: false, error: `API key is required for BYOK profile '${name}'.` });
          return;
        }

        profileIds.add(id);
        copilotByokProfiles.push({
          id,
          name,
          type: type as CopilotByokProfile['type'],
          baseUrl,
          modelId,
          ...(wireModel ? { wireModel } : {}),
          ...(apiKey ? { apiKey } : {}),
          ...(type !== 'anthropic' ? { wireApi: wireApi as CopilotByokProfile['wireApi'] } : {}),
          ...(type === 'azure' && azureApiVersion ? { azureApiVersion } : {})
        });
      }

      const copilotByokEnabled = payload.copilotByokEnabled === true;
      const activeCopilotByokProfileId = String(payload.activeCopilotByokProfileId ?? currentConfig.activeCopilotByokProfileId ?? '').trim();
      if (copilotByokEnabled && !copilotByokProfiles.some((profile) => profile.id === activeCopilotByokProfileId)) {
        res.status(400).json({ ok: false, error: 'Select an active BYOK provider profile before initializing.' });
        return;
      }

      if (codingAgent.toLowerCase() === 'copilot') {
        await InitController.ensureGithubCopilotCliInstalled();
      }

      const agentHarnessWrapper = new AgentHarnessWrapper();
      const initializeResponse = await agentHarnessWrapper.initialize({
        agentFrameworkSdk: codingAgent,
        patToken: agenticFrameworkPat,
        clonedRepoPath: clonePath,
        copilotByokEnabled,
        copilotByokProfiles,
        activeCopilotByokProfileId,
        runCopilotInitializationPrompt: true
      });
      await InitController.upsertOnboardFramework(
        clonePath,
        codingAgent,
        agenticFrameworkPat,
        agentHarnessWrapper,
        copilotByokEnabled,
        copilotByokProfiles,
        activeCopilotByokProfileId
      );

      const config = {
        ...currentConfig,
        framework: 'GitHub Speckit',
        codingAgent,
        agenticFrameworkPat,
        speckitIntegration: codingAgent.toLowerCase(),
        copilotByokEnabled,
        copilotByokProfiles,
        activeCopilotByokProfileId,
        lastUpdated: new Date().toISOString()
      };

      await InitController.writeJsonFile(configPath, config);

      res.status(fileExisted ? 200 : 201).json({
        ok: true,
        action: fileExisted ? 'updated' : 'created',
        path: configPath,
        initializeResponse,
        config: {
          ...responseConfig,
          codingAgent,
          agenticFrameworkPatConfigured: true,
          copilotByokEnabled,
          activeCopilotByokProfileId: copilotByokEnabled ? activeCopilotByokProfileId : '',
          copilotByokProfiles: copilotByokProfiles.map(({ apiKey, ...profile }) => ({ ...profile, apiKeyConfigured: Boolean(apiKey) })),
          lastUpdated: config.lastUpdated
        }
      });
    } catch (error: any) {
      respondWithAgentError(res, error, 'Failed to save agentic orchestrator SDK config.');
    }
  }

  public static async runOnboardGraphify(req: Request, res: Response): Promise<void> {
    const payload = req.body as {
      codingAgent?: string;
      agenticFrameworkPat?: string;
      includedFolders?: string | string[];
    };

    const codingAgent = String(payload.codingAgent ?? '').trim();
    const requestedAgenticFrameworkPat = String(payload.agenticFrameworkPat ?? '').trim();
    const includedFoldersRaw = payload.includedFolders;
    const includedFolders = Array.isArray(includedFoldersRaw)
      ? includedFoldersRaw.map((item) => String(item || '').trim()).filter(Boolean)
      : String(includedFoldersRaw ?? '')
          .split(/[\n,;]+/)
          .map((item) => item.trim())
          .filter(Boolean);

    if (!codingAgent) {
      res.status(400).json({
        ok: false,
        error: 'codingAgent is required.'
      });
      return;
    }

    try {
      const configPath = InitController.getOnboardingConfigPath();
      const currentConfig = (await InitController.readJsonFile<OnboardingConfig>(configPath)) || {};
      const { agenticFrameworkPat: _existingAgenticFrameworkPat, repositoryPat: _repositoryPat, ...responseConfig } = currentConfig;
      const resolvedAgenticFrameworkPat = requestedAgenticFrameworkPat || String(currentConfig.agenticFrameworkPat ?? '').trim();

      if (!resolvedAgenticFrameworkPat) {
        res.status(400).json({
          ok: false,
          error: 'agenticFrameworkPat is required either in request body or persisted onboarding config.'
        });
        return;
      }

      const agentHarnessWrapper = new AgentHarnessWrapper();
      await agentHarnessWrapper.initialize({
        agentFrameworkSdk: codingAgent,
        patToken: resolvedAgenticFrameworkPat,
        clonedRepoPath: String(currentConfig.clonePath ?? '').trim()
      });

      const graphifyResponse = await agentHarnessWrapper.graphify({
        agentFrameworkSdk: codingAgent,
        patToken: resolvedAgenticFrameworkPat,
        clonedRepoPath: String(currentConfig.clonePath ?? '').trim()
      }, includedFolders);

      const savedConfig = {
        ...currentConfig,
        graphifyIncludedFolders: includedFolders,
        indexedAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString()
      };

      await InitController.writeJsonFile(configPath, savedConfig);

      res.status(200).json({
        ok: true,
        action: 'updated',
        path: configPath,
        graphifyResponse,
        includeFolders: savedConfig.graphifyIncludedFolders,
        config: {
          ...responseConfig,
          graphifyIncludedFolders: savedConfig.graphifyIncludedFolders,
          includeFolders: savedConfig.graphifyIncludedFolders,
          indexedAt: savedConfig.indexedAt,
          lastUpdated: savedConfig.lastUpdated
        }
      });
    } catch (error: any) {
      respondWithAgentError(res, error, 'Failed to run graphify onboarding step.');
    }
  }

  public static async importExternalSkill(req: Request, res: Response): Promise<void> {
    const payload = req.body as {
      fileName?: string;
      contentBase64?: string;
      prompt?: string;
    };
    const fileName = path.basename(String(payload.fileName ?? '').trim());
    const contentBase64 = String(payload.contentBase64 ?? '').trim();
    const prompt = String(payload.prompt ?? '').trim();

    if (!fileName || !contentBase64 || !prompt) {
      res.status(400).json({
        ok: false,
        error: 'fileName, contentBase64, and prompt are required.'
      });
      return;
    }

    try {
      const configPath = InitController.getOnboardingConfigPath();
      const currentConfig = (await InitController.readJsonFile<OnboardingConfig>(configPath)) || {};
      const codingAgent = String(currentConfig.codingAgent ?? '').trim();
      const agenticFrameworkPat = String(currentConfig.agenticFrameworkPat ?? '').trim();
      const clonedRepoPath = String(currentConfig.clonePath ?? '').trim();
      const platform = String(currentConfig.ctrmPlatform ?? '').trim();

      if (!codingAgent || !agenticFrameworkPat || !clonedRepoPath || !platform) {
        res.status(400).json({
          ok: false,
          error: 'Complete repository and agentic harness onboarding before importing a skill.'
        });
        return;
      }

      const content = Buffer.from(contentBase64, 'base64').toString('utf8');
      if (!content.trim()) {
        res.status(400).json({
          ok: false,
          error: 'The selected skill file is empty.'
        });
        return;
      }

      const agentHarnessWrapper = new AgentHarnessWrapper();
      await agentHarnessWrapper.initialize({
        agentFrameworkSdk: codingAgent,
        patToken: agenticFrameworkPat,
        clonedRepoPath
      });
      const importedPath = await agentHarnessWrapper.importExternalSkill(platform, fileName, content, prompt);
      const importedSkillName = path.basename(importedPath, path.extname(importedPath));
      const externalSkills = Array.isArray(currentConfig.externalSkills)
        ? currentConfig.externalSkills.map((item) => String(item || '').trim()).filter(Boolean)
        : [];
      if (!externalSkills.includes(importedSkillName)) {
        externalSkills.push(importedSkillName);
      }
      await InitController.writeJsonFile(configPath, {
        ...currentConfig,
        externalSkills,
        lastUpdated: new Date().toISOString()
      });

      res.status(200).json({
        ok: true,
        fileName,
        importedPath: path.relative(clonedRepoPath, importedPath).replace(/\\/g, '/'),
        externalSkills
      });
    } catch (error: any) {
      respondWithAgentError(res, error, 'Failed to import external skill.');
    }
  }

  public static async getOnboardGraphHtml(_req: Request, res: Response): Promise<void> {
    try {
      const configPath = InitController.getOnboardingConfigPath();
      const currentConfig = (await InitController.readJsonFile<OnboardingConfig>(configPath)) || {};
      const clonePath = String(currentConfig.clonePath ?? '').trim();

      if (!clonePath) {
        res.status(400).json({
          ok: false,
          error: 'clonePath is not configured. Complete repository onboarding first.'
        });
        return;
      }

      const graphHtmlPath = path.join(clonePath, 'graphify-out', 'graph.html');

      if (!fs.existsSync(graphHtmlPath)) {
        res.status(404).json({
          ok: false,
          error: 'graph.html not found. Run graphify onboarding step first.',
          path: graphHtmlPath
        });
        return;
      }

      const absoluteGraphHtmlPath = path.resolve(graphHtmlPath);

      res.sendFile(absoluteGraphHtmlPath, { dotfiles: 'allow' }, (err) => {
        if (err && !res.headersSent) {
          res.status(500).json({
            ok: false,
            error: 'Failed to load graph.html from graphify output.',
            details: err.message
          });
        }
      });
    } catch (error: any) {
      res.status(500).json({
        ok: false,
        error: 'Failed to load graph.html from graphify output.',
        details: error?.message || String(error)
      });
    }
  }

  public static async runOnboardGraphifyChat(req: Request, res: Response): Promise<void> {
    const payload = req.body as {
      message?: string;
      codingAgent?: string;
      agenticFrameworkPat?: string;
    };

    const message = String(payload.message ?? '').trim();

    if (!message) {
      res.status(400).json({
        ok: false,
        error: 'message is required.'
      });
      return;
    }

    try {
      const configPath = InitController.getOnboardingConfigPath();
      const currentConfig = (await InitController.readJsonFile<OnboardingConfig>(configPath)) || {};

      const codingAgent = String(payload.codingAgent ?? currentConfig.codingAgent ?? '').trim();
      const resolvedAgenticFrameworkPat = String(payload.agenticFrameworkPat ?? currentConfig.agenticFrameworkPat ?? '').trim();
      const clonePath = String(currentConfig.clonePath ?? '').trim();

      if (!codingAgent) {
        res.status(400).json({
          ok: false,
          error: 'codingAgent is required either in request body or persisted onboarding config.'
        });
        return;
      }

      if (!resolvedAgenticFrameworkPat) {
        res.status(400).json({
          ok: false,
          error: 'agenticFrameworkPat is required either in request body or persisted onboarding config.'
        });
        return;
      }

      if (!clonePath) {
        res.status(400).json({
          ok: false,
          error: 'clonePath is not configured. Complete repository onboarding first.'
        });
        return;
      }

      const agentHarnessWrapper = new AgentHarnessWrapper();
      await agentHarnessWrapper.initialize({
        agentFrameworkSdk: codingAgent,
        patToken: resolvedAgenticFrameworkPat,
        clonedRepoPath: clonePath
      });

      const response = await agentHarnessWrapper.graphConversation(message);

      res.status(200).json({
        ok: true,
        response
      });
    } catch (error: any) {
      respondWithAgentError(res, error, 'Failed to query graph conversation.');
    }
  }

}
