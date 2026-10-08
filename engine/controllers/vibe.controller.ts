import { createHash, randomUUID } from 'crypto';
import { createReadStream, promises as fsPromises } from 'fs';
import os from 'os';
import path from 'path';
import { Request, Response } from 'express';
import { AgentHarnessWrapper } from '../sdkClients/agentHarnessWrapper';
import type { AgentHarnessInitializeOptions, CopilotByokProfile, IAgentHarnessService } from '../sdkClients/IAgentHarnessService';
import { CommandHelperService } from '../services/command-helper.service';

type VibeOnboardingConfig = {
  clonePath?: unknown;
  codingAgent?: unknown;
  agenticFrameworkPat?: unknown;
  ctrmPlatform?: unknown;
  ctrmVersion?: unknown;
  externalSkills?: unknown;
  copilotByokEnabled?: unknown;
  copilotByokProfiles?: CopilotByokProfile[];
  activeCopilotByokProfileId?: unknown;
};

type VibeHistoryEntry = {
  id: string;
  command: string;
  createdAt: string;
  status: 'completed' | 'failed';
  files: VibeGeneratedFile[];
};

type VibeGeneratedFile = {
  id: string;
  path: string;
  name: string;
  size: number;
};

type RepositorySnapshot = {
  head: string;
  files: Map<string, string>;
};

export class VibeController {
  private static readonly commandHelperService = new CommandHelperService();
  private static readonly activeRepositories = new Set<string>();

  private static getOnboardingConfigPath(): string {
    return path.join(os.homedir(), '.spadd', '.configs', 'onboarding-config.json');
  }

  private static getHistoryPath(clonePath: string): string {
    const repositoryId = createHash('sha256').update(path.resolve(clonePath).toLowerCase()).digest('hex');
    return path.join(os.homedir(), '.spadd', '.vibe-history', `${repositoryId}.jsonl`);
  }

  private static getGeneratedFileArchivePath(clonePath: string, commandId: string, fileId: string): string {
    const repositoryId = createHash('sha256').update(path.resolve(clonePath).toLowerCase()).digest('hex');
    return path.join(os.homedir(), '.spadd', '.vibe-history', repositoryId, commandId, fileId);
  }

  private static async readOnboardingConfig(): Promise<VibeOnboardingConfig> {
    return JSON.parse(await fsPromises.readFile(VibeController.getOnboardingConfigPath(), 'utf8')) as VibeOnboardingConfig;
  }

  private static async readHistory(clonePath: string): Promise<VibeHistoryEntry[]> {
    const raw = await fsPromises.readFile(VibeController.getHistoryPath(clonePath), 'utf8').catch((error: NodeJS.ErrnoException) => {
      if (error.code === 'ENOENT') return '';
      throw error;
    });
    const entries = raw.split(/\r?\n/).flatMap((line) => {
      if (!line.trim()) return [];
      try {
        const entry = JSON.parse(line) as Partial<VibeHistoryEntry>;
        if (!entry.id || !entry.command || !entry.createdAt || !['completed', 'failed'].includes(String(entry.status))) return [];
        return [{
          id: entry.id,
          command: entry.command,
          createdAt: entry.createdAt,
          status: entry.status as VibeHistoryEntry['status'],
          files: Array.isArray(entry.files) ? entry.files.filter((file): file is VibeGeneratedFile =>
            Boolean(file && /^[a-f0-9]{24}$/.test(file.id) && typeof file.path === 'string' && typeof file.name === 'string' && Number.isFinite(file.size))
          ) : []
        }];
      } catch {
        return [];
      }
    });
    return entries.slice(-500);
  }

  private static normalizeRepoPath(relativePath: string): string | null {
    const normalized = relativePath.replace(/\\/g, '/');
    if (!normalized || normalized.startsWith('/') || /^[A-Za-z]:/.test(normalized)) return null;
    const segments = normalized.split('/');
    if (segments.some((segment) => !segment || segment === '.' || segment === '..')) return null;
    return segments.join('/');
  }

