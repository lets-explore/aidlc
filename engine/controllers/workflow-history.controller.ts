import { Request, Response } from 'express';
import { promises as fsPromises } from 'fs';
import { createHash } from 'crypto';
import os from 'os';
import path from 'path';
import { CommandHelperService } from '../services/command-helper.service';

type WorkflowState = {
  run_id?: unknown;
  workflow_id?: unknown;
  status?: unknown;
  current_step_id?: unknown;
  step_results?: unknown;
  error?: unknown;
  created_at?: unknown;
  updated_at?: unknown;
  [key: string]: unknown;
};

type WorkflowInputs = {
  spec?: unknown;
  slug?: unknown;
  inputs?: {
    spec?: unknown;
    slug?: unknown;
  };
};

type RecentWorkflowRun = {
  runId: string;
  status: string;
  workflowId: string;
  startDate: string | null;
  lastUpdatedOn: string | null;
  inputs: { spec: string | null };
};

type WorkflowRunSummary = {
  runId: string;
  status: string;
  workflowId: string;
  branchName: string | null;
  artifactRoot: string | null;
  currentStepId: string | null;
  gateMessage: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  error: string | null;
};

type WorkflowLogEntry = {
  event: string | null;
  stepId: string | null;
  type: string | null;
  status: string | null;
  timestamp: string | null;
};

type WorkflowBranchMetadata = {
  workflowId?: unknown;
  branchName?: unknown;
  artifactRoot?: unknown;
};

type WorkflowArtifact = {
  name: string;
  path: string;
};

type WorkflowSearchMatch = {
  kind: 'feature' | 'quick-feature' | 'bug';
  workflowId: string;
  slug: string | null;
  runId: string | null;
  label: string;
  updatedAt: string | null;
};

export type WorkflowClarification = {
  id: string;
  lineNumber?: number;
  source: 'artifact' | 'clarify-log' | 'plan-log';
  artifactPath: string;
  artifactName: string;
  question: string;
  prompt?: string;
};

export type WorkflowClarificationAnswer = {
  questionId: string;
  answer: string;
};

export class WorkflowHistoryController {
  private static readonly commandHelperService = new CommandHelperService();

  private static getOnboardingConfigPath(): string {
    return path.join(os.homedir(), '.spadd', '.configs', 'onboarding-config.json');
  }

  private static async getClonePath(): Promise<string> {
    const raw = await fsPromises.readFile(WorkflowHistoryController.getOnboardingConfigPath(), 'utf8');
    const config = JSON.parse(raw) as { clonePath?: unknown; clonedRepoPath?: unknown };
    const clonePath = String(config.clonedRepoPath ?? config.clonePath ?? '').trim();

    if (!clonePath) {
      const error = new Error('Cloned repository path is not configured.') as Error & { code?: string };
      error.code = 'ENOENT';
      throw error;
    }

    return clonePath;
  }

  private static async getRunsPath(): Promise<string> {
    return path.join(await WorkflowHistoryController.getClonePath(), '.specify', 'workflows', 'runs');
  }

  private static normalizeState(raw: unknown): WorkflowState {
    return raw && typeof raw === 'object' ? raw as WorkflowState : {};
  }

  private static readJsonIfPresent<T>(filePath: string): Promise<T | null> {
    return fsPromises.readFile(filePath, 'utf8')
      .then((raw) => JSON.parse(raw) as T)
      .catch((error: NodeJS.ErrnoException) => {
        if (error.code === 'ENOENT') {
          return null;
        }

        throw error;
      });
  }

  private static toStringOrNull(value: unknown): string | null {
    const normalized = String(value ?? '').trim();
    return normalized || null;
  }

  private static async readRunLog(runPath: string): Promise<WorkflowLogEntry[]> {
    const logPath = path.join(runPath, 'log.jsonl');
    const raw = await fsPromises.readFile(logPath, 'utf8').catch((error: NodeJS.ErrnoException) => {
      if (error.code === 'ENOENT') {
        return '';
      }

      throw error;
    });

    return raw.split(/\r?\n/).flatMap((line) => {
      if (!line.trim()) {
        return [];
      }

      try {
        const entry = JSON.parse(line) as Record<string, unknown>;
        return [{
          event: WorkflowHistoryController.toStringOrNull(entry.event),
          stepId: WorkflowHistoryController.toStringOrNull(entry.step_id),
          type: WorkflowHistoryController.toStringOrNull(entry.type),
          status: WorkflowHistoryController.toStringOrNull(entry.status),
          timestamp: WorkflowHistoryController.toStringOrNull(entry.timestamp)
        }];
      } catch {
        return [];
      }
    });
  }

  private static getSlug(spec: string | null, inputs: WorkflowInputs | null): string | null {
    const explicitSlug = WorkflowHistoryController.toStringOrNull(inputs?.inputs?.slug ?? inputs?.slug);
    if (explicitSlug) return explicitSlug;

    const match = String(spec || '').match(/(?:^|\|\s*)slug=([^|]+)/i);
    return WorkflowHistoryController.toStringOrNull(match?.[1]);
  }

  private static async getFeatureArtifactRoot(clonePath: string, runId: string): Promise<string | null> {
    if (!/^[A-Za-z0-9_-]+$/.test(runId)) return null;

    const specsPath = path.resolve(clonePath, 'specs');
    const entries = await fsPromises.readdir(specsPath, { withFileTypes: true }).catch((error: NodeJS.ErrnoException) => {
      if (error.code === 'ENOENT') return [];
      throw error;
    });
    const featureDirectories = entries.filter((entry) => entry.isDirectory());
    const matchingDirectories: typeof featureDirectories = [];
    for (const entry of featureDirectories) {
      const processLog = await fsPromises.readFile(path.join(specsPath, entry.name, 'workflow-process.log'), 'utf8').catch((error: NodeJS.ErrnoException) => {
        if (error.code === 'ENOENT') return '';
        throw error;
      });
      if (processLog.split(/\r?\n/).some((line) => line.trim() === `run_id=${runId}`)) {
        matchingDirectories.push(entry);
      }
    }

    if (matchingDirectories.length !== 1) return null;
    return path.join(specsPath, matchingDirectories[0].name);
  }

