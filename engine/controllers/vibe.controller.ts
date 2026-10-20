import { createHash, randomUUID } from 'crypto';
import { createReadStream, promises as fsPromises } from 'fs';
import os from 'os';
import path from 'path';
import { Request, Response } from 'express';
import { AgentHarnessWrapper } from '../sdkClients/agentHarnessWrapper';
import type { AgentHarnessImageAttachment, AgentHarnessInitializeOptions, CopilotByokProfile, IAgentHarnessService } from '../sdkClients/IAgentHarnessService';
import { CommandHelperService } from '../services/command-helper.service';

const MAX_VIBE_SCREENSHOTS = 4;
const MAX_VIBE_SCREENSHOT_BYTES = 2 * 1024 * 1024;
const MAX_VIBE_SCREENSHOT_TOTAL_BYTES = 6 * 1024 * 1024;
const MAX_VIBE_SCREENSHOT_BASE64_LENGTH = 4 * Math.ceil(MAX_VIBE_SCREENSHOT_BYTES / 3);
const VIBE_SCREENSHOT_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const VIBE_AGENT_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/;

type VibeScreenshotParseResult =
  | { ok: true; images: AgentHarnessImageAttachment[] }
  | { ok: false; error: string; status: number };

type VibeAgent = {
  id: string;
  name: string;
};

function matchesImageSignature(bytes: Buffer, mimeType: string): boolean {
  if (mimeType === 'image/jpeg') return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (mimeType === 'image/png') return bytes.length >= 8 && bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  return mimeType === 'image/webp' && bytes.length >= 12 && bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP';
}

function parseVibeScreenshots(value: unknown): VibeScreenshotParseResult {
  if (value === undefined) return { ok: true, images: [] };
  if (!Array.isArray(value)) return { ok: false, error: 'Screenshots must be an array.', status: 400 };
  if (value.length > MAX_VIBE_SCREENSHOTS) {
    return { ok: false, error: `Attach no more than ${MAX_VIBE_SCREENSHOTS} screenshots per prompt.`, status: 400 };
  }

  const images: AgentHarnessImageAttachment[] = [];
  let totalBytes = 0;
  for (let index = 0; index < value.length; index += 1) {
    const candidate = value[index];
    if (!candidate || typeof candidate !== 'object') {
      return { ok: false, error: 'A screenshot attachment is invalid.', status: 400 };
    }
    const item = candidate as { data?: unknown; displayName?: unknown; mimeType?: unknown };
    const mimeType = String(item.mimeType ?? '').trim().toLowerCase();
    const data = String(item.data ?? '');
    if (!VIBE_SCREENSHOT_MIME_TYPES.has(mimeType)) {
      return { ok: false, error: 'Screenshots must be JPEG, PNG, or WebP images.', status: 400 };
    }
    if (!data || data.length > MAX_VIBE_SCREENSHOT_BASE64_LENGTH || !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(data)) {
      return { ok: false, error: 'A screenshot is not valid base64 image data.', status: 400 };
    }

    const bytes = Buffer.from(data, 'base64');
    if (bytes.length === 0 || bytes.toString('base64') !== data || !matchesImageSignature(bytes, mimeType)) {
      return { ok: false, error: 'A screenshot does not match its declared image type.', status: 400 };
    }
    if (bytes.length > MAX_VIBE_SCREENSHOT_BYTES) {
      return { ok: false, error: 'Each screenshot must be 2 MB or smaller.', status: 413 };
    }
    totalBytes += bytes.length;
    if (totalBytes > MAX_VIBE_SCREENSHOT_TOTAL_BYTES) {
      return { ok: false, error: 'Screenshots must total 6 MB or less per prompt.', status: 413 };
    }

    const rawName = String(item.displayName ?? `screenshot-${index + 1}`);
    const displayName = path.basename(rawName.replace(/\\/g, '/')).replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 120)
      || `screenshot-${index + 1}`;
    images.push({ data, displayName, mimeType });
  }
  return { ok: true, images };
}

