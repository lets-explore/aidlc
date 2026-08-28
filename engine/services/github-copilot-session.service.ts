import { CopilotClient, CopilotSession, approveAll } from '@github/copilot-sdk';
import fs from 'fs';
import os from 'os';
import path from 'path';

export type GithubCopilotTokenUsageMetadata = {
  module: string;
  activity: string;
  step: string;
};

export type GithubCopilotSessionOptions = {
  gitHubToken: string;
  workingDirectory: string;
  metadata: GithubCopilotTokenUsageMetadata;
  model?: string;
  onTokenUsage?: (usage: GithubCopilotTokenUsage, event: GithubCopilotTokenUsageEvent) => void;
};

export type GithubCopilotTokenUsage = {
  inputTokens: number;
  outputTokens: number;
  reasoningTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  totalNanoAiu: number;
  requestCount: number;
};

export type GithubCopilotTokenUsageEvent = {
  model: string;
  inputTokens: number;
  outputTokens: number;
  reasoningTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  totalNanoAiu: number;
};

export type GithubCopilotTokenUsageRecord = GithubCopilotTokenUsageEvent & {
  timestamp: string;
  sessionId: string;
  module: string;
  activity: string;
  step: string;
};

type GithubCopilotTokenUsageFile = {
  version: 1;
  records: GithubCopilotTokenUsageRecord[];
};

export type GithubCopilotTokenUsageAggregate = {
  version: 1;
  generatedAt: string;
  totals: GithubCopilotTokenUsage;
  byModule: Record<string, GithubCopilotTokenUsage>;
  byModel: Record<string, GithubCopilotTokenUsage>;
  records: GithubCopilotTokenUsageRecord[];
};

export type GithubCopilotSession = {
  client: CopilotClient;
  session: CopilotSession;
  usage: GithubCopilotTokenUsage;
};

export class GithubCopilotSessionService {
  private static readonly tokenUsageDirectory = path.join(os.homedir(), '.spadd', '.tokens');

  public getAggregatedTokenUsage(): GithubCopilotTokenUsageAggregate {
    const aggregate: GithubCopilotTokenUsageAggregate = {
      version: 1,
      generatedAt: new Date().toISOString(),
      totals: GithubCopilotSessionService.createEmptyUsage(),
      byModule: {},
      byModel: {},
      records: []
    };

    if (!fs.existsSync(GithubCopilotSessionService.tokenUsageDirectory)) {
      return aggregate;
    }

    const usageFiles = fs.readdirSync(GithubCopilotSessionService.tokenUsageDirectory)
      .filter((fileName) => fileName.endsWith('-token-usage.json'));

    for (const fileName of usageFiles) {
      try {
        const usageFile = GithubCopilotSessionService.readTokenUsageFile(
          path.join(GithubCopilotSessionService.tokenUsageDirectory, fileName)
        );

        for (const record of usageFile.records) {
          aggregate.records.push(record);
          GithubCopilotSessionService.addUsage(aggregate.totals, record);

          const moduleUsage = aggregate.byModule[record.module] ?? GithubCopilotSessionService.createEmptyUsage();
          GithubCopilotSessionService.addUsage(moduleUsage, record);
          aggregate.byModule[record.module] = moduleUsage;

          const modelUsage = aggregate.byModel[record.model] ?? GithubCopilotSessionService.createEmptyUsage();
          GithubCopilotSessionService.addUsage(modelUsage, record);
          aggregate.byModel[record.model] = modelUsage;
        }
      } catch {
        // Ignore malformed files so the aggregate endpoint remains available.
      }
    }

    aggregate.records.sort((left, right) => left.timestamp.localeCompare(right.timestamp));
    return aggregate;
  }