  private static async getFileSignature(clonePath: string, relativePath: string): Promise<string | null> {
    const normalizedPath = VibeController.normalizeRepoPath(relativePath);
    if (!normalizedPath) return null;
    const root = await fsPromises.realpath(clonePath);
    const candidate = path.resolve(root, ...normalizedPath.split('/'));
    if (!candidate.startsWith(`${root}${path.sep}`)) return null;
    try {
      const realPath = await fsPromises.realpath(candidate);
      if (!realPath.startsWith(`${root}${path.sep}`)) return null;
      const stats = await fsPromises.stat(realPath);
      if (!stats.isFile()) return null;
      if (stats.size <= 20 * 1024 * 1024) {
        const content = await fsPromises.readFile(realPath);
        return `${stats.size}:${createHash('sha256').update(content).digest('hex')}`;
      }
      return `${stats.size}:${stats.mtimeMs}`;
    } catch {
      return null;
    }
  }

  private static async getRepositorySnapshot(clonePath: string): Promise<RepositorySnapshot> {
    const [headResult, statusResult] = await Promise.all([
      VibeController.commandHelperService.runCommand('git', ['rev-parse', 'HEAD'], clonePath, { shell: false }),
      VibeController.commandHelperService.runCommand('git', ['status', '--porcelain=v1', '-z', '--untracked-files=all'], clonePath, { shell: false, maxOutputChars: 2000000 })
    ]);
    const head = headResult.ok ? String(headResult.stdout || '').trim() : '';
    const files = new Map<string, string>();
    if (!statusResult.ok) return { head, files };

    const records = String(statusResult.stdout || '').split('\0');
    for (let index = 0; index < records.length; index += 1) {
      const record = records[index];
      if (record.length < 4) continue;
      const status = record.slice(0, 2);
      const relativePath = VibeController.normalizeRepoPath(record.slice(3));
      if (status.includes('D') || !relativePath) {
        if (status.includes('R') || status.includes('C')) index += 1;
        continue;
      }
      files.set(relativePath, await VibeController.getFileSignature(clonePath, relativePath) ?? '');
      if (status.includes('R') || status.includes('C')) index += 1;
    }
    return { head, files };
  }

  private static async getGeneratedFiles(clonePath: string, commandId: string, before: RepositorySnapshot): Promise<VibeGeneratedFile[]> {
    const after = await VibeController.getRepositorySnapshot(clonePath);
    const changedPaths = new Set<string>();
    for (const [relativePath, signature] of after.files) {
      if (before.files.get(relativePath) !== signature) changedPaths.add(relativePath);
    }

    if (before.head && after.head && before.head !== after.head) {
      const diff = await VibeController.commandHelperService.runCommand(
        'git',
        ['diff', '--name-only', '-z', before.head, after.head, '--'],
        clonePath,
        { shell: false, maxOutputChars: 2000000 }
      );
      if (diff.ok) {
        for (const value of String(diff.stdout || '').split('\0')) {
          const relativePath = VibeController.normalizeRepoPath(value);
          if (!relativePath) continue;
          const currentSignature = await VibeController.getFileSignature(clonePath, relativePath);
          if (currentSignature && before.files.get(relativePath) !== currentSignature) changedPaths.add(relativePath);
        }
      }
    }

    const generated: VibeGeneratedFile[] = [];
    for (const relativePath of changedPaths) {
      const signature = await VibeController.getFileSignature(clonePath, relativePath);
      if (!signature) continue;
      const root = await fsPromises.realpath(clonePath);
      const filePath = path.resolve(root, ...relativePath.split('/'));
      const realPath = await fsPromises.realpath(filePath).catch(() => null);
      if (!realPath || !realPath.startsWith(`${root}${path.sep}`)) continue;
      const stats = await fsPromises.stat(realPath).catch(() => null);
      if (!stats?.isFile()) continue;
      const file = {
        id: createHash('sha256').update(relativePath).digest('hex').slice(0, 24),
        path: relativePath,
        name: path.basename(relativePath),
        size: stats.size
      };
      const archivePath = VibeController.getGeneratedFileArchivePath(clonePath, commandId, file.id);
      await fsPromises.mkdir(path.dirname(archivePath), { recursive: true });
      await fsPromises.copyFile(realPath, archivePath);
      generated.push(file);
    }

    return generated.sort((left, right) => left.path.localeCompare(right.path, undefined, { numeric: true, sensitivity: 'base' }));
  }