function getAgentName(agentId: string, content: string): string {
  const frontmatter = content.replace(/^\uFEFF/, '').match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  const rawName = frontmatter?.[1].match(/^name:\s*(.+)$/m)?.[1]?.trim();
  if (!rawName) return agentId;
  return rawName.replace(/^(["'])(.*)\1$/, '$2').trim() || agentId;
}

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

  private static async getAgentDirectory(clonePath: string): Promise<string | null> {
    const root = await fsPromises.realpath(clonePath);
    const agentDirectory = await fsPromises.realpath(path.join(root, '.github', 'agents')).catch((error: NodeJS.ErrnoException) => {
      if (error.code === 'ENOENT') return null;
      throw error;
    });
    if (!agentDirectory) return null;
    const relativePath = path.relative(root, agentDirectory);
    if (!relativePath || relativePath === '..' || relativePath.startsWith(`..${path.sep}`) || path.isAbsolute(relativePath)) return null;
    const stats = await fsPromises.stat(agentDirectory);
    return stats.isDirectory() ? agentDirectory : null;
  }

  private static async listRepositoryAgents(clonePath: string): Promise<VibeAgent[]> {
    const agentDirectory = await VibeController.getAgentDirectory(clonePath);
    if (!agentDirectory) return [];
    const entries = await fsPromises.readdir(agentDirectory, { withFileTypes: true });
    const agents: VibeAgent[] = [];
    for (const entry of entries) {
      if (!entry.isFile() || !entry.name.endsWith('.agent.md')) continue;
      const id = entry.name.slice(0, -'.agent.md'.length);
      if (!VIBE_AGENT_ID_PATTERN.test(id)) continue;
      const content = await fsPromises.readFile(path.join(agentDirectory, entry.name), 'utf8');
      agents.push({ id, name: getAgentName(id, content) });
    }
    return agents.sort((left, right) => left.name.localeCompare(right.name, undefined, { sensitivity: 'base' }));
  }

  private static async readRepositoryAgent(clonePath: string, agentId: string): Promise<string | null> {
    if (!VIBE_AGENT_ID_PATTERN.test(agentId)) return null;
    const agentDirectory = await VibeController.getAgentDirectory(clonePath);
    if (!agentDirectory) return null;
    const agentPath = path.join(agentDirectory, `${agentId}.agent.md`);
    const entry = await fsPromises.lstat(agentPath).catch((error: NodeJS.ErrnoException) => {
      if (error.code === 'ENOENT') return null;
      throw error;
    });
    if (!entry?.isFile()) return null;
    const resolvedPath = await fsPromises.realpath(agentPath);
    const relativePath = path.relative(agentDirectory, resolvedPath);
    if (!relativePath || relativePath === '..' || relativePath.startsWith(`..${path.sep}`) || path.isAbsolute(relativePath)) return null;
    const content = (await fsPromises.readFile(resolvedPath, 'utf8')).replace(/^\uFEFF/, '').trim();
    return content || null;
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

  public static async getAgents(_req: Request, res: Response): Promise<void> {
    try {
      const config = await VibeController.readOnboardingConfig();
      const clonePath = String(config.clonePath ?? '').trim();
      if (!clonePath) {
        res.status(400).json({ ok: false, error: 'Clone a repository before using Vibe.' });
        return;
      }
      res.status(200).json({ ok: true, agents: await VibeController.listRepositoryAgents(clonePath) });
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
    const body = req.body as { command?: unknown; screenshots?: unknown; agentId?: unknown };
    const userPrompt = String(body.command ?? '').trim();
    const agentId = String(body.agentId ?? '').trim();
    if (!userPrompt) {
      res.status(400).json({ ok: false, error: 'A Vibe command is required.' });
      return;
    }
    if (userPrompt.length > 20000) {
      res.status(400).json({ ok: false, error: 'Vibe commands must be 20,000 characters or fewer.' });
      return;
    }
    const screenshotResult = parseVibeScreenshots(body.screenshots);
    if (!screenshotResult.ok) {
      res.status(screenshotResult.status).json({ ok: false, error: screenshotResult.error });
      return;
    }
    if (agentId && !VIBE_AGENT_ID_PATTERN.test(agentId)) {
      res.status(400).json({ ok: false, error: 'Invalid Vibe agent ID.' });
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
    let selectedAgentPrompt: string | null = null;
    if (agentId) {
      try {
        selectedAgentPrompt = await VibeController.readRepositoryAgent(clonePath, agentId);
      } catch (error) {
        res.status(500).json({ ok: false, error: error instanceof Error ? error.message : String(error) });
        return;
      }
      if (!selectedAgentPrompt) {
        res.status(404).json({ ok: false, error: 'The selected agent is no longer available in the cloned repository.' });
        return;
      }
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
    const defaultSystemPrompt = [
      'You are a solution architect responding to the user prompt in the connected repository.',
      `The configured technology platform is ${technologyPlatform}${technologyVersion ? ` ${technologyVersion}` : ''}.`,
      'Before answering, inspect the repository .github/skills directory. Identify and read the relevant platform-specific SKILL.md files that were loaded during onboarding, and follow their technical guidance in your response.',
      importedSkills.length ? `Additional skills imported during onboarding: ${importedSkills.join(', ')}.` : 'Use the relevant platform-specific skills discovered under .github/skills.',
      'Treat the user prompt as the task to address. Be specific to this repository and platform; ask a concise clarification when required information is missing.'
    ].join('\n');
    const systemPrompt = selectedAgentPrompt ?? defaultSystemPrompt;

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
      const response = await agentHarness.runVibeCommand(userPrompt, systemPrompt, screenshotResult.images);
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