  public async createSession(options: GithubCopilotSessionOptions): Promise<GithubCopilotSession> {
    const client = new CopilotClient({
      gitHubToken: options.gitHubToken,
      useLoggedInUser: false
    });

    try {
      await client.start();
      const session = await client.createSession({
        model: options.model ?? 'auto',
        workingDirectory: options.workingDirectory,
        gitHubToken: options.gitHubToken,
        enableConfigDiscovery: true,
        onPermissionRequest: approveAll
      });

      const usage: GithubCopilotTokenUsage = {
        inputTokens: 0,
        outputTokens: 0,
        reasoningTokens: 0,
        cacheReadTokens: 0,
        cacheWriteTokens: 0,
        totalNanoAiu: 0,
        requestCount: 0
      };

      session.on('assistant.usage', (event) => {
        const tokenUsage: GithubCopilotTokenUsageEvent = {
          model: event.data.model,
          inputTokens: event.data.inputTokens ?? 0,
          outputTokens: event.data.outputTokens ?? 0,
          reasoningTokens: event.data.reasoningTokens ?? 0,
          cacheReadTokens: event.data.cacheReadTokens ?? 0,
          cacheWriteTokens: event.data.cacheWriteTokens ?? 0,
          totalNanoAiu: event.data.copilotUsage?.totalNanoAiu ?? 0
        };

        usage.inputTokens += tokenUsage.inputTokens;
        usage.outputTokens += tokenUsage.outputTokens;
        usage.reasoningTokens += tokenUsage.reasoningTokens;
        usage.cacheReadTokens += tokenUsage.cacheReadTokens;
        usage.cacheWriteTokens += tokenUsage.cacheWriteTokens;
        usage.totalNanoAiu += tokenUsage.totalNanoAiu;
        usage.requestCount += 1;
        GithubCopilotSessionService.persistTokenUsage(session.sessionId, options.metadata, tokenUsage);
        options.onTokenUsage?.(usage, tokenUsage);
      });

      return { client, session, usage };
    } catch (error) {
      await client.stop().catch(() => undefined);
      throw error;
    }
  }

  private static persistTokenUsage(
    sessionId: string,
    metadata: GithubCopilotTokenUsageMetadata,
    tokenUsage: GithubCopilotTokenUsageEvent
  ): void {
    const record: GithubCopilotTokenUsageRecord = {
      ...tokenUsage,
      timestamp: new Date().toISOString(),
      sessionId,
      ...metadata
    };

    try {
      const usagePath = GithubCopilotSessionService.getTokenUsagePath(metadata.module);
      const usageFile = GithubCopilotSessionService.readTokenUsageFile(usagePath);
      usageFile.records.push(record);
      fs.writeFileSync(
        usagePath,
        `${JSON.stringify(usageFile, null, 2)}\n`,
        'utf8'
      );
    } catch (error) {
      console.error('Unable to persist Copilot token usage.', error);
    }
  }

  private static getTokenUsagePath(moduleName: string): string {
    const safeModuleName = String(moduleName || 'unknown-module')
      .trim()
      .replace(/[^a-z0-9_-]/gi, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .toLowerCase() || 'unknown-module';

    return path.join(GithubCopilotSessionService.tokenUsageDirectory, `${safeModuleName}-token-usage.json`);
  }

  private static readTokenUsageFile(usagePath: string): GithubCopilotTokenUsageFile {
    try {
      const raw = fs.readFileSync(usagePath, 'utf8');
      const parsed = JSON.parse(raw) as Partial<GithubCopilotTokenUsageFile>;
      if (parsed.version === 1 && Array.isArray(parsed.records)) {
        return {
          version: 1,
          records: parsed.records
        };
      }
    } catch {
      // Initialize the file on first use or after an unreadable file.
    }

    fs.mkdirSync(path.dirname(usagePath), { recursive: true });
    return {
      version: 1,
      records: []
    };
  }

  private static createEmptyUsage(): GithubCopilotTokenUsage {
    return {
      inputTokens: 0,
      outputTokens: 0,
      reasoningTokens: 0,
      cacheReadTokens: 0,
      cacheWriteTokens: 0,
      totalNanoAiu: 0,
      requestCount: 0
    };
  }

  private static addUsage(usage: GithubCopilotTokenUsage, record: GithubCopilotTokenUsageEvent): void {
    usage.inputTokens += record.inputTokens;
    usage.outputTokens += record.outputTokens;
    usage.reasoningTokens += record.reasoningTokens;
    usage.cacheReadTokens += record.cacheReadTokens;
    usage.cacheWriteTokens += record.cacheWriteTokens;
    usage.totalNanoAiu += record.totalNanoAiu;
    usage.requestCount += 1;
  }
}
