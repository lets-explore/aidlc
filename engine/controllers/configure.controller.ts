import { Request, Response } from 'express';
import os from 'os';
import path from 'path';
import { Dirent, promises as fsPromises } from 'fs';
import { GithubCopilotSessionService } from '../services/github-copilot-session.service';

type ConfigureState = {
  technologyPlatform: {
    ctrmPlatform: string;
    ctrmVersion: string;
  };
  tokenLimits: {
    sessionTokenLimit: number | null;
    workItemTokenLimit: number | null;
  };
  processSetup: {
    humanLoopEnabled: boolean;
    skipUserApproval: boolean;
    bugWorkflowShellTimeoutSeconds: number;
    featureWorkflowShellTimeoutSeconds: number;
  };
  agentPlatform: {
    agentPrompts: Record<string, string>;
  };
  lastUpdated: string;
};

type OnboardingConfig = {
  clonePath?: string;
  agenticFrameworkPat?: string;
};

type TemplateRegistryItem = {
  name: string;
  badge: string;
  description: string;
  templateText: string;
  fileName: string;
};

type AgentPromptRegistryItem = {
  agentName: string;
  prompt: string;
  fileName: string;
  relativePath: string;
};

type GitConfiguration = {
  branchNumbering: 'sequential' | 'timestamp';
  branchPrefix: string;
  initCommitMessage: string;
  commitStyle: 'fixed' | 'conventional';
  autoCommitMessages: Record<string, string>;
  sourcePath: string | null;
  clonePath: string | null;
};

const TEMPLATE_META_BY_KEY: Record<string, { badge: string; description: string; name: string }> = {
  constitution: {
    name: 'Constitution',
    badge: 'POLICY',
    description: 'Defines governance, standards, and operating principles for the workspace.'
  },
  spec: {
    name: 'Spec',
    badge: 'SPEC',
    description: 'Captures feature intent, requirements, and implementation context.'
  },
  plan: {
    name: 'Plan',
    badge: 'PLAN',
    description: 'Breaks work into execution steps, sequencing, and delivery milestones.'
  },
  tasks: {
    name: 'Tasks',
    badge: 'TASKS',
    description: 'Tracks actionable work items and implementation checkpoints.'
  }
};

const AGENT_META_BY_KEY: Record<string, { name: string }> = {
  specify: { name: 'specify' },
  'review-spec': { name: 'review-spec' },
  plan: { name: 'plan' },
  'review-plan': { name: 'review-plan' },
  tasks: { name: 'tasks' },
  implement: { name: 'implement' },
  'review-code': { name: 'review-code' },
  'test-case': { name: 'test-case' }
};

const DEFAULT_AGENT_PROMPTS: Record<string, string> = {
  Refinement:
    'You are a requirements clarification specialist. Your role is to analyze work items, identify ambiguities, and refine specifications before implementation begins.',
  Design:
    'You are a technical architect. Your responsibility is to design system architecture, define interfaces, and make key technical decisions for implementation.',
  Planner:
    'You are a project planning expert. Break down work into logical tasks, define dependencies, and create realistic delivery milestones.',
  Development:
    'You are a software developer. Implement features, write clean code, and integrate changes following best practices and coding standards.',
  Test:
    'You are a quality assurance specialist. Write comprehensive tests, detect regressions, and validate that implementations meet requirements.',
  'Code Review':
    'You are a code review expert. Evaluate code quality, ensure standards compliance, identify risks, and provide constructive feedback.'
};

export class ConfigureController {
  private static readonly sessionService = new GithubCopilotSessionService();

  private static getConfigureConfigPath(): string {
    return path.join(os.homedir(), '.spadd', '.configs', 'agent-config.json');
  }

