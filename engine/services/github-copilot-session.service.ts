import { CopilotClient, CopilotSession, approveAll, type NamedProviderConfig, type ProviderModelConfig, type SystemMessageConfig } from '@github/copilot-sdk';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { NotificationService } from './notification.service';
import { propagation, context } from "@opentelemetry/api";
import type { CopilotByokProfile } from '../sdkClients/IAgentHarnessService';

export const TOKEN_LIMIT_EXCEEDED_CODE = 'TOKEN_LIMIT_EXCEEDED' as const;

// Distinguishable from generic errors so controllers can surface the exact message to the UI instead of masking it.
export class GithubCopilotTokenLimitExceededError extends Error {
  public readonly code = TOKEN_LIMIT_EXCEEDED_CODE;

  constructor(message: string) {
    super(message);
    this.name = 'GithubCopilotTokenLimitExceededError';
  }
}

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
  systemMessage?: SystemMessageConfig;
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
  workflowRunId?: string;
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

export type GithubCopilotTelemetryTraces = {
  path: string;
  exists: boolean;
  generatedAt: string;
  rawLines: string[];
};

export type GithubCopilotQuotaSnapshot = {
  isUnlimitedEntitlement: boolean;
  entitlementRequests: number;
  usedRequests: number;
  remainingPercentage: number;
  resetDate: string | null;
};

export class GithubCopilotSessionService {
  private static readonly tokenUsageDirectory = path.join(os.homedir(), '.spadd', '.tokens');
  private static readonly agentConfigPath = path.join(os.homedir(), '.spadd', '.configs', 'agent-config.json');
  private static readonly telemetryFilePath = process.env.TELEMETRY_FILE_PATH
    || path.join(os.homedir(), '.spadd', '.traces', 'traces.json');
  private byokSessionDefaults: { model: string; providers: NamedProviderConfig[]; models: ProviderModelConfig[] } = {
    model: 'auto',
    providers: [],
    models: []
  };

  public setByokProfiles(profiles: readonly CopilotByokProfile[], activeProfileId = ''): void {
    const usableProfiles = profiles.filter((profile) => profile.id && profile.name && profile.baseUrl && profile.modelId);
    const activeProfile = usableProfiles.find((profile) => profile.id === activeProfileId);
    this.byokSessionDefaults = {
      model: activeProfile ? `${activeProfile.id}/${activeProfile.modelId}` : 'auto',
      providers: usableProfiles.map((profile) => ({
        name: profile.id,
        type: profile.type,
        baseUrl: profile.baseUrl,
        ...(profile.apiKey ? { apiKey: profile.apiKey } : {}),
        ...(profile.wireApi ? { wireApi: profile.wireApi } : {}),
        ...(profile.type === 'azure' && profile.azureApiVersion
          ? { azure: { apiVersion: profile.azureApiVersion } }
          : {})
      })),
      models: usableProfiles.map((profile) => ({
        id: profile.modelId,
        provider: profile.id,
        modelId: profile.modelId,
        wireModel: profile.wireModel || profile.modelId,
        name: profile.name,
        maxContextWindowTokens: 128000
      }))
    };
  }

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
      .filter((fileName) => fileName.includes('-token-usage') && fileName.endsWith('.json'));