  private static async getFeatureArtifactRootFromBranch(clonePath: string, branchName: string, runId: string): Promise<string | null> {
    if (!WorkflowHistoryController.isSafeGitBranchName(branchName) || !/^[A-Za-z0-9_-]+$/.test(runId)) return null;
    const tree = await WorkflowHistoryController.commandHelperService.runCommand(
      'git',
      ['ls-tree', '-r', '--name-only', branchName, '--', 'specs'],
      clonePath,
      { shell: false, maxOutputChars: 200000 }
    );
    if (!tree.ok) return null;

    const featureRoots = new Set<string>();
    for (const entry of String(tree.stdout || '').split(/\r?\n/)) {
      const match = entry.trim().match(/^specs\/([^/]+)\/workflow-process\.log$/);
      if (match) featureRoots.add(`specs/${match[1]}`);
    }

    const matchingRoots: string[] = [];
    for (const featureRoot of featureRoots) {
      const processLog = await WorkflowHistoryController.commandHelperService.runCommand(
        'git',
        ['show', `${branchName}:${featureRoot}/workflow-process.log`],
        clonePath,
        { shell: false, maxOutputChars: 200000 }
      );
      if (processLog.ok && String(processLog.stdout || '').split(/\r?\n/).some((line) => line.trim() === `run_id=${runId}`)) {
        matchingRoots.push(featureRoot);
      }
    }

    return matchingRoots.length === 1 ? matchingRoots[0] : null;
  }

  private static async getCurrentFeatureArtifactRoot(clonePath: string): Promise<string | null> {
    try {
      const featureJsonPath = path.join(clonePath, '.specify', 'feature.json');
      const feature = JSON.parse(await fsPromises.readFile(featureJsonPath, 'utf8')) as { feature_directory?: unknown };
      const featureDirectory = String(feature.feature_directory ?? '').trim();
      const specsPath = path.resolve(clonePath, 'specs');
      const resolvedFeatureDirectory = path.resolve(clonePath, featureDirectory);
      return featureDirectory && resolvedFeatureDirectory.startsWith(`${specsPath}${path.sep}`)
        ? resolvedFeatureDirectory
        : null;
    } catch {
      return null;
    }
  }

  private static normalizeGitPath(value: string): string | null {
    const normalized = value.replace(/\\/g, '/');
    if (!normalized || normalized.startsWith('/') || /^[A-Za-z]:/.test(normalized)) return null;
    const segments = normalized.split('/');
    if (segments.some((segment) => !segment || segment === '.' || segment === '..')) return null;
    return segments.join('/');
  }

  private static isSafeGitBranchName(value: string | null): value is string {
    return Boolean(value && /^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(value) && !value.includes('..') && !value.includes('//'));
  }

  private static async readGitArtifacts(
    clonePath: string,
    branchName: string | null,
    artifactRoot: string | null,
    artifactBase: string
  ): Promise<WorkflowArtifact[]> {
    const normalizedRoot = artifactRoot ? WorkflowHistoryController.normalizeGitPath(artifactRoot) : null;
    const normalizedBase = WorkflowHistoryController.normalizeGitPath(artifactBase);
    if (!WorkflowHistoryController.isSafeGitBranchName(branchName) || !normalizedRoot || !normalizedBase
      || !normalizedRoot.startsWith(`${normalizedBase}/`)) return [];

    const result = await WorkflowHistoryController.commandHelperService.runCommand(
      'git',
      ['ls-tree', '-r', '--name-only', branchName, '--', normalizedRoot],
      clonePath,
      { shell: false, maxOutputChars: 200000 }
    );
    if (!result.ok) return [];

    const basePrefix = `${normalizedBase}/`;
    const rootPrefix = `${normalizedRoot}/`;
    return String(result.stdout || '').split(/\r?\n/)
      .map((entryPath) => entryPath.trim())
      .filter((entryPath) => entryPath.startsWith(rootPrefix)
        && (entryPath.toLowerCase().endsWith('.md') || entryPath.toLowerCase().endsWith('.log')))
      .map((entryPath) => ({
        name: path.posix.basename(entryPath),
        path: entryPath.slice(basePrefix.length)
      }))
      .sort((left, right) => left.path.localeCompare(right.path, undefined, { numeric: true, sensitivity: 'base' }));
  }

  private static async readLocalArtifacts(root: string | null): Promise<WorkflowArtifact[]> {
    if (!root) return [];
    const normalizedBase = path.dirname(root);
    const artifactPaths: Array<{ artifact: WorkflowArtifact; modifiedAt: number }> = [];
    const collect = async (directory: string): Promise<void> => {
      const entries = await fsPromises.readdir(directory, { withFileTypes: true }).catch((error: NodeJS.ErrnoException) => {
        if (error.code === 'ENOENT') return [];
        throw error;
      });
      for (const entry of entries) {
        const entryPath = path.join(directory, entry.name);
        if (entry.isDirectory()) {
          await collect(entryPath);
        } else if (entry.isFile() && (entry.name.toLowerCase().endsWith('.md') || entry.name.toLowerCase().endsWith('.log'))) {
          const stats = await fsPromises.stat(entryPath);
          artifactPaths.push({
            artifact: { name: entry.name, path: path.relative(normalizedBase, entryPath).replace(/\\/g, '/') },
            modifiedAt: stats.mtimeMs
          });
        }
      }
    };

    await collect(root);
    return artifactPaths
      .sort((left, right) => left.modifiedAt - right.modifiedAt || left.artifact.path.localeCompare(right.artifact.path))
      .map((entry) => entry.artifact);
  }