  private static async appendHistory(clonePath: string, entry: VibeHistoryEntry): Promise<void> {
    const historyPath = VibeController.getHistoryPath(clonePath);
    await fsPromises.mkdir(path.dirname(historyPath), { recursive: true });
    await fsPromises.appendFile(historyPath, `${JSON.stringify(entry)}\n`, 'utf8');
  }

  private static async sendGeneratedFile(res: Response, filePath: string, fileName: string): Promise<void> {
    const stats = await fsPromises.stat(filePath);
    if (!stats.isFile()) {
      res.status(404).json({ ok: false, error: 'Generated file is no longer available.' });
      return;
    }

    res.attachment(fileName);
    res.setHeader('Content-Type', 'application/octet-stream');
    res.setHeader('Content-Length', stats.size);
    const stream = createReadStream(filePath);
    stream.once('error', (error) => {
      if (!res.headersSent) res.status(404).json({ ok: false, error: 'Generated file is no longer available.' });
      else res.destroy(error);
    });
    stream.pipe(res);
  }

  public static async getHistory(_req: Request, res: Response): Promise<void> {
    try {
      const config = await VibeController.readOnboardingConfig();
      const clonePath = String(config.clonePath ?? '').trim();
      if (!clonePath) {
        res.status(400).json({ ok: false, error: 'Clone a repository before using Vibe.' });
        return;
      }
      res.status(200).json({ ok: true, commands: await VibeController.readHistory(clonePath) });
    } catch (error) {
      res.status(500).json({ ok: false, error: error instanceof Error ? error.message : String(error) });
    }
  }

  public static async downloadGeneratedFile(req: Request, res: Response): Promise<void> {
    const commandId = String(req.params.commandId ?? '').trim();
    const fileId = String(req.params.fileId ?? '').trim();
    if (!/^[A-Za-z0-9_-]+$/.test(commandId) || !/^[a-f0-9]{24}$/.test(fileId)) {
      res.status(400).json({ ok: false, error: 'Invalid Vibe command or file ID.' });
      return;
    }

    try {
      const config = await VibeController.readOnboardingConfig();
      const clonePath = String(config.clonePath ?? '').trim();
      if (!clonePath) {
        res.status(400).json({ ok: false, error: 'Clone a repository before downloading Vibe files.' });
        return;
      }
      const command = (await VibeController.readHistory(clonePath)).find((entry) => entry.id === commandId);
      const file = command?.files.find((entry) => entry.id === fileId);
      if (!file) {
        res.status(404).json({ ok: false, error: 'Generated file was not found in this Vibe command.' });
        return;
      }
      const archivePath = VibeController.getGeneratedFileArchivePath(clonePath, commandId, fileId);
      const archivedFileExists = await fsPromises.stat(archivePath).then((stats) => stats.isFile()).catch(() => false);
      if (archivedFileExists) {
        await VibeController.sendGeneratedFile(res, archivePath, file.name);
        return;
      }

      const relativePath = VibeController.normalizeRepoPath(file.path);
      if (!relativePath) {
        res.status(400).json({ ok: false, error: 'Invalid generated file path.' });
        return;
      }
      const root = await fsPromises.realpath(clonePath);
      const candidate = path.resolve(root, ...relativePath.split('/'));
      if (!candidate.startsWith(`${root}${path.sep}`)) {
        res.status(400).json({ ok: false, error: 'Generated file path is outside the repository.' });
        return;
      }
      const realPath = await fsPromises.realpath(candidate);
      if (!realPath.startsWith(`${root}${path.sep}`) || !(await fsPromises.stat(realPath)).isFile()) {
        res.status(404).json({ ok: false, error: 'Generated file is no longer available.' });
        return;
      }
      await VibeController.sendGeneratedFile(res, realPath, file.name);
    } catch (error) {
      res.status(500).json({ ok: false, error: error instanceof Error ? error.message : String(error) });
    }
  }