    for (const fileName of usageFiles) {
      try {
        const usageFile = GithubCopilotSessionService.readTokenUsageFile(
          path.join(GithubCopilotSessionService.tokenUsageDirectory, fileName)
        );
        const workflowRunId = fileName.startsWith('workflow-token-usage-') && fileName.endsWith('.json')
          ? fileName.slice('workflow-token-usage-'.length, -'.json'.length)
          : undefined;

        for (const record of usageFile.records) {
          const aggregatedRecord = workflowRunId ? { ...record, workflowRunId } : record;
          aggregate.records.push(aggregatedRecord);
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

  public getTelemetryTraces(): GithubCopilotTelemetryTraces {
    const telemetryPath = GithubCopilotSessionService.telemetryFilePath;

    if (!fs.existsSync(telemetryPath)) {
      return {
        path: telemetryPath,
        exists: false,
        generatedAt: new Date().toISOString(),
        rawLines: []
      };
    }

    const fileContent = fs.readFileSync(telemetryPath, 'utf8');
    const rawLines = GithubCopilotSessionService.splitTopLevelJsonObjects(fileContent);

    return {
      path: telemetryPath,
      exists: true,
      generatedAt: new Date().toISOString(),
      rawLines
    };
  }

  // The file exporter appends pretty-printed (multi-line) JSON objects back-to-back rather than
  // one compact object per line, so entries must be split by brace depth instead of by newline.
  private static splitTopLevelJsonObjects(content: string): string[] {
    const objects: string[] = [];
    let depth = 0;
    let objectStart = -1;
    let insideString = false;
    let isEscaped = false;

    for (let index = 0; index < content.length; index += 1) {
      const char = content[index];

      if (insideString) {
        if (isEscaped) {
          isEscaped = false;
        } else if (char === '\\') {
          isEscaped = true;
        } else if (char === '"') {
          insideString = false;
        }
        continue;
      }

      if (char === '"') {
        insideString = true;
        continue;
      }

      if (char === '{') {
        if (depth === 0) {
          objectStart = index;
        }
        depth += 1;
        continue;
      }

      if (char === '}') {
        depth -= 1;
        if (depth === 0 && objectStart !== -1) {
          objects.push(content.slice(objectStart, index + 1));
          objectStart = -1;
        }
      }
    }

    return objects;
  }

  public async getAccountQuota(gitHubToken: string): Promise<Record<string, GithubCopilotQuotaSnapshot>> {
    const client = new CopilotClient({
      gitHubToken,
      useLoggedInUser: false
    });

    try {
      await client.start();
      const { quotaSnapshots } = await client.rpc.account.getQuota({ gitHubToken });

      const snapshots: Record<string, GithubCopilotQuotaSnapshot> = {};
      for (const [quotaType, snapshot] of Object.entries(quotaSnapshots)) {
        if (!snapshot) {
          continue;
        }

        snapshots[quotaType] = {
          isUnlimitedEntitlement: snapshot.isUnlimitedEntitlement,
          entitlementRequests: snapshot.entitlementRequests,
          usedRequests: snapshot.usedRequests,
          remainingPercentage: snapshot.remainingPercentage,
          resetDate: snapshot.resetDate ?? null
        };
      }

      return snapshots;
    } finally {
      await client.stop().catch(() => undefined);
    }
  }

  public async createSession(options: GithubCopilotSessionOptions): Promise<GithubCopilotSession> {
    fs.mkdirSync(path.dirname(GithubCopilotSessionService.telemetryFilePath), { recursive: true });

    const client = new CopilotClient({
      gitHubToken: options.gitHubToken,
      useLoggedInUser: false,
      telemetry: {
        exporterType: 'file',
        filePath: GithubCopilotSessionService.telemetryFilePath,
      },
      onGetTraceContext: () => {
        const carrier: Record<string, string> = {};
        propagation.inject(context.active(), carrier);
        return carrier; // { traceparent: "00-...", tracestate: "..." }
      },
    });

    try {
      await client.start();
      const session = await client.createSession({
        model: options.model ?? this.byokSessionDefaults.model,
        systemMessage: options.systemMessage,
        workingDirectory: options.workingDirectory,
        gitHubToken: options.gitHubToken,
        providers: this.byokSessionDefaults.providers.length ? this.byokSessionDefaults.providers : undefined,
        models: this.byokSessionDefaults.models.length ? this.byokSessionDefaults.models : undefined,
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
      const { sessionTokenLimit, workItemTokenLimit } = GithubCopilotSessionService.readTokenLimits();
      let activityTokenUsage = workItemTokenLimit !== null
        ? GithubCopilotSessionService.getActivityTokenUsage(options.metadata.module, options.metadata.activity)
        : 0;

      // Event listener throws are never seen by callers awaiting sendAndWait, so surface
      // the limit breach by rejecting a promise raced against every sendAndWait call instead.
      let limitExceededError: Error | null = null;
      let limitEnforced = false;
      let rejectOnLimitExceeded: ((error: Error) => void) | null = null;
      const limitExceededPromise = new Promise<never>((_, reject) => {
        rejectOnLimitExceeded = reject;
      });
      limitExceededPromise.catch(() => undefined);

      session.on('assistant.usage', (event) => {
        if (limitEnforced) {
          return;
        }

        const tokenUsage: GithubCopilotTokenUsageEvent = {
          model: event.data.model,
          inputTokens: event.data.inputTokens ?? 0,
          outputTokens: event.data.outputTokens ?? 0,
          reasoningTokens: event.data.reasoningTokens ?? 0,
          cacheReadTokens: event.data.cacheReadTokens ?? 0,
          cacheWriteTokens: event.data.cacheWriteTokens ?? 0,
          totalNanoAiu: event.data.copilotUsage?.totalNanoAiu ?? 0
        };

        const nextSessionTokenUsage = usage.inputTokens + usage.outputTokens + tokenUsage.inputTokens + tokenUsage.outputTokens;
        const nextActivityTokenUsage = activityTokenUsage + tokenUsage.inputTokens + tokenUsage.outputTokens;

        if (sessionTokenLimit !== null && nextSessionTokenUsage > sessionTokenLimit) {
          limitExceededError = new GithubCopilotTokenLimitExceededError(
            `Copilot session token limit exceeded, ${sessionTokenLimit} limit exceeded for session "${session.sessionId}".`
          );
        } else if (workItemTokenLimit !== null && nextActivityTokenUsage > workItemTokenLimit) {
          limitExceededError = new GithubCopilotTokenLimitExceededError(
            `Copilot work item token limit exceeded. ${workItemTokenLimit} limit exceeded for activity "${options.metadata.activity}".`
          );
        }

        if (limitExceededError) {
          limitEnforced = true;
          NotificationService.addNotification(limitExceededError.message);
          rejectOnLimitExceeded?.(limitExceededError);
          void client.stop();
          return;
        }

        activityTokenUsage = nextActivityTokenUsage;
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

      const originalSendAndWait = session.sendAndWait.bind(session);
      session.sendAndWait = ((...args: Parameters<typeof session.sendAndWait>) =>
        Promise.race([originalSendAndWait(...args), limitExceededPromise])
      ) as typeof session.sendAndWait;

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

  private static readTokenLimits(): { sessionTokenLimit: number | null; workItemTokenLimit: number | null } {
    try {
      const raw = fs.readFileSync(GithubCopilotSessionService.agentConfigPath, 'utf8');
      const parsed = JSON.parse(raw) as {
        tokenLimits?: {
          sessionTokenLimit?: unknown;
          workItemTokenLimit?: unknown;
        };
      };

      return {
        sessionTokenLimit: GithubCopilotSessionService.sanitizeTokenLimit(parsed.tokenLimits?.sessionTokenLimit),
        workItemTokenLimit: GithubCopilotSessionService.sanitizeTokenLimit(parsed.tokenLimits?.workItemTokenLimit)
      };
    } catch {
      return { sessionTokenLimit: null, workItemTokenLimit: null };
    }
  }

  private static sanitizeTokenLimit(value: unknown): number | null {
    if (typeof value === 'number' && Number.isInteger(value) && value >= 0) {
      return value;
    }

    if (typeof value === 'string' && value.trim().length > 0) {
      const parsedValue = Number.parseInt(value.trim(), 10);
      if (Number.isInteger(parsedValue) && parsedValue >= 0) {
        return parsedValue;
      }
    }

    return null;
  }

  private static getActivityTokenUsage(moduleName: string, activity: string): number {
    const usageFile = GithubCopilotSessionService.readTokenUsageFile(
      GithubCopilotSessionService.getTokenUsagePath(moduleName)
    );

    return usageFile.records
      .filter((record) => record.activity === activity)
      .reduce((total, record) => total + record.inputTokens + record.outputTokens, 0);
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