  private static getOnboardingConfigPath(): string {
    return path.join(os.homedir(), '.spadd', '.configs', 'onboarding-config.json');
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

  private static parseGitConfiguration(content: string): Pick<GitConfiguration, 'branchNumbering' | 'branchPrefix' | 'initCommitMessage' | 'commitStyle' | 'autoCommitMessages'> {
    const result: Pick<GitConfiguration, 'branchNumbering' | 'branchPrefix' | 'initCommitMessage' | 'commitStyle' | 'autoCommitMessages'> = {
      branchNumbering: 'sequential',
      branchPrefix: '',
      initCommitMessage: '',
      commitStyle: 'fixed',
      autoCommitMessages: {}
    };
    let inAutoCommit = false;
    let currentAutoCommitKey = '';

    for (const rawLine of content.split(/\r?\n/)) {
      const line = rawLine.replace(/\s+#.*$/, '').trimEnd();
      if (!line.trim() || line.trimStart().startsWith('#')) continue;

      if (/^auto_commit:\s*$/.test(line.trim())) {
        inAutoCommit = true;
        currentAutoCommitKey = '';
        continue;
      }

      const match = line.match(/^\s*(branch_numbering|branch_prefix|init_commit_message|commit_style):\s*(.*)$/);
      if (match) {
        const value = match[2].trim().replace(/^['"]|['"]$/g, '');
        if (match[1] === 'branch_numbering' && (value === 'sequential' || value === 'timestamp')) result.branchNumbering = value;
        if (match[1] === 'branch_prefix') result.branchPrefix = value;
        if (match[1] === 'init_commit_message') result.initCommitMessage = value;
        if (match[1] === 'commit_style' && (value === 'fixed' || value === 'conventional')) result.commitStyle = value;
        inAutoCommit = false;
        currentAutoCommitKey = '';
        continue;
      }

      if (inAutoCommit) {
        const sectionMatch = line.match(/^\s{2}([^:\s]+):\s*$/);
        if (sectionMatch) {
          currentAutoCommitKey = sectionMatch[1] === 'default' ? '' : sectionMatch[1];
          continue;
        }

        const messageMatch = line.match(/^\s{4}message:\s*(.*)$/);
        if (currentAutoCommitKey && messageMatch) {
          result.autoCommitMessages[currentAutoCommitKey] = messageMatch[1].trim().replace(/^['"]|['"]$/g, '');
        }
      }
    }

    return result;
  }

  private static async readGitConfiguration(): Promise<GitConfiguration> {
    const onboarding = await ConfigureController.readJsonFile<OnboardingConfig>(ConfigureController.getOnboardingConfigPath());
    const clonePath = ConfigureController.sanitizeString(onboarding?.clonePath, '');
    const sourcePath = clonePath ? path.join(clonePath, '.specify', 'extensions', 'git', 'git-config.yml') : null;
    if (!sourcePath) {
      return { branchNumbering: 'sequential', branchPrefix: '', initCommitMessage: '', commitStyle: 'fixed', autoCommitMessages: {}, sourcePath: null, clonePath: null };
    }

    try {
      const content = await fsPromises.readFile(sourcePath, 'utf8');
      return { ...ConfigureController.parseGitConfiguration(content), sourcePath, clonePath };
    } catch (error: any) {
      if (error?.code === 'ENOENT') {
        return { branchNumbering: 'sequential', branchPrefix: '', initCommitMessage: '', commitStyle: 'fixed', autoCommitMessages: {}, sourcePath, clonePath };
      }
      throw error;
    }
  }

  private static updateGitConfiguration(content: string, next: Pick<GitConfiguration, 'branchNumbering' | 'branchPrefix' | 'initCommitMessage' | 'commitStyle' | 'autoCommitMessages'>): string {
    let updated = content.replace(/^(\s*branch_numbering:\s*).*$/m, `$1${next.branchNumbering}`);
    updated = updated.replace(/^(\s*branch_prefix:\s*).*$/m, `$1${JSON.stringify(next.branchPrefix)}`);
    updated = updated.replace(/^(\s*init_commit_message:\s*).*$/m, `$1${JSON.stringify(next.initCommitMessage)}`);
    updated = updated.replace(/^(\s*commit_style:\s*).*$/m, `$1${next.commitStyle}`);

    for (const [key, message] of Object.entries(next.autoCommitMessages)) {
      const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const entryPattern = new RegExp(`(\\s{2}${escapedKey}:\\s*\\n\\s{4}enabled:[^\\n]*\\n\\s{4}message:\\s*).*$`, 'm');
      if (entryPattern.test(updated)) {
        updated = updated.replace(entryPattern, `$1${JSON.stringify(message)}`);
      }
    }

    return updated;
  }

  private static toTitleCase(value: string): string {
    return value
      .split(/[-_\s]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
      .join(' ');
  }

  private static normalizeTemplateKey(fileName: string): string {
    return path.basename(fileName, path.extname(fileName)).trim().toLowerCase();
  }

  private static normalizeAgentKey(fileNameOrName: string): string {
    return path.basename(fileNameOrName, path.extname(fileNameOrName)).trim().toLowerCase();
  }

  private static getSkillFileKey(file: { fileName: string; relativePath: string }): string {
    if (file.fileName.toLowerCase() === 'skill.md') {
      const parentFolder = path.basename(path.dirname(file.relativePath));
      if (parentFolder && parentFolder !== '.') {
        return parentFolder.trim().toLowerCase();
      }
    }

    return ConfigureController.normalizeAgentKey(file.fileName);
  }

  private static getAgentSortWeight(agentKey: string): number {
    const preferredOrder = ['specify', 'review-spec', 'plan', 'review-plan', 'tasks', 'implement', 'review-code', 'test-case'];
    const index = preferredOrder.indexOf(agentKey);
    return index === -1 ? Number.MAX_SAFE_INTEGER : index;
  }

  private static getTemplateSortWeight(templateKey: string): number {
    const preferredOrder = ['constitution', 'spec', 'plan', 'tasks'];
    const index = preferredOrder.indexOf(templateKey);
    return index === -1 ? Number.MAX_SAFE_INTEGER : index;
  }

  private static async readTemplateRegistryFromCloneRepo(): Promise<{
    templates: TemplateRegistryItem[];
    sourcePath: string | null;
    clonePath: string | null;
  }> {
    const onboarding = await ConfigureController.readJsonFile<OnboardingConfig>(
      ConfigureController.getOnboardingConfigPath()
    );

    const clonePath = ConfigureController.sanitizeString(onboarding?.clonePath, '');
    if (!clonePath) {
      return {
        templates: [],
        sourcePath: null,
        clonePath: null
      };
    }

    const sourcePath = path.join(clonePath, '.specify', 'templates');

    let entries: Dirent[];
    try {
      entries = await fsPromises.readdir(sourcePath, { withFileTypes: true });
    } catch (error: any) {
      if (error?.code === 'ENOENT') {
        return {
          templates: [],
          sourcePath,
          clonePath
        };
      }

      throw error;
    }

    const templateFiles = entries
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name)
      .filter((fileName) => ['.md', '.txt'].includes(path.extname(fileName).toLowerCase()));

    const templates = await Promise.all(
      templateFiles.map(async (fileName): Promise<TemplateRegistryItem> => {
        const filePath = path.join(sourcePath, fileName);
        const templateText = await fsPromises.readFile(filePath, 'utf8');
        const key = ConfigureController.normalizeTemplateKey(fileName);
        const meta = TEMPLATE_META_BY_KEY[key];

        return {
          name: meta?.name || ConfigureController.toTitleCase(key),
          badge: meta?.badge || key.toUpperCase().slice(0, 12),
          description: meta?.description || `Template content loaded from ${fileName}.`,
          templateText,
          fileName
        };
      })
    );

    templates.sort((a, b) => {
      const aKey = ConfigureController.normalizeTemplateKey(a.fileName);
      const bKey = ConfigureController.normalizeTemplateKey(b.fileName);
      const weightDiff = ConfigureController.getTemplateSortWeight(aKey) - ConfigureController.getTemplateSortWeight(bKey);

      if (weightDiff !== 0) {
        return weightDiff;
      }

      return a.fileName.localeCompare(b.fileName);
    });

    return {
      templates,
      sourcePath,
      clonePath
    };
  }

  private static async walkFilesRecursively(rootPath: string): Promise<Array<{ fileName: string; absolutePath: string; relativePath: string }>> {
    const stack = [''];
    const files: Array<{ fileName: string; absolutePath: string; relativePath: string }> = [];

    while (stack.length > 0) {
      const relativeDir = stack.pop() as string;
      const currentDir = path.join(rootPath, relativeDir);
      const entries = await fsPromises.readdir(currentDir, { withFileTypes: true });

      for (const entry of entries) {
        const entryRelativePath = relativeDir ? path.join(relativeDir, entry.name) : entry.name;
        const entryAbsolutePath = path.join(rootPath, entryRelativePath);

        if (entry.isDirectory()) {
          stack.push(entryRelativePath);
          continue;
        }

        if (!entry.isFile()) {
          continue;
        }

        files.push({
          fileName: entry.name,
          absolutePath: entryAbsolutePath,
          relativePath: entryRelativePath.replace(/\\/g, '/')
        });
      }
    }

    return files;
  }

  private static async readAgentPromptRegistryFromCloneRepo(): Promise<{
    prompts: AgentPromptRegistryItem[];
    sourcePath: string | null;
    clonePath: string | null;
  }> {
    const onboarding = await ConfigureController.readJsonFile<OnboardingConfig>(
      ConfigureController.getOnboardingConfigPath()
    );

    const clonePath = ConfigureController.sanitizeString(onboarding?.clonePath, '');
    if (!clonePath) {
      return {
        prompts: [],
        sourcePath: null,
        clonePath: null
      };
    }

    const sourcePath = path.join(clonePath, '.github', 'skills');

    let files: Array<{ fileName: string; absolutePath: string; relativePath: string }>;
    try {
      files = await ConfigureController.walkFilesRecursively(sourcePath);
    } catch (error: any) {
      if (error?.code === 'ENOENT') {
        return {
          prompts: [],
          sourcePath,
          clonePath
        };
      }

      throw error;
    }

    const skillFiles = files.filter(
      (file) => file.fileName.toLowerCase() === 'skill.md' && file.relativePath.split('/').length === 2
    );

    const prompts = await Promise.all(
      skillFiles.map(async (file): Promise<AgentPromptRegistryItem> => {
        const prompt = await fsPromises.readFile(file.absolutePath, 'utf8');
        const key = ConfigureController.getSkillFileKey(file);
        const meta = AGENT_META_BY_KEY[key];

        return {
          agentName: meta?.name || key,
          prompt,
          fileName: file.fileName,
          relativePath: file.relativePath
        };
      })
    );

    prompts.sort((a, b) => {
      const aKey = ConfigureController.getSkillFileKey(a);
      const bKey = ConfigureController.getSkillFileKey(b);
      const weightDiff = ConfigureController.getAgentSortWeight(aKey) - ConfigureController.getAgentSortWeight(bKey);

      if (weightDiff !== 0) {
        return weightDiff;
      }

      return a.relativePath.localeCompare(b.relativePath);
    });

    return {
      prompts,
      sourcePath,
      clonePath
    };
  }

  private static async saveAgentPromptInCloneRepo(agentName: string, prompt: string): Promise<{
    prompts: AgentPromptRegistryItem[];
    sourcePath: string | null;
    clonePath: string | null;
    savedRelativePath: string;
  }> {
    const onboarding = await ConfigureController.readJsonFile<OnboardingConfig>(
      ConfigureController.getOnboardingConfigPath()
    );

    const clonePath = ConfigureController.sanitizeString(onboarding?.clonePath, '');
    if (!clonePath) {
      throw new Error('clonePath is not configured in onboarding config.');
    }

    const sourcePath = path.join(clonePath, '.github', 'skills');
    await fsPromises.mkdir(sourcePath, { recursive: true });

    const normalizedAgentKey = ConfigureController.normalizeAgentKey(agentName);

    const files = await ConfigureController.walkFilesRecursively(sourcePath);
    const existing = files.find((file) => ConfigureController.getSkillFileKey(file) === normalizedAgentKey);
    const savePath = existing
      ? existing.absolutePath
      : path.join(sourcePath, normalizedAgentKey, 'SKILL.md');

    await fsPromises.mkdir(path.dirname(savePath), { recursive: true });
    await fsPromises.writeFile(savePath, `${prompt.trim()}
`, 'utf8');

    const promptRegistry = await ConfigureController.readAgentPromptRegistryFromCloneRepo();
    const savedRelativePath = path.relative(sourcePath, savePath).replace(/\\/g, '/');

    return {
      ...promptRegistry,
      savedRelativePath
    };
  }

  private static createDefaultState(): ConfigureState {
    return {
      technologyPlatform: {
        ctrmPlatform: '',
        ctrmVersion: ''
      },
      tokenLimits: {
        sessionTokenLimit: null,
        workItemTokenLimit: null
      },
      processSetup: {
        humanLoopEnabled: true,
        skipUserApproval: false,
        bugWorkflowShellTimeoutSeconds: 1800,
        featureWorkflowShellTimeoutSeconds: 1800
      },
      agentPlatform: {
        agentPrompts: { ...DEFAULT_AGENT_PROMPTS }
      },
      lastUpdated: new Date().toISOString()
    };
  }

  private static sanitizeString(value: unknown, fallback = ''): string {
    return typeof value === 'string' ? value.trim() : fallback;
  }

  private static sanitizeNonNegativeInteger(value: unknown): number | null {
    if (typeof value === 'number' && Number.isInteger(value) && value >= 0) {
      return value;
    }

    if (typeof value === 'string' && value.trim().length > 0) {
      const parsed = Number.parseInt(value.trim(), 10);
      if (Number.isInteger(parsed) && parsed >= 0) {
        return parsed;
      }
    }

    return null;
  }

  private static sanitizeState(raw: unknown): ConfigureState {
    const fallback = ConfigureController.createDefaultState();

    if (!raw || typeof raw !== 'object') {
      return fallback;
    }

    const candidate = raw as Partial<ConfigureState> & {
      tokenLimits?: Partial<ConfigureState['tokenLimits']> & { monthlyTokenLimit?: unknown };
    };

    const technologyPlatform = {
      ctrmPlatform: ConfigureController.sanitizeString(
        candidate.technologyPlatform?.ctrmPlatform,
        fallback.technologyPlatform.ctrmPlatform
      ),
      ctrmVersion: ConfigureController.sanitizeString(
        candidate.technologyPlatform?.ctrmVersion,
        fallback.technologyPlatform.ctrmVersion
      )
    };

    const tokenLimits = {
      sessionTokenLimit: ConfigureController.sanitizeNonNegativeInteger(
        candidate.tokenLimits?.sessionTokenLimit ?? candidate.tokenLimits?.monthlyTokenLimit
      ),
      workItemTokenLimit: ConfigureController.sanitizeNonNegativeInteger(
        candidate.tokenLimits?.workItemTokenLimit
      )
    };

    const processSetup = {
      humanLoopEnabled:
        typeof candidate.processSetup?.humanLoopEnabled === 'boolean'
          ? candidate.processSetup.humanLoopEnabled
          : fallback.processSetup.humanLoopEnabled,
      skipUserApproval:
        typeof candidate.processSetup?.skipUserApproval === 'boolean'
          ? candidate.processSetup.skipUserApproval
          : fallback.processSetup.skipUserApproval,
      bugWorkflowShellTimeoutSeconds: ConfigureController.sanitizePositiveInteger(
        (candidate.processSetup as Partial<ConfigureState['processSetup']> & { workflowShellTimeoutSeconds?: unknown })?.bugWorkflowShellTimeoutSeconds
        ?? (candidate.processSetup as { workflowShellTimeoutSeconds?: unknown })?.workflowShellTimeoutSeconds
      ) ?? fallback.processSetup.bugWorkflowShellTimeoutSeconds,
      featureWorkflowShellTimeoutSeconds: ConfigureController.sanitizePositiveInteger(
        (candidate.processSetup as Partial<ConfigureState['processSetup']> & { workflowShellTimeoutSeconds?: unknown })?.featureWorkflowShellTimeoutSeconds
        ?? (candidate.processSetup as { workflowShellTimeoutSeconds?: unknown })?.workflowShellTimeoutSeconds
      ) ?? fallback.processSetup.featureWorkflowShellTimeoutSeconds
    };

    const rawPrompts = candidate.agentPlatform?.agentPrompts;
    const agentPrompts = {
      ...DEFAULT_AGENT_PROMPTS,
      ...(rawPrompts && typeof rawPrompts === 'object'
        ? Object.fromEntries(
            Object.entries(rawPrompts)
              .filter(([agentName, prompt]) => typeof agentName === 'string' && typeof prompt === 'string')
              .map(([agentName, prompt]) => [agentName.trim(), prompt.trim()] as const)
              .filter(([agentName, prompt]) => agentName.length > 0 && prompt.length > 0)
          )
        : {})
    };

    const lastUpdated =
      typeof candidate.lastUpdated === 'string' && candidate.lastUpdated.trim().length > 0
        ? candidate.lastUpdated
        : fallback.lastUpdated;

    return {
      technologyPlatform,
      tokenLimits,
      processSetup,
      agentPlatform: {
        agentPrompts
      },
      lastUpdated
    };
  }

  private static sanitizePositiveInteger(value: unknown): number | null {
    const parsed = ConfigureController.sanitizeNonNegativeInteger(value);
    return parsed !== null && parsed > 0 ? parsed : null;
  }

  private static async updateWorkflowStepTimeouts(clonePath: string, timeouts: { bug: number; feature: number }): Promise<void> {
    for (const workflowId of ['bug', 'feature'] as const) {
      const timeoutSeconds = timeouts[workflowId];
      const workflowPath = path.join(clonePath, '.specify', 'workflows', workflowId, 'workflow.yml');
      let content: string;
      try {
        content = await fsPromises.readFile(workflowPath, 'utf8');
      } catch (error: any) {
        if (error?.code === 'ENOENT') continue;
        throw error;
      }

      const lines = content.split(/\r?\n/);
      const stepsLineIndex = lines.findIndex((line) => line.trim() === 'steps:');
      if (stepsLineIndex < 0) continue;

      for (let stepIndex = stepsLineIndex + 1; stepIndex < lines.length; stepIndex += 1) {
        const stepHeader = lines[stepIndex].match(/^(\s*)-\s+id:\s*.+$/);
        if (!stepHeader) continue;

        const stepIndentLength = stepHeader[1].length;
        let stepEnd = stepIndex + 1;
        while (stepEnd < lines.length) {
          const nextStepHeader = lines[stepEnd].match(/^(\s*)-\s+id:\s*.+$/);
          if (nextStepHeader && nextStepHeader[1].length === stepIndentLength) break;
          stepEnd += 1;
        }

        const typeIndex = lines.findIndex((line, lineIndex) => {
          if (lineIndex <= stepIndex || lineIndex >= stepEnd) return false;
          const match = line.match(/^(\s*)type:\s*(shell|command)\s*$/);
          return match !== null && match[1].length === stepIndentLength + 2;
        });
        if (typeIndex < 0) {
          stepIndex = stepEnd - 1;
          continue;
        }

        const typeIndentation = lines[typeIndex].match(/^\s*/)?.[0] ?? '';
        const timeoutIndexes: number[] = [];
        for (let lineIndex = stepIndex + 1; lineIndex < stepEnd; lineIndex += 1) {
          const indentation = lines[lineIndex].match(/^\s*/)?.[0] ?? '';
          if (indentation.length === typeIndentation.length && /^timeout:\s*/.test(lines[lineIndex].slice(indentation.length))) {
            timeoutIndexes.push(lineIndex);
          }
        }

        if (timeoutIndexes.length > 0) {
          lines[timeoutIndexes[0]] = `${typeIndentation}timeout: ${timeoutSeconds}`;
          for (const duplicateIndex of timeoutIndexes.slice(1).reverse()) {
            lines.splice(duplicateIndex, 1);
            stepEnd -= 1;
          }
        } else {
          lines.splice(typeIndex + 1, 0, `${typeIndentation}timeout: ${timeoutSeconds}`);
          stepEnd += 1;
        }

        stepIndex = stepEnd - 1;
      }

      await fsPromises.writeFile(workflowPath, lines.join('\n'), 'utf8');
    }
  }

  private static async readWorkflowStepTimeouts(clonePath: string, fallback: ConfigureState['processSetup']): Promise<{ bug: number; feature: number }> {
    const timeouts = { bug: fallback.bugWorkflowShellTimeoutSeconds, feature: fallback.featureWorkflowShellTimeoutSeconds };
    if (!clonePath) return timeouts;

    for (const workflowId of ['bug', 'feature'] as const) {
      try {
        const workflowPath = path.join(clonePath, '.specify', 'workflows', workflowId, 'workflow.yml');
        const content = await fsPromises.readFile(workflowPath, 'utf8');
        const match = content.match(/^\s+timeout:\s*(\d+)\s*$/m);
        const timeout = ConfigureController.sanitizePositiveInteger(match?.[1]);
        if (timeout !== null) timeouts[workflowId] = timeout;
      } catch (error: any) {
        if (error?.code !== 'ENOENT') throw error;
      }
    }

    return timeouts;
  }

  private static async readState(): Promise<ConfigureState> {
    const filePath = ConfigureController.getConfigureConfigPath();

    try {
      const raw = await fsPromises.readFile(filePath, 'utf8');
      return ConfigureController.sanitizeState(JSON.parse(raw) as unknown);
    } catch (error: any) {
      if (error?.code === 'ENOENT') {
        return ConfigureController.createDefaultState();
      }

      throw error;
    }
  }

  private static async writeState(nextState: ConfigureState): Promise<ConfigureState> {
    const filePath = ConfigureController.getConfigureConfigPath();
    const persistedState: ConfigureState = {
      ...nextState,
      lastUpdated: new Date().toISOString()
    };

    await fsPromises.mkdir(path.dirname(filePath), { recursive: true });
    await fsPromises.writeFile(filePath, `${JSON.stringify(persistedState, null, 2)}\n`, 'utf8');

    return persistedState;
  }

  private static jsonError(res: Response, statusCode: number, error: string, details?: string): void {
    res.status(statusCode).json({
      ok: false,
      error,
      ...(details ? { details } : {})
    });
  }

  private static async withState(
    res: Response,
    action: (state: ConfigureState) => Promise<void>
  ): Promise<void> {
    try {
      const state = await ConfigureController.readState();
      await action(state);
    } catch (error: any) {
      ConfigureController.jsonError(
        res,
        500,
        'Failed to process configure settings.',
        error?.message || String(error)
      );
    }
  }

  public static create() {
    return {
      getConfigureState: async (_req: Request, res: Response): Promise<void> => {
        await ConfigureController.withState(res, async (state) => {
          const onboarding = await ConfigureController.readJsonFile<OnboardingConfig>(ConfigureController.getOnboardingConfigPath());
          const clonePath = ConfigureController.sanitizeString(onboarding?.clonePath, '');
          const workflowTimeouts = await ConfigureController.readWorkflowStepTimeouts(clonePath, state.processSetup);
          const configureState: ConfigureState = {
            ...state,
            processSetup: {
              ...state.processSetup,
              bugWorkflowShellTimeoutSeconds: workflowTimeouts.bug,
              featureWorkflowShellTimeoutSeconds: workflowTimeouts.feature
            }
          };
          res.status(200).json({
            ok: true,
            configure: configureState
          });
        });
      },

      upsertTechnologyPlatform: async (req: Request, res: Response): Promise<void> => {
        const payload = req.body as {
          ctrmPlatform?: string;
          ctrmVersion?: string;
        };

        const ctrmPlatform = ConfigureController.sanitizeString(payload.ctrmPlatform);
        const ctrmVersion = ConfigureController.sanitizeString(payload.ctrmVersion);

        if (!ctrmPlatform || !ctrmVersion) {
          ConfigureController.jsonError(res, 400, 'ctrmPlatform and ctrmVersion are required.');
          return;
        }

        await ConfigureController.withState(res, async (state) => {
          const savedState = await ConfigureController.writeState({
            ...state,
            technologyPlatform: {
              ctrmPlatform,
              ctrmVersion
            }
          });

          res.status(200).json({
            ok: true,
            technologyPlatform: savedState.technologyPlatform,
            lastUpdated: savedState.lastUpdated
          });
        });
      },

      upsertTokenLimits: async (req: Request, res: Response): Promise<void> => {
        const payload = req.body as {
          sessionTokenLimit?: number | string;
          workItemTokenLimit?: number | string;
        };

        const sessionTokenLimit = ConfigureController.sanitizeNonNegativeInteger(payload.sessionTokenLimit);
        const workItemTokenLimit = ConfigureController.sanitizeNonNegativeInteger(payload.workItemTokenLimit);

        if (sessionTokenLimit === null || workItemTokenLimit === null) {
          ConfigureController.jsonError(
            res,
            400,
            'sessionTokenLimit and workItemTokenLimit must be non-negative integers.'
          );
          return;
        }

        await ConfigureController.withState(res, async (state) => {
          const savedState = await ConfigureController.writeState({
            ...state,
            tokenLimits: {
              sessionTokenLimit,
              workItemTokenLimit
            }
          });

          res.status(200).json({
            ok: true,
            tokenLimits: savedState.tokenLimits,
            lastUpdated: savedState.lastUpdated
          });
        });
      },

      upsertProcessSetup: async (req: Request, res: Response): Promise<void> => {
        const payload = req.body as {
          humanLoopEnabled?: boolean;
          skipUserApproval?: boolean;
          bugWorkflowShellTimeoutSeconds?: number | string;
          featureWorkflowShellTimeoutSeconds?: number | string;
        };

        const bugWorkflowShellTimeoutSeconds = ConfigureController.sanitizePositiveInteger(payload.bugWorkflowShellTimeoutSeconds);
        const featureWorkflowShellTimeoutSeconds = ConfigureController.sanitizePositiveInteger(payload.featureWorkflowShellTimeoutSeconds);
        if (typeof payload.humanLoopEnabled !== 'boolean' || typeof payload.skipUserApproval !== 'boolean' || bugWorkflowShellTimeoutSeconds === null || featureWorkflowShellTimeoutSeconds === null) {
          ConfigureController.jsonError(
            res,
            400,
            'humanLoopEnabled and skipUserApproval are required booleans; workflow timeouts must be positive integers.'
          );
          return;
        }

        await ConfigureController.withState(res, async (state) => {
          const savedState = await ConfigureController.writeState({
            ...state,
            processSetup: {
              humanLoopEnabled: payload.humanLoopEnabled as boolean,
              skipUserApproval: payload.skipUserApproval as boolean,
              bugWorkflowShellTimeoutSeconds,
              featureWorkflowShellTimeoutSeconds
            }
          });

          const onboarding = await ConfigureController.readJsonFile<OnboardingConfig>(ConfigureController.getOnboardingConfigPath());
          const clonePath = ConfigureController.sanitizeString(onboarding?.clonePath, '');
          if (clonePath) {
            await ConfigureController.updateWorkflowStepTimeouts(clonePath, {
              bug: bugWorkflowShellTimeoutSeconds,
              feature: featureWorkflowShellTimeoutSeconds
            });
          }

          res.status(200).json({
            ok: true,
            processSetup: savedState.processSetup,
            lastUpdated: savedState.lastUpdated
          });
        });
      },

      upsertAgentPrompt: async (req: Request, res: Response): Promise<void> => {
        const payload = req.body as {
          agentName?: string;
          prompt?: string;
        };

        const agentName = ConfigureController.sanitizeString(payload.agentName);
        const prompt = ConfigureController.sanitizeString(payload.prompt);

        if (!agentName || !prompt) {
          ConfigureController.jsonError(res, 400, 'agentName and prompt are required.');
          return;
        }

        await ConfigureController.withState(res, async (state) => {
          const savedState = await ConfigureController.writeState({
            ...state,
            agentPlatform: {
              ...state.agentPlatform,
              agentPrompts: {
                ...state.agentPlatform.agentPrompts,
                [agentName]: prompt
              }
            }
          });

          res.status(200).json({
            ok: true,
            agentName,
            prompt: savedState.agentPlatform.agentPrompts[agentName],
            agentPlatform: savedState.agentPlatform,
            lastUpdated: savedState.lastUpdated
          });
        });
      },

      getRepoAgentPrompts: async (_req: Request, res: Response): Promise<void> => {
        try {
          const promptRegistry = await ConfigureController.readAgentPromptRegistryFromCloneRepo();

          res.status(200).json({
            ok: true,
            prompts: promptRegistry.prompts,
            sourcePath: promptRegistry.sourcePath,
            clonePath: promptRegistry.clonePath
          });
        } catch (error: any) {
          ConfigureController.jsonError(
            res,
            500,
            'Failed to load agent prompts from cloned repository.',
            error?.message || String(error)
          );
        }
      },

      upsertRepoAgentPrompt: async (req: Request, res: Response): Promise<void> => {
        const payload = req.body as {
          agentName?: string;
          prompt?: string;
        };

        const agentName = ConfigureController.sanitizeString(payload.agentName);
        const prompt = typeof payload.prompt === 'string' ? payload.prompt : '';

        if (!agentName || !prompt.trim()) {
          ConfigureController.jsonError(res, 400, 'agentName and prompt are required.');
          return;
        }

        try {
          const updatedPromptRegistry = await ConfigureController.saveAgentPromptInCloneRepo(agentName, prompt);

          res.status(200).json({
            ok: true,
            agentName,
            prompts: updatedPromptRegistry.prompts,
            sourcePath: updatedPromptRegistry.sourcePath,
            clonePath: updatedPromptRegistry.clonePath,
            savedRelativePath: updatedPromptRegistry.savedRelativePath
          });
        } catch (error: any) {
          ConfigureController.jsonError(
            res,
            500,
            'Failed to save agent prompt to cloned repository.',
            error?.message || String(error)
          );
        }
      },

      getTemplateRegistry: async (_req: Request, res: Response): Promise<void> => {
        try {
          const templateRegistry = await ConfigureController.readTemplateRegistryFromCloneRepo();

          res.status(200).json({
            ok: true,
            templates: templateRegistry.templates,
            sourcePath: templateRegistry.sourcePath,
            clonePath: templateRegistry.clonePath
          });
        } catch (error: any) {
          ConfigureController.jsonError(
            res,
            500,
            'Failed to load templates from cloned repository.',
            error?.message || String(error)
          );
        }
      },

      getGitConfiguration: async (_req: Request, res: Response): Promise<void> => {
        try {
          res.status(200).json({ ok: true, gitConfiguration: await ConfigureController.readGitConfiguration() });
        } catch (error: any) {
          ConfigureController.jsonError(
            res,
            500,
            'Failed to load Git configuration from cloned repository.',
            error?.message || String(error)
          );
        }
      },

      updateGitConfiguration: async (req: Request, res: Response): Promise<void> => {
        const payload = req.body as {
          branchNumbering?: unknown;
          branchPrefix?: unknown;
          initCommitMessage?: unknown;
          commitStyle?: unknown;
          autoCommitMessages?: unknown;
        };

        const branchNumbering = String(payload.branchNumbering ?? '');
        const branchPrefix = String(payload.branchPrefix ?? '');
        const initCommitMessage = String(payload.initCommitMessage ?? '');
        const commitStyle = String(payload.commitStyle ?? '');
        if (branchNumbering !== 'sequential' && branchNumbering !== 'timestamp') {
          ConfigureController.jsonError(res, 400, 'branchNumbering must be sequential or timestamp.');
          return;
        }
        if (commitStyle !== 'fixed' && commitStyle !== 'conventional') {
          ConfigureController.jsonError(res, 400, 'commitStyle must be fixed or conventional.');
          return;
        }
        if (typeof payload.autoCommitMessages !== 'object' || payload.autoCommitMessages === null || Array.isArray(payload.autoCommitMessages)) {
          ConfigureController.jsonError(res, 400, 'autoCommitMessages must be an object.');
          return;
        }

        try {
          const current = await ConfigureController.readGitConfiguration();
          if (!current.sourcePath) {
            ConfigureController.jsonError(res, 400, 'A cloned repository is required before saving Git configuration.');
            return;
          }

          const autoCommitMessages = Object.fromEntries(
            Object.entries(payload.autoCommitMessages as Record<string, unknown>)
              .filter(([key, value]) => Object.prototype.hasOwnProperty.call(current.autoCommitMessages, key) && typeof value === 'string')
              .map(([key, value]) => [key, String(value)])
          );
          const content = await fsPromises.readFile(current.sourcePath, 'utf8');
          await fsPromises.writeFile(current.sourcePath, ConfigureController.updateGitConfiguration(content, {
            branchNumbering,
            branchPrefix,
            initCommitMessage,
            commitStyle,
            autoCommitMessages: { ...current.autoCommitMessages, ...autoCommitMessages }
          }), 'utf8');

          res.status(200).json({ ok: true, gitConfiguration: await ConfigureController.readGitConfiguration() });
        } catch (error: any) {
          ConfigureController.jsonError(res, 500, 'Failed to save Git configuration.', error?.message || String(error));
        }
      },

      getConfigFile: (_req: Request, res: Response): void => {
        res.status(200).json({
          ok: true,
          path: ConfigureController.getConfigureConfigPath()
        });
      },

      getAccountQuota: async (_req: Request, res: Response): Promise<void> => {
        try {
          const onboarding = await ConfigureController.readJsonFile<OnboardingConfig>(
            ConfigureController.getOnboardingConfigPath()
          );
          const gitHubToken = String(onboarding?.agenticFrameworkPat ?? '').trim();

          if (!gitHubToken) {
            ConfigureController.jsonError(res, 400, 'Agent framework PAT is not configured.');
            return;
          }

          const quotaSnapshots = await ConfigureController.sessionService.getAccountQuota(gitHubToken);

          res.status(200).json({
            ok: true,
            quotaSnapshots
          });
        } catch (error: any) {
          ConfigureController.jsonError(
            res,
            500,
            'Failed to load account quota.',
            error?.message || String(error)
          );
        }
      }
    };
  }
}