  private static async readBugArtifacts(
    clonePath: string,
    workflowId: string,
    slug: string | null,
    runId: string,
    status: string,
    branchName: string | null,
    artifactRoot: string | null
  ): Promise<WorkflowArtifact[]> {
    const isTerminal = ['completed', 'failed', 'aborted'].includes(status.toLowerCase());
    const isFeatureWorkflow = workflowId === 'feature' || workflowId === 'quick-feature';
    if (!isFeatureWorkflow && workflowId !== 'bug') return [];

    const artifactBase = isFeatureWorkflow ? 'specs' : '.specify/bugs';
    if (isTerminal) {
      let terminalRoot = artifactRoot;
      if (!terminalRoot && workflowId === 'bug' && slug && /^[a-z0-9][a-z0-9-]*$/.test(slug)) {
        terminalRoot = `.specify/bugs/${slug}`;
      }
      if (!terminalRoot && isFeatureWorkflow && branchName) {
        terminalRoot = await WorkflowHistoryController.getFeatureArtifactRootFromBranch(clonePath, branchName, runId);
      }
      return WorkflowHistoryController.readGitArtifacts(clonePath, branchName, terminalRoot, artifactBase);
    }

    if (isFeatureWorkflow) {
      const localFeatureRoot = await WorkflowHistoryController.getFeatureArtifactRoot(clonePath, runId)
        || await WorkflowHistoryController.getCurrentFeatureArtifactRoot(clonePath);
      return WorkflowHistoryController.readLocalArtifacts(localFeatureRoot);
    }

    if (!slug || !/^[a-z0-9][a-z0-9-]*$/.test(slug)) return [];
    return WorkflowHistoryController.readLocalArtifacts(
      path.join(clonePath, '.specify', 'bugs', slug)
    );
  }

  private static buildPullRequestUrl(remoteUrl: string, branchName: string): string | null {
    const normalizedBranchName = branchName.replace(/^refs\/heads\//, '');
    const branch = encodeURIComponent(normalizedBranchName);
    const azureMatch = remoteUrl.match(/^https:\/\/[^@/]+@dev\.azure\.com\/([^/]+)\/([^/]+)\/_git\/([^/]+)$/i)
      || remoteUrl.match(/^https:\/\/dev\.azure\.com\/([^/]+)\/([^/]+)\/_git\/([^/]+)$/i);
    if (azureMatch) {
      return `https://dev.azure.com/${azureMatch[1]}/${azureMatch[2]}/_git/${azureMatch[3]}/pullrequestcreate?sourceRef=refs%2Fheads%2F${branch}`;
    }

    const githubMatch = remoteUrl.match(/^https:\/\/github\.com\/([^/]+)\/([^/.]+)(?:\.git)?$/i);
    return githubMatch ? `https://github.com/${githubMatch[1]}/${githubMatch[2]}/compare/${branch}?expand=1` : null;
  }

  private static async readGitDeliverables(clonePath: string, branchNameOverride?: string | null): Promise<{ branchName: string | null; pullRequestUrl: string | null }> {
    const branchResult = typeof branchNameOverride === 'undefined'
      ? await WorkflowHistoryController.commandHelperService.runCommand('git', ['branch', '--show-current'], clonePath)
      : null;
    const remoteResult = await WorkflowHistoryController.commandHelperService.runCommand('git', ['remote', 'get-url', 'origin'], clonePath);
    const branchName = typeof branchNameOverride === 'undefined'
      ? WorkflowHistoryController.toStringOrNull(branchResult?.stdout)
      : WorkflowHistoryController.toStringOrNull(branchNameOverride);
    const remoteUrl = WorkflowHistoryController.toStringOrNull(remoteResult.stdout);
    return {
      branchName,
      pullRequestUrl: branchName && remoteUrl ? WorkflowHistoryController.buildPullRequestUrl(remoteUrl, branchName) : null
    };
  }

  private static async readRunSummary(runsPath: string, runId: string): Promise<{ summary: WorkflowRunSummary; spec: string | null; slug: string | null }> {
    const runPath = path.join(runsPath, runId);
    const state = WorkflowHistoryController.normalizeState(
      await WorkflowHistoryController.readJsonIfPresent<WorkflowState>(path.join(runPath, 'state.json'))
    );

    if (!state.status && !state.run_id) {
      const error = new Error('Workflow run state was not found.') as Error & { code?: string };
      error.code = 'ENOENT';
      throw error;
    }

    const inputs = await WorkflowHistoryController.readJsonIfPresent<WorkflowInputs>(path.join(runPath, 'inputs.json'));
    const branchMetadata = await WorkflowHistoryController.readJsonIfPresent<WorkflowBranchMetadata>(path.join(runPath, 'branch.json'));
    const spec = WorkflowHistoryController.toStringOrNull(inputs?.inputs?.spec ?? inputs?.spec);
    const currentStepId = WorkflowHistoryController.toStringOrNull(state.current_step_id);
    const stepResults = state.step_results && typeof state.step_results === 'object'
      ? state.step_results as Record<string, unknown>
      : {};
    const currentStepResult = currentStepId ? stepResults[currentStepId] : null;
    const currentStepOutput = currentStepResult && typeof currentStepResult === 'object'
      ? (currentStepResult as Record<string, unknown>).output
      : null;
    const gateMessage = String(state.status ?? '').toLowerCase() === 'paused'
      && currentStepOutput && typeof currentStepOutput === 'object'
      ? WorkflowHistoryController.toStringOrNull((currentStepOutput as Record<string, unknown>).message)
      : null;
    const summary: WorkflowRunSummary = {
      runId: WorkflowHistoryController.toStringOrNull(state.run_id) || runId,
      status: WorkflowHistoryController.toStringOrNull(state.status) || 'unknown',
      workflowId: WorkflowHistoryController.toStringOrNull(state.workflow_id) || 'unknown',
      branchName: WorkflowHistoryController.toStringOrNull(branchMetadata?.branchName) || WorkflowHistoryController.getBranchNameFromState(state),
      artifactRoot: WorkflowHistoryController.toStringOrNull(branchMetadata?.artifactRoot),
      currentStepId,
      gateMessage,
      createdAt: WorkflowHistoryController.toStringOrNull(state.created_at),
      updatedAt: WorkflowHistoryController.toStringOrNull(state.updated_at),
      error: WorkflowHistoryController.toStringOrNull(state.error)
    };

    return {
      summary,
      spec,
      slug: WorkflowHistoryController.getSlug(spec, inputs)
    };
  }

  private static getBranchNameFromState(state: WorkflowState): string | null {
    const stepResults = state.step_results && typeof state.step_results === 'object'
      ? state.step_results as Record<string, unknown>
      : {};
    let branchName: string | null = null;
    for (const stepResult of Object.values(stepResults)) {
      if (!stepResult || typeof stepResult !== 'object') continue;
      const output = (stepResult as Record<string, unknown>).output;
      if (!output || typeof output !== 'object') continue;
      const stdout = String((output as Record<string, unknown>).stdout ?? '');
      for (const match of stdout.matchAll(/Pushed\s+([A-Za-z0-9][A-Za-z0-9._/-]*)\s+to\s+origin/gi)) {
        branchName = match[1];
      }
    }
    return branchName;
  }

  private static async getClarificationArtifactRoot(clonePath: string, workflowId: string, slug: string | null, runId: string): Promise<string | null> {
    if (workflowId === 'bug') {
      if (!slug || !/^[a-z0-9][a-z0-9-]*$/.test(slug)) return null;
      return path.join(clonePath, '.specify', 'bugs', slug);
    }

    if (workflowId !== 'feature' && workflowId !== 'quick-feature') return null;

    return await WorkflowHistoryController.getFeatureArtifactRoot(clonePath, runId)
      || WorkflowHistoryController.getCurrentFeatureArtifactRoot(clonePath);
  }

  private static async readOpenClarificationsFromArtifacts(artifactRoot: string): Promise<WorkflowClarification[]> {
    const questions: WorkflowClarification[] = [];
    const visit = async (directory: string): Promise<void> => {
      const entries = await fsPromises.readdir(directory, { withFileTypes: true }).catch((error: NodeJS.ErrnoException) => {
        if (error.code === 'ENOENT') return [];
        throw error;
      });

      for (const entry of entries) {
        const filePath = path.join(directory, entry.name);
        if (entry.isDirectory()) {
          await visit(filePath);
          continue;
        }
        if (!entry.isFile() || path.extname(entry.name).toLowerCase() !== '.md') continue;

        const content = await fsPromises.readFile(filePath, 'utf8');
        const lines = content.split(/\r?\n/);
        const artifactPath = path.relative(artifactRoot, filePath).replace(/\\/g, '/');
        lines.forEach((line, index) => {
          const match = line.match(/\[NEEDS CLARIFICATION:\s*([^\]]+)\]/i);
          const id = `${artifactPath}#${index + 1}`;
          if (!match || lines[index + 1]?.trim() === WorkflowHistoryController.getClarificationAnswerMarker()) return;
          questions.push({
            id,
            lineNumber: index + 1,
            source: 'artifact',
            artifactPath,
            artifactName: path.basename(filePath),
            question: match[1].trim()
          });
        });
      }
    };

    await visit(artifactRoot);
    return questions;
  }