  public static async runCommand(req: Request, res: Response): Promise<void> {
    const userPrompt = String((req.body as { command?: unknown }).command ?? '').trim();
    if (!userPrompt) {
      res.status(400).json({ ok: false, error: 'A Vibe command is required.' });
      return;
    }
    if (userPrompt.length > 20000) {
      res.status(400).json({ ok: false, error: 'Vibe commands must be 20,000 characters or fewer.' });
      return;
    }

    let config: VibeOnboardingConfig;
    try {
      config = await VibeController.readOnboardingConfig();
    } catch (error) {
      res.status(400).json({ ok: false, error: error instanceof Error ? error.message : String(error) });
      return;
    }

    const clonePath = String(config.clonePath ?? '').trim();
    const agenticFrameworkPat = String(config.agenticFrameworkPat ?? '').trim();
    if (!clonePath || !agenticFrameworkPat) {
      res.status(400).json({ ok: false, error: 'Complete repository and GitHub Copilot onboarding before using Vibe.' });
      return;
    }
    if (String(config.codingAgent ?? '').trim().toLowerCase() !== 'copilot') {
      res.status(409).json({ ok: false, error: 'Vibe currently requires GitHub Copilot as the configured agent.' });
      return;
    }

    const technologyPlatform = String(config.ctrmPlatform ?? '').trim() || 'not configured';
    const technologyVersion = String(config.ctrmVersion ?? '').trim();
    const importedSkills = Array.isArray(config.externalSkills)
      ? config.externalSkills.map((skill) => String(skill ?? '').trim()).filter(Boolean)
      : [];
    const systemPrompt = [
      'You are a solution architect responding to the user prompt in the connected repository.',
      `The configured technology platform is ${technologyPlatform}${technologyVersion ? ` ${technologyVersion}` : ''}.`,
      'Before answering, inspect the repository .github/skills directory. Identify and read the relevant platform-specific SKILL.md files that were loaded during onboarding, and follow their technical guidance in your response.',
      importedSkills.length ? `Additional skills imported during onboarding: ${importedSkills.join(', ')}.` : 'Use the relevant platform-specific skills discovered under .github/skills.',
      'Treat the user prompt as the task to address. Be specific to this repository and platform; ask a concise clarification when required information is missing.'
    ].join('\n');

    const entryBase = { id: randomUUID(), command: userPrompt, createdAt: new Date().toISOString() };
    const repositoryId = createHash('sha256').update(path.resolve(clonePath).toLowerCase()).digest('hex');
    if (VibeController.activeRepositories.has(repositoryId)) {
      res.status(409).json({ ok: false, error: 'A Vibe command is already running for this repository.' });
      return;
    }
    VibeController.activeRepositories.add(repositoryId);
    let before: RepositorySnapshot = { head: '', files: new Map() };
    const initializeOptions: AgentHarnessInitializeOptions = {
      agentFrameworkSdk: String(config.codingAgent ?? '').trim(),
      patToken: agenticFrameworkPat,
      clonedRepoPath: clonePath,
      copilotByokEnabled: config.copilotByokEnabled === true,
      copilotByokProfiles: Array.isArray(config.copilotByokProfiles) ? config.copilotByokProfiles : [],
      activeCopilotByokProfileId: String(config.activeCopilotByokProfileId ?? '')
    };
    const agentHarness: IAgentHarnessService = new AgentHarnessWrapper();
    try {
      before = await VibeController.getRepositorySnapshot(clonePath);
      await agentHarness.initialize(initializeOptions);
      const response = await agentHarness.runVibeCommand(userPrompt, systemPrompt);
      const files = await VibeController.getGeneratedFiles(clonePath, entryBase.id, before);
      const entry: VibeHistoryEntry = { ...entryBase, status: 'completed', files };
      await VibeController.appendHistory(clonePath, entry);
      res.status(200).json({ ok: true, response, command: entry });
    } catch (error) {
      const files = await VibeController.getGeneratedFiles(clonePath, entryBase.id, before).catch(() => []);
      const entry: VibeHistoryEntry = { ...entryBase, status: 'failed', files };
      await VibeController.appendHistory(clonePath, entry).catch(() => undefined);
      res.status(500).json({ ok: false, error: error instanceof Error ? error.message : String(error), command: entry });
    } finally {
      VibeController.activeRepositories.delete(repositoryId);
    }
  }
}