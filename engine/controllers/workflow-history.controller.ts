import { Request, Response } from 'express';
import { promises as fsPromises } from 'fs';
import os from 'os';
import path from 'path';
import { CommandHelperService } from '../services/command-helper.service';

type WorkflowState = {
  run_id?: unknown;
  workflow_id?: unknown;
  status?: unknown;
  current_step_id?: unknown;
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
  currentStepId: string | null;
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

type WorkflowArtifact = {
  name: string;
  path: string;
};

type WorkflowSearchMatch = {
  kind: 'feature' | 'bug';
  workflowId: string;
  slug: string | null;
  runId: string | null;
  label: string;
  updatedAt: string | null;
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

  private static async readBugArtifacts(clonePath: string, workflowId: string, slug: string | null): Promise<WorkflowArtifact[]> {
    if (workflowId === 'feature') {
      const specsPath = path.join(clonePath, 'specs');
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
          } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.md')) {
            const stats = await fsPromises.stat(entryPath);
            artifactPaths.push({
              artifact: { name: entry.name, path: path.relative(specsPath, entryPath).replace(/\\/g, '/') },
              modifiedAt: stats.mtimeMs
            });
          }
        }
      };

      await collect(specsPath);
      return artifactPaths
        .sort((left, right) => left.modifiedAt - right.modifiedAt || left.artifact.path.localeCompare(right.artifact.path))
        .map((entry) => entry.artifact);
    }

    if (workflowId !== 'bug') return [];

    const bugsPath = path.join(clonePath, '.specify', 'bugs');
    if (!slug || !/^[a-z0-9][a-z0-9-]*$/.test(slug)) {
      return [];
    }

    const workflowBugPath = path.join(bugsPath, slug);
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
            artifact: { name: entry.name, path: path.relative(bugsPath, entryPath).replace(/\\/g, '/') },
            modifiedAt: stats.mtimeMs
          });
        }
      }
    };

    await collect(workflowBugPath);
    return artifactPaths
      .sort((left, right) => left.modifiedAt - right.modifiedAt || left.artifact.path.localeCompare(right.artifact.path))
      .map((entry) => entry.artifact);
  }

  private static buildPullRequestUrl(remoteUrl: string, branchName: string): string | null {
    const branch = encodeURIComponent(branchName);
    const azureMatch = remoteUrl.match(/^https:\/\/[^@/]+@dev\.azure\.com\/([^/]+)\/([^/]+)\/_git\/([^/]+)$/i)
      || remoteUrl.match(/^https:\/\/dev\.azure\.com\/([^/]+)\/([^/]+)\/_git\/([^/]+)$/i);
    if (azureMatch) {
      return `https://dev.azure.com/${azureMatch[1]}/${azureMatch[2]}/_git/${azureMatch[3]}/pullrequestcreate?sourceRef=refs%2Fheads%2F${branch}`;
    }

    const githubMatch = remoteUrl.match(/^https:\/\/github\.com\/([^/]+)\/([^/.]+)(?:\.git)?$/i);
    return githubMatch ? `https://github.com/${githubMatch[1]}/${githubMatch[2]}/compare/${branch}?expand=1` : null;
  }

  private static async readGitDeliverables(clonePath: string): Promise<{ branchName: string | null; pullRequestUrl: string | null }> {
    const branchResult = await WorkflowHistoryController.commandHelperService.runCommand('git', ['branch', '--show-current'], clonePath);
    const remoteResult = await WorkflowHistoryController.commandHelperService.runCommand('git', ['remote', 'get-url', 'origin'], clonePath);
    const branchName = WorkflowHistoryController.toStringOrNull(branchResult.stdout);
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
    const spec = WorkflowHistoryController.toStringOrNull(inputs?.inputs?.spec ?? inputs?.spec);
    const summary: WorkflowRunSummary = {
      runId: WorkflowHistoryController.toStringOrNull(state.run_id) || runId,
      status: WorkflowHistoryController.toStringOrNull(state.status) || 'unknown',
      workflowId: WorkflowHistoryController.toStringOrNull(state.workflow_id) || 'unknown',
      currentStepId: WorkflowHistoryController.toStringOrNull(state.current_step_id),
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
          const workflowId = summary.workflowId === 'bug' ? 'bug' : 'feature';
          const label = slug || spec || summary.runId;
          if (!WorkflowHistoryController.matchesSearch(`${slug || ''}\n${spec || ''}\n${summary.runId}`, query)) continue;

          matches.push({
            kind: workflowId,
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
      const [deliverables, artifacts] = await Promise.all([
        WorkflowHistoryController.readGitDeliverables(clonePath),
        WorkflowHistoryController.readBugArtifacts(clonePath, summary.workflowId, slug)
      ]);

      res.status(200).json({
        ok: true,
        runId: summary.runId,
        workflowId: summary.workflowId,
        status: summary.status,
        inputs: { spec },
        startDate: summary.createdAt,
        lastUpdatedOn: summary.updatedAt,
        currentStepId: summary.currentStepId,
        error: summary.error,
        logs,
        deliverables: { ...deliverables, artifacts }
      });
    } catch (error: any) {
      const statusCode = error?.code === 'ENOENT' ? 404 : 500;
      res.status(statusCode).json({ ok: false, error: error?.message || 'Failed to read workflow run history.' });
    }
  }

  public static async fetchBugArtifact(req: Request, res: Response): Promise<void> {
    const artifactPath = String(req.query.path ?? '').trim();
    const workflowId = String(req.query.workflow_id ?? '').trim();
    if (!/^[A-Za-z0-9_-]+$/.test(workflowId)) {
      res.status(400).json({ ok: false, error: 'workflow_id is required and must be valid.' });
      return;
    }
    const isFeatureWorkflow = workflowId === 'feature';
    if (!artifactPath || (path.extname(artifactPath).toLowerCase() !== '.md' && (!isFeatureWorkflow && path.extname(artifactPath).toLowerCase() !== '.log'))) {
      res.status(400).json({ ok: false, error: 'A Markdown or log artifact path is required.' });
      return;
    }

    try {
      const artifactRoot = path.resolve(await WorkflowHistoryController.getClonePath(), isFeatureWorkflow ? 'specs' : path.join('.specify', 'bugs'));
      const resolvedPath = path.resolve(artifactRoot, artifactPath);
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