  private static getWorkflowClarificationAnswerMarker(questionId: string): string {
    return `<!-- SPADD-WORKFLOW-CLARIFICATION-ANSWER:${questionId} -->`;
  }

  private static async readOpenClarificationsFromLogs(artifactRoot: string): Promise<WorkflowClarification[]> {
    const logPath = path.join(artifactRoot, 'workflow-process.log');
    let logContent: string;
    try {
      logContent = await fsPromises.readFile(logPath, 'utf8');
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
      throw error;
    }

    const questionTranscriptLines: Array<{ line: string; source: 'clarify-log' | 'plan-log' }> = [];
    const lines = logContent.split(/\r?\n/);
    let activeSkill: 'clarify-log' | 'plan-log' | null = null;
    let structuredStep: 'clarify-log' | 'plan-log' | null = null;
    let inStructuredStdout = false;
    for (let index = 0; index < lines.length; index += 1) {
      const line = lines[index];
      const skillMatch = line.match(/^\s*[●•]\s*skill\(speckit-(clarify|plan)\)/i);
      if (skillMatch) {
        activeSkill = skillMatch[1].toLowerCase() === 'clarify' ? 'clarify-log' : 'plan-log';
        structuredStep = null;
        inStructuredStdout = false;
        continue;
      }
      if (/^\s*[●•]\s*skill\(/.test(line) || line.trim() === '[workflow-state-output]') {
        activeSkill = null;
      }

      const stepMatch = line.trim().match(/^\[step=([^\]]+)\]$/i);
      if (stepMatch) {
        activeSkill = null;
        const stepId = stepMatch[1].toLowerCase();
        structuredStep = stepId === 'clarify' ? 'clarify-log' : stepId === 'plan' ? 'plan-log' : null;
        inStructuredStdout = false;
        continue;
      }
      if (line.trim() === '[stdout]' && structuredStep) {
        inStructuredStdout = true;
        continue;
      }
      if (line.trim() === '[stderr]') {
        inStructuredStdout = false;
        structuredStep = null;
        continue;
      }

      const source = inStructuredStdout ? structuredStep : activeSkill;
      if (source) questionTranscriptLines.push({ line, source });
    }

    const specPath = path.join(artifactRoot, 'spec.md');
    const specContent = await fsPromises.readFile(specPath, 'utf8').catch((error: NodeJS.ErrnoException) => {
      if (error.code === 'ENOENT') return '';
      throw error;
    });
    const answeredIds = new Set(
      [...specContent.matchAll(/<!-- SPADD-WORKFLOW-CLARIFICATION-ANSWER:([a-f0-9]{16}) -->/g)].map((match) => match[1])
    );
    const questionsByText = new Map<string, WorkflowClarification>();

    for (let index = 0; index < questionTranscriptLines.length; index += 1) {
      const { line, source } = questionTranscriptLines[index];
      const questionMatch = line.match(/^\s*(?:[-*]\s*)?(?:\d+[.)]\s*)?\*\*Question:\*\*\s*(.+\?)\s*(?:\([^)]+\))?\s*$/i);
      const needsClarificationMatch = line.match(/\[NEEDS CLARIFICATION:\s*([^\]]+)\]/i);
      const question = (questionMatch?.[1] ?? needsClarificationMatch?.[1])?.trim();
      if (!question) continue;

      const promptLines = [line];
      if (questionMatch) {
        let nextIndex = index + 1;
        for (; nextIndex < questionTranscriptLines.length; nextIndex += 1) {
          const next = questionTranscriptLines[nextIndex];
          if (next.source !== source
            || /^\s*(?:Changes\s+\+\d+\s+-\d+|AI Credits\b|Tokens\b|Resume\b)/i.test(next.line)
            || /^\s*(?:[-*]\s*)?(?:\d+[.)]\s*)?\*\*Question:\*\*/i.test(next.line)
            || /\[NEEDS CLARIFICATION:/i.test(next.line)) {
            break;
          }

          promptLines.push(next.line);
          if (/^\s*(?:You can reply|Reply with|Please answer)\b/i.test(next.line)) {
            nextIndex += 1;
            break;
          }
        }
        index = nextIndex - 1;
      }
      const prompt = promptLines.join('\n').trim();

      const normalizedQuestion = question.replace(/\s+/g, ' ').toLowerCase();
      if (!questionsByText.has(normalizedQuestion)) {
        const id = createHash('sha256').update(normalizedQuestion).digest('hex').slice(0, 16);
        questionsByText.set(normalizedQuestion, {
          id,
          source,
          artifactPath: 'spec.md',
          artifactName: source === 'clarify-log' ? 'Clarify step' : 'Plan step',
          question,
          prompt
        });
      }
    }

    return [...questionsByText.values()].filter((question) => !answeredIds.has(question.id));
  }

  private static getClarificationAnswerMarker(): string {
    return '<!-- SPADD-CLARIFICATION-ANSWER -->';
  }

  private static async appendFeatureClarificationAnswers(
    artifactRoot: string,
    questions: WorkflowClarification[],
    answersById: Map<string, string>
  ): Promise<void> {
    const specPath = path.resolve(artifactRoot, 'spec.md');
    if (!specPath.startsWith(`${path.resolve(artifactRoot)}${path.sep}`)) {
      throw new Error('Invalid feature specification path.');
    }

    let content: string;
    try {
      content = await fsPromises.readFile(specPath, 'utf8');
    } catch (error) {
      const missingSpec = new Error('Feature spec.md was not found; clarification answers were not saved.') as Error & { statusCode?: number };
      missingSpec.statusCode = (error as NodeJS.ErrnoException).code === 'ENOENT' ? 409 : 500;
      throw missingSpec;
    }

    const newline = content.includes('\r\n') ? '\r\n' : '\n';
    const lines = content.split(/\r?\n/);
    let sectionIndex = lines.findIndex((line) => /^##\s+Clarifications\s*$/i.test(line));
    if (sectionIndex < 0) {
      while (lines.length > 0 && !lines[lines.length - 1].trim()) lines.pop();
      if (lines.length > 0) lines.push('', '');
      lines.push('## Clarifications');
      sectionIndex = lines.length - 1;
    }

    let sectionEnd = lines.findIndex((line, index) => index > sectionIndex && /^##\s+/.test(line));
    if (sectionEnd < 0) sectionEnd = lines.length;

    const date = new Date().toISOString().slice(0, 10);
    const additions: string[] = [];
    for (const question of questions) {
      const answer = answersById.get(question.id);
      if (!answer) continue;
      const prompt = question.prompt?.trim() || `**Question:** ${question.question}`;
      const answerLines = answer.split(/\r?\n/);
      additions.push(
        ...prompt.split(/\r?\n/),
        '',
        '**User response:**',
        ...answerLines,
        WorkflowHistoryController.getWorkflowClarificationAnswerMarker(question.id),
        ''
      );
    }
    if (additions.length === 0) return;

    let sessionIndex = -1;
    for (let index = sectionIndex + 1; index < sectionEnd; index += 1) {
      if (lines[index].trim() === `### Session ${date}`) sessionIndex = index;
    }

    let insertIndex: number;
    if (sessionIndex < 0) {
      const sessionPrefix = sectionEnd > sectionIndex + 1 && lines[sectionEnd - 1]?.trim() ? [''] : [];
      sessionPrefix.push(`### Session ${date}`, '');
      lines.splice(sectionEnd, 0, ...sessionPrefix);
      insertIndex = sectionEnd + sessionPrefix.length;
    } else {
      insertIndex = sectionEnd;
      for (let index = sessionIndex + 1; index < sectionEnd; index += 1) {
        if (/^#{1,3}\s+/.test(lines[index])) {
          insertIndex = index;
          break;
        }
      }
    }

    if (insertIndex > 0 && lines[insertIndex - 1]?.trim()) {
      lines.splice(insertIndex, 0, '');
      insertIndex += 1;
    }
    lines.splice(insertIndex, 0, ...additions);
    await fsPromises.writeFile(specPath, lines.join(newline), 'utf8');
  }

  public static async applyClarificationAnswers(
    runId: string,
    workflowId: string,
    answers: WorkflowClarificationAnswer[],
    requireAllAnswers: boolean
  ): Promise<void> {
    const runsPath = await WorkflowHistoryController.getRunsPath();
    const clonePath = await WorkflowHistoryController.getClonePath();
    const { summary, slug } = await WorkflowHistoryController.readRunSummary(runsPath, runId);
    if (summary.workflowId !== workflowId || summary.status !== 'paused') {
      const error = new Error('Clarification answers can only be submitted to a paused run of the selected workflow.') as Error & { statusCode?: number };
      error.statusCode = 409;
      throw error;
    }

    const artifactRoot = await WorkflowHistoryController.getClarificationArtifactRoot(clonePath, workflowId, slug, runId);
    const questions = artifactRoot
      ? workflowId === 'feature'
        ? await WorkflowHistoryController.readOpenClarificationsFromLogs(artifactRoot)
        : await WorkflowHistoryController.readOpenClarificationsFromArtifacts(artifactRoot)
      : [];
    const questionById = new Map(questions.map((question) => [question.id, question]));
    const answerById = new Map<string, string>();

    for (const item of answers) {
      const answer = String(item.answer ?? '').trim();
      if (!questionById.has(item.questionId)) {
        const error = new Error(`Clarification question '${item.questionId}' is no longer open. Refresh the workflow status and try again.`) as Error & { statusCode?: number };
        error.statusCode = 409;
        throw error;
      }
      if (answer.length > 20000) {
        const error = new Error('Clarification answers must be 20,000 characters or fewer.') as Error & { statusCode?: number };
        error.statusCode = 400;
        throw error;
      }
      if (answer) answerById.set(item.questionId, answer);
    }

    if (requireAllAnswers && questions.some((question) => !answerById.has(question.id))) {
      const error = new Error('Answer every open clarification question before approving this review.') as Error & { statusCode?: number };
      error.statusCode = 400;
      throw error;
    }

    if (!artifactRoot || answerById.size === 0) return;

    if (workflowId === 'feature') {
      await WorkflowHistoryController.appendFeatureClarificationAnswers(artifactRoot, questions, answerById);
      return;
    }

    const answersByArtifact = new Map<string, WorkflowClarification[]>();
    for (const question of questions) {
      if (!answerById.has(question.id)) continue;
      const artifactQuestions = answersByArtifact.get(question.artifactPath) ?? [];
      artifactQuestions.push(question);
      answersByArtifact.set(question.artifactPath, artifactQuestions);
    }

    for (const [artifactPath, artifactQuestions] of answersByArtifact) {
      const filePath = path.resolve(artifactRoot, artifactPath);
      if (!filePath.startsWith(`${path.resolve(artifactRoot)}${path.sep}`)) {
        throw new Error('Invalid clarification artifact path.');
      }
      const content = await fsPromises.readFile(filePath, 'utf8');
      const newline = content.includes('\r\n') ? '\r\n' : '\n';
      const lines = content.split(/\r?\n/);
      const pendingAnswers = artifactQuestions.map((question) => {
        const expectedLineIndex = (question.lineNumber ?? 0) - 1;
        const matchesQuestion = (lineIndex: number): boolean => {
          const match = lines[lineIndex]?.match(/\[NEEDS CLARIFICATION:\s*([^\]]+)\]/i);
          return Boolean(match && match[1].trim() === question.question);
        };
        const lineIndex = matchesQuestion(expectedLineIndex)
          ? expectedLineIndex
          : lines.findIndex((line, index) => matchesQuestion(index) && line.includes(question.question));
        return { question, lineIndex, answer: answerById.get(question.id) };
      });

      if (pendingAnswers.some((item) => item.lineIndex < 0 || !item.answer)) {
        const invalidQuestion = pendingAnswers.find((item) => item.lineIndex < 0 || !item.answer)!.question;
        const error = new Error(`Clarification question '${invalidQuestion.id}' changed while the review was open.`) as Error & { statusCode?: number };
        error.statusCode = 409;
        throw error;
      }

      for (const { question, lineIndex, answer } of pendingAnswers.sort((left, right) => right.lineIndex - left.lineIndex)) {
        const line = lines[lineIndex];
        if (line === undefined || !/\[NEEDS CLARIFICATION:\s*[^\]]+\]/i.test(line)) {
          const error = new Error(`Clarification question '${question.id}' changed while the review was open.`) as Error & { statusCode?: number };
          error.statusCode = 409;
          throw error;
        }
        const indent = line.match(/^\s*/)?.[0] ?? '';
        const timestamp = new Date().toISOString();
        const responseLines = answer!.split(/\r?\n/).map((answerLine, index) =>
          `${indent}> ${index === 0 ? `**User response (${timestamp}):** ` : ''}${answerLine.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}`
        );
        lines.splice(lineIndex + 1, 0, `${indent}${WorkflowHistoryController.getClarificationAnswerMarker()}`, ...responseLines);
      }
      await fsPromises.writeFile(filePath, lines.join(newline), 'utf8');
    }
  }

  private static matchesSearch(value: string, query: string): boolean {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return false;

    const pattern = normalizedQuery
      .split('*')
      .map((part) => part.replace(/[.+^${}()|[\]\\]/g, '\\$&'))
      .join('.*')
      .replace(/\?/g, '.');

    return new RegExp(pattern).test(value.toLowerCase());
  }

  public static async searchWorkflowTargets(req: Request, res: Response): Promise<void> {
    const query = String(req.query.q ?? '').trim();
    if (!query) {
      res.status(400).json({ ok: false, error: 'Search query is required.' });
      return;
    }

    try {
      const matches: WorkflowSearchMatch[] = [];
      const specsDirectory = path.join(os.homedir(), '.spadd', 'specs');
      const specEntries = await fsPromises.readdir(specsDirectory, { withFileTypes: true }).catch((error: NodeJS.ErrnoException) => {
        if (error.code === 'ENOENT') return [];
        throw error;
      });

      for (const entry of specEntries.filter((item) => item.isFile() && item.name.toLowerCase().endsWith('.md'))) {
        const slug = entry.name.replace(/\.md$/i, '');
        const content = await fsPromises.readFile(path.join(specsDirectory, entry.name), 'utf8').catch(() => '');
        if (WorkflowHistoryController.matchesSearch(`${slug}\n${content}`, query)) {
          matches.push({ kind: 'feature', workflowId: 'feature', slug, runId: null, label: slug, updatedAt: null });
        }
      }

      const runsPath = await WorkflowHistoryController.getRunsPath();
      const runEntries = await fsPromises.readdir(runsPath, { withFileTypes: true }).catch((error: NodeJS.ErrnoException) => {
        if (error.code === 'ENOENT') return [];
        throw error;
      });

      for (const entry of runEntries.filter((item) => item.isDirectory() && /^[A-Za-z0-9_-]+$/.test(item.name))) {
        try {
          const { summary, spec, slug } = await WorkflowHistoryController.readRunSummary(runsPath, entry.name);
          const workflowId = summary.workflowId;
          const kind: WorkflowSearchMatch['kind'] = workflowId === 'bug'
            ? 'bug'
            : workflowId === 'quick-feature' ? 'quick-feature' : 'feature';
          const label = slug || spec || summary.runId;
          if (!WorkflowHistoryController.matchesSearch(`${slug || ''}\n${spec || ''}\n${summary.runId}`, query)) continue;

          matches.push({
            kind,
            workflowId,
            slug,
            runId: summary.runId,
            label,
            updatedAt: summary.updatedAt || summary.createdAt
          });
        } catch {
          // Ignore incomplete workflow run folders.
        }
      }

      matches.sort((left, right) => String(right.updatedAt || '').localeCompare(String(left.updatedAt || '')) || left.label.localeCompare(right.label));
      res.status(200).json({ ok: true, query, matches });
    } catch (error: any) {
      const statusCode = error?.code === 'ENOENT' ? 400 : 500;
      res.status(statusCode).json({ ok: false, error: error?.message || 'Failed to search workflow targets.' });
    }
  }

  public static async findActiveWorkflowRun(): Promise<WorkflowRunSummary | null> {
    const runsPath = await WorkflowHistoryController.getRunsPath();
    const entries = await fsPromises.readdir(runsPath, { withFileTypes: true }).catch((error: NodeJS.ErrnoException) => {
      if (error.code === 'ENOENT') return [];
      throw error;
    });

    const activeRuns: WorkflowRunSummary[] = [];
    for (const entry of entries.filter((item) => item.isDirectory() && /^[A-Za-z0-9_-]+$/.test(item.name))) {
      try {
        const { summary } = await WorkflowHistoryController.readRunSummary(runsPath, entry.name);
        if (['created', 'running', 'paused'].includes(summary.status)) activeRuns.push(summary);
      } catch {
        // Ignore incomplete run folders.
      }
    }

    return activeRuns.sort((left, right) => String(right.updatedAt || right.createdAt).localeCompare(String(left.updatedAt || left.createdAt)))[0] || null;
  }

  public static async fetchWorkflowHistoryCount(_req: Request, res: Response): Promise<void> {
    try {
      const runsPath = await WorkflowHistoryController.getRunsPath();
      const entries = await fsPromises.readdir(runsPath, { withFileTypes: true }).catch((error: NodeJS.ErrnoException) => {
        if (error.code === 'ENOENT') {
          return [];
        }

        throw error;
      });
      const runDirectories = entries.filter((entry) => entry.isDirectory());
      const statusCounts: Record<string, number> = {};

      await Promise.all(runDirectories.map(async (entry) => {
        try {
          const state = WorkflowHistoryController.normalizeState(
            await WorkflowHistoryController.readJsonIfPresent<WorkflowState>(path.join(runsPath, entry.name, 'state.json'))
          );
          const status = WorkflowHistoryController.toStringOrNull(state.status) || 'unknown';
          statusCounts[status] = (statusCounts[status] || 0) + 1;
        } catch {
          statusCounts.unknown = (statusCounts.unknown || 0) + 1;
        }
      }));

      res.status(200).json({
        ok: true,
        totalCount: runDirectories.length,
        statusCounts
      });
    } catch (error: any) {
      const statusCode = error?.code === 'ENOENT' ? 400 : 500;
      res.status(statusCode).json({ ok: false, error: error?.message || 'Failed to read workflow history.' });
    }
  }

  public static async fetchRecentWorkflowHistory(req: Request, res: Response): Promise<void> {
    const requestedLimit = Number.parseInt(String(req.query.limit ?? '20'), 10);
    const limit = Number.isFinite(requestedLimit) ? Math.min(Math.max(requestedLimit, 1), 100) : 20;

    try {
      const runsPath = await WorkflowHistoryController.getRunsPath();
      const entries = await fsPromises.readdir(runsPath, { withFileTypes: true }).catch((error: NodeJS.ErrnoException) => {
        if (error.code === 'ENOENT') {
          return [];
        }

        throw error;
      });

      const sortedDirectories = (await Promise.all(
        entries
          .filter((entry) => entry.isDirectory() && /^[A-Za-z0-9_-]+$/.test(entry.name))
          .map(async (entry) => ({
            entry,
            stats: await fsPromises.stat(path.join(runsPath, entry.name))
          }))
      )).sort((left, right) => right.stats.mtimeMs - left.stats.mtimeMs);

      const runs: RecentWorkflowRun[] = [];
      for (const item of sortedDirectories.slice(0, limit)) {
        try {
          const { summary, spec } = await WorkflowHistoryController.readRunSummary(runsPath, item.entry.name);
          runs.push({
            runId: summary.runId,
            status: summary.status,
            workflowId: summary.workflowId,
            startDate: summary.createdAt,
            lastUpdatedOn: summary.updatedAt,
            inputs: { spec }
          });
        } catch {
          // Ignore incomplete run folders that do not have readable state.
        }
      }

      res.status(200).json({ ok: true, limit, runs });
    } catch (error: any) {
      const statusCode = error?.code === 'ENOENT' ? 400 : 500;
      res.status(statusCode).json({ ok: false, error: error?.message || 'Failed to read recent workflow history.' });
    }
  }

  public static async fetchSpecificWorkflowHistory(req: Request, res: Response): Promise<void> {
    await WorkflowHistoryController.readSpecificWorkflowHistory(req, res);
  }

  public static async fetchSpecificWorkflowHistoryForWorkflow(req: Request, res: Response, expectedWorkflowId: string): Promise<void> {
    await WorkflowHistoryController.readSpecificWorkflowHistory(req, res, expectedWorkflowId);
  }

  private static async readSpecificWorkflowHistory(req: Request, res: Response, expectedWorkflowId?: string): Promise<void> {
    const runId = String(req.params.runId ?? '').trim();

    if (!/^[A-Za-z0-9_-]+$/.test(runId)) {
      res.status(400).json({ ok: false, error: 'Invalid workflow run ID.' });
      return;
    }

    try {
      const runsPath = await WorkflowHistoryController.getRunsPath();
      const clonePath = await WorkflowHistoryController.getClonePath();
      const { summary, spec, slug } = await WorkflowHistoryController.readRunSummary(runsPath, runId);
      if (expectedWorkflowId && summary.workflowId !== expectedWorkflowId) {
        res.status(409).json({
          ok: false,
          error: `Workflow run '${runId}' belongs to '${summary.workflowId}', not '${expectedWorkflowId}'.`
        });
        return;
      }
      const logs = await WorkflowHistoryController.readRunLog(path.join(runsPath, runId));
      const isTerminal = ['completed', 'failed', 'aborted'].includes(summary.status.toLowerCase());
      const [deliverables, artifacts] = await Promise.all([
        WorkflowHistoryController.readGitDeliverables(clonePath, isTerminal ? summary.branchName : undefined),
        WorkflowHistoryController.readBugArtifacts(
          clonePath,
          summary.workflowId,
          slug,
          runId,
          summary.status,
          isTerminal ? summary.branchName : null,
          summary.artifactRoot
        )
      ]);
      const clarificationRoot = summary.status === 'paused'
        ? await WorkflowHistoryController.getClarificationArtifactRoot(clonePath, summary.workflowId, slug, runId)
        : null;
      const clarifications = clarificationRoot
        ? summary.workflowId === 'feature'
          ? await WorkflowHistoryController.readOpenClarificationsFromLogs(clarificationRoot)
          : await WorkflowHistoryController.readOpenClarificationsFromArtifacts(clarificationRoot)
        : [];

      res.status(200).json({
        ok: true,
        runId: summary.runId,
        workflowId: summary.workflowId,
        status: summary.status,
        inputs: { spec },
        startDate: summary.createdAt,
        lastUpdatedOn: summary.updatedAt,
        currentStepId: summary.currentStepId,
        gateMessage: summary.gateMessage,
        error: summary.error,
        logs,
        deliverables: { ...deliverables, artifacts },
        clarifications
      });
    } catch (error: any) {
      const statusCode = error?.code === 'ENOENT' ? 404 : 500;
      res.status(statusCode).json({ ok: false, error: error?.message || 'Failed to read workflow run history.' });
    }
  }

  public static async fetchBugArtifact(req: Request, res: Response): Promise<void> {
    const artifactPath = String(req.query.path ?? '').trim();
    const workflowId = String(req.query.workflow_id ?? '').trim();
    const runId = String(req.query.run_id ?? '').trim();
    if (!/^[A-Za-z0-9_-]+$/.test(workflowId)) {
      res.status(400).json({ ok: false, error: 'workflow_id is required and must be valid.' });
      return;
    }
    if (runId && !/^[A-Za-z0-9_-]+$/.test(runId)) {
      res.status(400).json({ ok: false, error: 'run_id must be valid.' });
      return;
    }
    const isFeatureWorkflow = workflowId === 'feature' || workflowId === 'quick-feature';
    const normalizedArtifactPath = WorkflowHistoryController.normalizeGitPath(artifactPath);
    if (!normalizedArtifactPath || (path.posix.extname(normalizedArtifactPath).toLowerCase() !== '.md' && (!isFeatureWorkflow && path.posix.extname(normalizedArtifactPath).toLowerCase() !== '.log'))) {
      res.status(400).json({ ok: false, error: 'A Markdown or log artifact path is required.' });
      return;
    }

    try {
      const clonePath = await WorkflowHistoryController.getClonePath();
      const artifactBase = isFeatureWorkflow ? 'specs' : '.specify/bugs';
      const runsPath = path.join(clonePath, '.specify', 'workflows', 'runs');
      const run = runId ? await WorkflowHistoryController.readRunSummary(runsPath, runId) : null;
      if (run && run.summary.workflowId !== workflowId) {
        res.status(409).json({ ok: false, error: `Workflow run '${runId}' belongs to '${run.summary.workflowId}', not '${workflowId}'.` });
        return;
      }

      const isTerminal = Boolean(run && ['completed', 'failed', 'aborted'].includes(run.summary.status.toLowerCase()));
      if (isTerminal && run) {
        let artifactRoot = run.summary.artifactRoot;
        if (!artifactRoot && workflowId === 'bug' && run.slug) artifactRoot = `.specify/bugs/${run.slug}`;
        if (!artifactRoot && isFeatureWorkflow && run.summary.branchName) {
          artifactRoot = await WorkflowHistoryController.getFeatureArtifactRootFromBranch(clonePath, run.summary.branchName, runId);
        }
        const normalizedRoot = artifactRoot ? WorkflowHistoryController.normalizeGitPath(artifactRoot) : null;
        const gitPath = `${artifactBase}/${normalizedArtifactPath}`;
        if (!WorkflowHistoryController.isSafeGitBranchName(run.summary.branchName) || !normalizedRoot) {
          res.status(404).json({ ok: false, error: 'The workflow branch for this artifact is not available.' });
          return;
        }
        if (!normalizedRoot.startsWith(`${artifactBase}/`) || !gitPath.startsWith(`${normalizedRoot}/`)) {
          res.status(400).json({ ok: false, error: 'Invalid artifact path.' });
          return;
        }

        const result = await WorkflowHistoryController.commandHelperService.runCommand(
          'git',
          ['show', `${run.summary.branchName}:${gitPath}`],
          clonePath,
          { shell: false, maxOutputChars: 10000000 }
        );
        if (!result.ok) {
          res.status(404).json({ ok: false, error: 'Artifact was not found on the workflow branch.' });
          return;
        }
        res.status(200).json({ ok: true, name: path.posix.basename(gitPath), markdown: result.stdout });
        return;
      }

      const artifactRoot = path.resolve(clonePath, artifactBase);
      const resolvedPath = path.resolve(artifactRoot, normalizedArtifactPath);
      if (!resolvedPath.startsWith(`${artifactRoot}${path.sep}`)) {
        res.status(400).json({ ok: false, error: 'Invalid artifact path.' });
        return;
      }
      const markdown = await fsPromises.readFile(resolvedPath, 'utf8');
      res.status(200).json({ ok: true, name: path.basename(resolvedPath), markdown });
    } catch (error: any) {
      const statusCode = error?.code === 'ENOENT' ? 404 : 500;
      res.status(statusCode).json({ ok: false, error: error?.message || `Failed to read ${isFeatureWorkflow ? 'feature' : 'bug'} artifact.` });
    }
  }
}
