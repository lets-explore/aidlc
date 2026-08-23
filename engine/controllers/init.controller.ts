import { Request, Response } from 'express';
import os from 'os';
import path from 'path';
import fs from 'fs';
import { promises as fsPromises } from 'fs';
import { simpleGit } from 'simple-git';
import sql from 'mssql';
import { AgentHarnessWrapper } from '../sdkClients/agentHarnessWrapper';
import { SpeckitHelperService } from '../sddClients/speckitHelperService';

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
  graphifyIgnoredFolders?: string[];
  indexedAt?: string;
  lastUpdated?: string;
  endurDbSchemaFetchedAt?: string;
  endurDbSchemaTableCount?: number;
  endurJvsApiUrl?: string;
  endurJvsSchemaFetchedAt?: string;
};

export class InitController {
  private static getAzureDevOpsConfigPath(): string {
    return path.join(os.homedir(), '.spadd', 'ado-config.json');
  }

  private static getOnboardingConfigPath(): string {
    return path.join(os.homedir(), '.spadd', '.configs', 'onboarding-config.json');
  }

  private static getRepoWorkspaceRoot(): string {
    return path.join(os.homedir(), '.spadd', 'repos');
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
    return path.resolve(process.cwd(), 'defaults');
  }

  private static getEndurMemoryDirectory(): string {
    const onboardingConfig = await InitController.readJsonFile<OnboardingConfig>(InitController.getOnboardingConfigPath());
    const clonePath = String(onboardingConfig?.clonePath ?? '').trim();

    if (!clonePath) {
      const error = new Error('Onboarding config is missing clonePath.') as Error & { code?: string };
      error.code = 'ENOENT';
      throw error;
    }

    return path.join(clonePath, '.specify', 'memory');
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

  private static getAuthenticatedRepositoryUrl(repositoryUrl: string, repositoryPat: string): string {
    const authenticatedUrl = new URL(repositoryUrl);
    authenticatedUrl.username = 'spadd';
    authenticatedUrl.password = repositoryPat;
    return authenticatedUrl.toString();
  }

  private static getRepositoryClonePath(repositoryUrl: string): string {
    const parsedUrl = new URL(repositoryUrl);
    const repoSegments = parsedUrl.pathname
      .split('/')
      .map((segment) => segment.trim())
      .filter(Boolean)
      .filter((segment) => segment !== '_git');

    const normalizedSegments = repoSegments.map((segment) => segment.replace(/\.git$/i, ''));
    const safeHost = parsedUrl.hostname.replace(/[^a-z0-9.-]+/gi, '_');

    return path.join(InitController.getRepoWorkspaceRoot(), safeHost, ...normalizedSegments);
  }

  private static async runGitClone(repositoryUrl: string, repositoryPat: string, clonePath: string): Promise<void> {
    await fsPromises.mkdir(path.dirname(clonePath), { recursive: true });

    if (fs.existsSync(clonePath)) {
      await fsPromises.rm(clonePath, { recursive: true, force: true });
    }

    const authenticatedUrl = new URL(InitController.getAuthenticatedRepositoryUrl(repositoryUrl, repositoryPat));
    const branchFromHash = authenticatedUrl.hash.replace(/^#/, '').trim();
    authenticatedUrl.hash = '';

    const cloneOptions = branchFromHash
      ? ['--branch', branchFromHash, '--single-branch']
      : [];

    const git = simpleGit();
    await git.clone(authenticatedUrl.toString(), clonePath, cloneOptions);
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
    };
    frameworkSetup: {
      done: boolean;
      framework: string;
    };
    technologyPlatform: {
      done: boolean;
      ctrmPlatform: string;
      ctrmVersion: string;
    };
    indexCodebase: {
      done: boolean;
      indexedFiles: number;
      graphifyIgnoredFolders: string[];
      ignoreFolders: string[];
    };
    completedSteps: number;
    totalSteps: number;
  }> {
    const onboardingConfig = (await InitController.readJsonFile<OnboardingConfig>(InitController.getOnboardingConfigPath())) || {};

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

    const framework = String(onboardingConfig.framework ?? '').trim();
    const codingAgent = String(onboardingConfig.codingAgent ?? '').trim();
    const agenticFrameworkPat = String(onboardingConfig.agenticFrameworkPat ?? '').trim();
    const ctrmPlatform = String(onboardingConfig.ctrmPlatform ?? '').trim();
    const ctrmVersion = String(onboardingConfig.ctrmVersion ?? '').trim();
    const indexedAt = String(onboardingConfig.indexedAt ?? '').trim();
    const graphifyIgnoredFolders = Array.isArray(onboardingConfig.graphifyIgnoredFolders)
      ? onboardingConfig.graphifyIgnoredFolders.map((item) => String(item || '').trim()).filter(Boolean)
      : [];

    const steps = [
      cloneRepoDone,
      Boolean(codingAgent) && Boolean(agenticFrameworkPat),
      Boolean(ctrmPlatform),
      Boolean(framework),
      Boolean(indexedAt)
    ];

    return {
      cloneRepo: {
        done: repositoryAccessDone && cloneRepoDone,
        provider,
        repositoryUrl,
        clonePath
      },
      agenticOrchestratorSdk: {
        done: Boolean(codingAgent) && Boolean(agenticFrameworkPat),
        codingAgent,
        agenticFrameworkPatConfigured: Boolean(agenticFrameworkPat)
      },
      frameworkSetup: {
        done: Boolean(framework),
        framework
      },
      technologyPlatform: {
        done: Boolean(ctrmPlatform),
        ctrmPlatform,
        ctrmVersion
      },
      indexCodebase: {
        done: Boolean(indexedAt),
        indexedFiles,
        graphifyIgnoredFolders,
        ignoreFolders: graphifyIgnoredFolders
      },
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

      const resolvedCodingAgent = String(currentConfig.codingAgent ?? '').trim() || 'copilot';
      const resolvedAgenticFrameworkPat = String(currentConfig.agenticFrameworkPat ?? '').trim();
      const resolvedSpeckitIntegration = resolvedCodingAgent.toLowerCase();

      const agentHarnessWrapper = new AgentHarnessWrapper();
      const harnessInitializeOptions = {
        agentFrameworkSdk: resolvedCodingAgent,
        patToken: resolvedAgenticFrameworkPat,
        clonedRepoPath: clonePath
      };

      await agentHarnessWrapper.initialize(harnessInitializeOptions);
      const constitutionSetupResult = await agentHarnessWrapper.setupConstitution(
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
        framework: undefined,
        speckitIntegration: undefined,
        indexedAt: undefined,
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
      res.status(500).json({
        ok: false,
        error: 'Failed to save onboarding technology platform config.',
        details: error?.message || String(error)
      });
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

    if (!organization || !project || !areaPath) {
      res.status(400).json({
        ok: false,
        error: 'organization, project, and areaPath are required.'
      });
      return;
    }

    const configPath = InitController.getAzureDevOpsConfigPath();
    const config = {
      Organization: organization,
      Project: project,
      AreaPath: areaPath,
      LastUpdated: new Date().toISOString()
    };

    try {
      await fsPromises.mkdir(path.dirname(configPath), { recursive: true });
      const fileExisted = fs.existsSync(configPath);
      await fsPromises.writeFile(configPath, `${JSON.stringify(config, null, 2)}\n`, 'utf8');

      res.status(fileExisted ? 200 : 201).json({
        ok: true,
        action: fileExisted ? 'updated' : 'created',
        path: configPath,
        config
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
      clonePath = InitController.getRepositoryClonePath(repositoryUrl);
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
        codingAgent: undefined,
        speckitIntegration: undefined,
        agenticFrameworkPat: undefined,
        ctrmPlatform: undefined,
        ctrmVersion: undefined,
        framework: undefined,
        indexedAt: undefined,
        lastUpdated: new Date().toISOString()
      };

      const fileExisted = fs.existsSync(configPath);
      await InitController.writeJsonFile(configPath, config);

      await InitController.runGitClone(repositoryUrl, repositoryPat, clonePath);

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

  public static async upsertOnboardFramework(req: Request, res: Response): Promise<void> {
    const payload = req.body as {
      framework?: string;
      codingAgent?: string;
    };

    const framework = String(payload.framework ?? '').trim();
    const codingAgent = String(payload.codingAgent ?? '').trim();

    if (!framework && !codingAgent) {
      res.status(400).json({
        ok: false,
        error: 'framework or codingAgent is required.'
      });
      return;
    }

    const configPath = InitController.getOnboardingConfigPath();

    try {
      const currentConfig = (await InitController.readJsonFile<OnboardingConfig>(configPath)) || {};
      const resolvedSpeckitIntegration = (String(currentConfig.codingAgent ?? '').trim() || 'copilot').toLowerCase();

      if (framework.toLowerCase().includes('speckit')) {
        const clonePath = String(currentConfig.clonePath ?? '').trim();

        if (!clonePath) {
          res.status(400).json({
            ok: false,
            error: 'Repository must be cloned before Speckit initialization.'
          });
          return;
        }

        const speckitHelper = new SpeckitHelperService();
        const speckitResult = await speckitHelper.ensureSpecifyAndInit(clonePath, resolvedSpeckitIntegration);

        if (!speckitResult.ok) {
          const statusCode = speckitResult.error.code === 'INVALID_REPO_PATH' ? 400 : 500;
          res.status(statusCode).json({
            ok: false,
            error: 'Failed to initialize Speckit for onboarding framework.',
            command: speckitResult.error.command,
            commandArgs: speckitResult.error.commandArgs,
            speckit: speckitResult.error
          });
          return;
        }
      }

      const fileExisted = fs.existsSync(configPath);
      const { agenticFrameworkPat: _agenticFrameworkPat, repositoryPat: _repositoryPat, ...responseConfig } = currentConfig;
      const config = {
        ...currentConfig,
        ...(framework ? { framework } : {}),
        ...(codingAgent ? { codingAgent } : {}),
        speckitIntegration: resolvedSpeckitIntegration,
        indexedAt: undefined,
        lastUpdated: new Date().toISOString()
      };

      await InitController.writeJsonFile(configPath, config);

      res.status(fileExisted ? 200 : 201).json({
        ok: true,
        action: fileExisted ? 'updated' : 'created',
        path: configPath,
        config: {
          ...responseConfig,
          ...(framework ? { framework } : {}),
          ...(codingAgent ? { codingAgent } : {}),
          lastUpdated: config.lastUpdated
        }
      });
    } catch (error: any) {
      res.status(500).json({
        ok: false,
        error: 'Failed to save onboarding framework config.',
        details: error?.message || String(error)
      });
    }
  }

  public static async upsertOnboardAgenticOrchestratorSdk(req: Request, res: Response): Promise<void> {
    const payload = req.body as {
      codingAgent?: string;
      agenticFrameworkPat?: string;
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
      const { agenticFrameworkPat: _existingAgenticFrameworkPat, repositoryPat: _repositoryPat, ...responseConfig } = currentConfig;

      const agentHarnessWrapper = new AgentHarnessWrapper();
      const initializeResponse = await agentHarnessWrapper.initialize({
        agentFrameworkSdk: codingAgent,
        patToken: agenticFrameworkPat,
        clonedRepoPath: String(currentConfig.clonePath ?? '').trim()
      });

      const config = {
        ...currentConfig,
        codingAgent,
        agenticFrameworkPat,
        ctrmPlatform: undefined,
        ctrmVersion: undefined,
        framework: undefined,
        speckitIntegration: undefined,
        indexedAt: undefined,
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
          lastUpdated: config.lastUpdated
        }
      });
    } catch (error: any) {
      res.status(500).json({
        ok: false,
        error: 'Failed to save agentic orchestrator SDK config.',
        details: error?.message || String(error)
      });
    }
  }

  public static async runOnboardGraphify(req: Request, res: Response): Promise<void> {
    const payload = req.body as {
      codingAgent?: string;
      agenticFrameworkPat?: string;
      ignoredFolders?: string | string[];
    };

    const codingAgent = String(payload.codingAgent ?? '').trim();
    const requestedAgenticFrameworkPat = String(payload.agenticFrameworkPat ?? '').trim();
    const ignoredFoldersRaw = payload.ignoredFolders;
    const ignoredFolders = Array.isArray(ignoredFoldersRaw)
      ? ignoredFoldersRaw.map((item) => String(item || '').trim()).filter(Boolean)
      : String(ignoredFoldersRaw ?? '')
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
      }, ignoredFolders);

      const savedConfig = {
        ...currentConfig,
        graphifyIgnoredFolders: ignoredFolders,
        indexedAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString()
      };

      await InitController.writeJsonFile(configPath, savedConfig);

      res.status(200).json({
        ok: true,
        action: 'updated',
        path: configPath,
        graphifyResponse,
        ignoreFolders: savedConfig.graphifyIgnoredFolders,
        config: {
          ...responseConfig,
          graphifyIgnoredFolders: savedConfig.graphifyIgnoredFolders,
          ignoreFolders: savedConfig.graphifyIgnoredFolders,
          indexedAt: savedConfig.indexedAt,
          lastUpdated: savedConfig.lastUpdated
        }
      });
    } catch (error: any) {
      res.status(500).json({
        ok: false,
        error: 'Failed to run graphify onboarding step.',
        details: error?.message || String(error)
      });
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

      res.sendFile(graphHtmlPath);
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
      res.status(500).json({
        ok: false,
        error: 'Failed to query graph conversation.',
        details: error?.message || String(error)
      });
    }
  }

  public static async getEndurIntegrationStatus(_req: Request, res: Response): Promise<void> {
    try {
      const currentConfig = (await InitController.readJsonFile<OnboardingConfig>(InitController.getOnboardingConfigPath())) || {};

      res.status(200).json({
        ok: true,
        dbSchema: {
          done: Boolean(currentConfig.endurDbSchemaFetchedAt),
          tableCount: currentConfig.endurDbSchemaTableCount ?? 0,
          fetchedAt: currentConfig.endurDbSchemaFetchedAt ?? ''
        },
        jvsApiSchema: {
          done: Boolean(currentConfig.endurJvsSchemaFetchedAt),
          jvsApiUrl: currentConfig.endurJvsApiUrl ?? '',
          fetchedAt: currentConfig.endurJvsSchemaFetchedAt ?? ''
        }
      });
    } catch (error: any) {
      res.status(500).json({
        ok: false,
        error: 'Failed to read Endur integration status.',
        details: error?.message || String(error)
      });
    }
  }

  public static async fetchEndurDbSchema(req: Request, res: Response): Promise<void> {
    const payload = req.body as {
      connectionString?: string;
    };

    const connectionString = String(payload.connectionString ?? '').trim();

    if (!connectionString) {
      res.status(400).json({
        ok: false,
        error: 'connectionString is required.'
      });
      return;
    }

    let pool: sql.ConnectionPool | undefined;

    try {
      pool = await sql.connect(connectionString);

      const columnsResult = await pool.request().query(`
        SELECT TABLE_SCHEMA, TABLE_NAME, COLUMN_NAME, DATA_TYPE, IS_NULLABLE, CHARACTER_MAXIMUM_LENGTH
        FROM INFORMATION_SCHEMA.COLUMNS
        ORDER BY TABLE_SCHEMA, TABLE_NAME, ORDINAL_POSITION
      `);

      const tables = new Map<string, { schema: string; name: string; columns: unknown[] }>();

      for (const row of columnsResult.recordset) {
        const tableKey = `${row.TABLE_SCHEMA}.${row.TABLE_NAME}`;
        if (!tables.has(tableKey)) {
          tables.set(tableKey, { schema: row.TABLE_SCHEMA, name: row.TABLE_NAME, columns: [] });
        }

        tables.get(tableKey)!.columns.push({
          name: row.COLUMN_NAME,
          dataType: row.DATA_TYPE,
          nullable: row.IS_NULLABLE === 'YES',
          maxLength: row.CHARACTER_MAXIMUM_LENGTH
        });
      }

      const schema = Array.from(tables.values());
      const fetchedAt = new Date().toISOString();
      const schemaPath = path.join(InitController.getEndurMemoryDirectory(), 'db-schema.json');

      await InitController.writeJsonFile(schemaPath, { fetchedAt, tableCount: schema.length, tables: schema });

      const configPath = InitController.getOnboardingConfigPath();
      const currentConfig = (await InitController.readJsonFile<OnboardingConfig>(configPath)) || {};
      await InitController.writeJsonFile(configPath, {
        ...currentConfig,
        endurDbSchemaFetchedAt: fetchedAt,
        endurDbSchemaTableCount: schema.length,
        lastUpdated: fetchedAt
      });

      res.status(200).json({
        ok: true,
        tableCount: schema.length,
        fetchedAt,
        path: schemaPath
      });
    } catch (error: any) {
      res.status(500).json({
        ok: false,
        error: 'Failed to fetch Endur database schema.',
        details: error?.message || String(error)
      });
    } finally {
      await pool?.close();
    }
  }

  public static async fetchEndurJvsApiSchema(req: Request, res: Response): Promise<void> {
    const payload = req.body as {
      jvsApiUrl?: string;
    };

    const jvsApiUrl = String(payload.jvsApiUrl ?? '').trim();

    if (!jvsApiUrl) {
      res.status(400).json({
        ok: false,
        error: 'jvsApiUrl is required.'
      });
      return;
    }

    try {
      const response = await fetch(jvsApiUrl);

      if (!response.ok) {
        throw new Error(`JVS API request failed with status ${response.status}`);
      }

      const rawContent = await response.text();
      // Lightweight extraction of headings and links from the help page, without a full HTML parser dependency.
      const headings = Array.from(rawContent.matchAll(/<h[1-4][^>]*>(.*?)<\/h[1-4]>/gis)).map((match) =>
        match[1].replace(/<[^>]+>/g, '').trim()
      );
      const links = Array.from(rawContent.matchAll(/<a[^>]+href=["']([^"']+)["'][^>]*>(.*?)<\/a>/gis)).map((match) => ({
        href: match[1],
        label: match[2].replace(/<[^>]+>/g, '').trim()
      }));

      const fetchedAt = new Date().toISOString();
      const schemaPath = path.join(InitController.getEndurMemoryDirectory(), 'jvs-api-schema.json');

      await InitController.writeJsonFile(schemaPath, { fetchedAt, jvsApiUrl, headings, links, rawContent });

      const configPath = InitController.getOnboardingConfigPath();
      const currentConfig = (await InitController.readJsonFile<OnboardingConfig>(configPath)) || {};
      await InitController.writeJsonFile(configPath, {
        ...currentConfig,
        endurJvsApiUrl: jvsApiUrl,
        endurJvsSchemaFetchedAt: fetchedAt,
        lastUpdated: fetchedAt
      });

      res.status(200).json({
        ok: true,
        endpointCount: links.length,
        fetchedAt,
        path: schemaPath
      });
    } catch (error: any) {
      res.status(500).json({
        ok: false,
        error: 'Failed to fetch Endur JVS API schema.',
        details: error?.message || String(error)
      });
    }
  }
}
