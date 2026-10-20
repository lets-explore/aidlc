import express from 'express';
import path from 'path';
import os from 'os';
import fs from 'fs';
import { promises as fsPromises } from 'fs';
import dotenv from 'dotenv';

import { MonitorController } from './controllers/monitor.controller';
import { InitController } from './controllers/init.controller';
import { SpaddApiController } from './controllers/spadd.controller';
import { RepoController } from './controllers/repo.controller';
import { JobController } from './controllers/job.controller';
import { SecurityController } from './controllers/security.controller';
import { SettingsController } from './controllers/settings.controller';
import { ConfigureController } from './controllers/configure.controller';
import { AdaptController } from './controllers/adapt.controller';
import { WorkflowController } from './controllers/workflow.controller';
import { WorkflowHistoryController } from './controllers/workflow-history.controller';
import { ComplianceController } from './controllers/compliance.controller';
import { AboutController } from './controllers/about.controller';
import { VibeController } from './controllers/vibe.controller';
import { PlatformStoreService } from './services/platform-store.service';
import { WorkspaceService } from './services/workspace.service';
import { CommandRunnerService } from './services/command-runner.service';
import { RepoPlatformService } from './services/repo-platform.service';
import { NotificationService } from './services/notification.service';
import { allowRoles, buildSecurityAuthPipeline } from './middleware/security-auth.middleware';
import { buildLicenseCheckPipeline, getLicenseStatus } from './middleware/license-check.middleware';
import { exceptionLoggingMiddleware, requestLoggingMiddleware } from './middleware/logging.middleware';
import { AgentHarnessWrapper } from './sdkClients/agentHarnessWrapper';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Same-origin requests (production UI served from this app, or same-machine tools) send no Origin
// header and are unaffected. Only browser cross-origin callers must match this allowlist.
const DEFAULT_DEV_ORIGINS = ['http://localhost:5173', 'http://127.0.0.1:5173'];
const envOrigins = String(process.env.ALLOWED_ORIGINS ?? '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

// Cached per security-config.json mtime so the Security > Network Domain(s) field can be
// updated at runtime without restarting the server, without re-reading the file every request.
let cachedDomainOrigins: { mtimeMs: number; origins: string[] } | null = null;

function parseDomainTokens(domainValue: string): string[] {
  return domainValue
    .split(/[,;\s]+/)
    .map((token) => token.trim())
    .filter(Boolean);
}

function originsFromDomainToken(token: string): string[] {
  if (/^https?:\/\//i.test(token)) {
    return [token.replace(/\/$/, '')];
  }

  // The domain field stores a bare host (e.g. "app.corp.local"); accept either scheme
  // since the operator did not specify which the browser will be using.
  return [`https://${token}`, `http://${token}`];
}

function getConfiguredDomainOrigins(): string[] {
  const configPath = SecurityController.getConfigFilePath();

  try {
    const stats = fs.statSync(configPath);
    if (cachedDomainOrigins && cachedDomainOrigins.mtimeMs === stats.mtimeMs) {
      return cachedDomainOrigins.origins;
    }

    const raw = fs.readFileSync(configPath, 'utf8');
    const parsed = JSON.parse(raw) as { domain?: unknown };
    const domainValue = typeof parsed.domain === 'string' ? parsed.domain : '';
    const origins = parseDomainTokens(domainValue).flatMap(originsFromDomainToken);
    cachedDomainOrigins = { mtimeMs: stats.mtimeMs, origins };
    return origins;
  } catch {
    return cachedDomainOrigins?.origins ?? [];
  }
}

app.use((req, res, next) => {
  const requestOrigin = req.header('origin');
  const allowedOrigins = new Set([...DEFAULT_DEV_ORIGINS, ...envOrigins, ...getConfiguredDomainOrigins()]);

  if (requestOrigin && allowedOrigins.has(requestOrigin)) {
    res.header('Access-Control-Allow-Origin', requestOrigin);
    res.header('Vary', 'Origin');
  }
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-User-Id, X-User-Kid, X-Auth-User');
  next();
});

app.options('/{*splat}', (_req, res) => {
  res.sendStatus(204);
});

app.use(requestLoggingMiddleware);
app.use(express.json({ limit: '10mb' }));
app.use('/api', ...buildLicenseCheckPipeline());
app.use('/api', ...buildSecurityAuthPipeline());

const monitorController = MonitorController.create();

const spaddController = SpaddApiController.create();

const platformStore = new PlatformStoreService();
const workspaceService = new WorkspaceService();
const commandRunner = new CommandRunnerService();
const repoPlatformService = new RepoPlatformService(platformStore, workspaceService, commandRunner);
const repoController = RepoController.create(repoPlatformService);
const jobController = JobController.create(repoPlatformService);
const securityController = SecurityController.create();
const settingsController = SettingsController.create();
const configureController = ConfigureController.create();
const adaptController = AdaptController.create();
const complianceController = ComplianceController.create();
const adminOnly = allowRoles('Product Admin');
const engineerOrAdmin = allowRoles('Product Engineer', 'Product Admin');

async function resolveCodingAgent(): Promise<string> {
  const onboardingConfigPath = path.join(os.homedir(), '.spadd', '.configs', 'onboarding-config.json');

  try {
    const raw = await fsPromises.readFile(onboardingConfigPath, 'utf8');
    const config = JSON.parse(raw) as { codingAgent?: string };
    return String(config.codingAgent ?? '').trim() || 'copilot';
  } catch {
    return 'copilot';
  }
}

app.get('/api/ping', monitorController.ping);
app.get('/api/current-user', monitorController.currentUser);
app.get('/api/license', (_req, res) => {
  const status = getLicenseStatus();

  if (!status.valid) {
    res.status(200).json({ ok: true, valid: false, error: status.reason });
    return;
  }

  res.status(200).json({
    ok: true,
    valid: true,
    licenseId: status.payload.licenseId,
    licensedTo: status.payload.licensedTo,
    edition: status.payload.edition ?? 'standard',
    issuedAt: status.payload.issuedAt,
    expiresAt: status.payload.expiresAt
  });
});
app.get('/api/usage/copilot-tokens', adminOnly, async (_req, res) => {
  const agentHarnessWrapper = new AgentHarnessWrapper();
  await agentHarnessWrapper.initialize({ agentFrameworkSdk: await resolveCodingAgent() });
  res.status(200).json(agentHarnessWrapper.getAggregatedTokenUsage());
});
app.get('/api/telemetry/otlp', adminOnly, async (_req, res) => {
  const agentHarnessWrapper = new AgentHarnessWrapper();
  await agentHarnessWrapper.initialize({ agentFrameworkSdk: await resolveCodingAgent() });
  res.status(200).json(agentHarnessWrapper.getTelemetryTraces());
});
app.get('/api/notifications', engineerOrAdmin, (_req, res) => {
  res.status(200).json({ ok: true, notifications: NotificationService.getOpenNotifications() });
});
app.post('/api/notifications/close', engineerOrAdmin, (req, res) => {
  const capturedOn = String((req.body as { capturedOn?: unknown }).capturedOn ?? '').trim();
  if (!capturedOn) {
    res.status(400).json({ ok: false, error: 'capturedOn is required.' });
    return;
  }

  const notifications = NotificationService.closeNotification(capturedOn, res.locals.authUserId || 'system-user');
  res.status(200).json({ ok: true, notifications });
});
app.post('/api/notifications/clear-all', engineerOrAdmin, (_req, res) => {
  const notifications = NotificationService.closeAllNotifications(res.locals.authUserId || 'system-user');
  res.status(200).json({ ok: true, notifications });
});

app.get('/api/spadd/constitution', engineerOrAdmin, spaddController.getConstitution);
app.get('/api/spadd/constitution/default', engineerOrAdmin, spaddController.getDefaultConstitution);
app.post('/api/spadd/constitution', adminOnly, InitController.upsertConstitution);
app.post('/api/spadd/integrations/repo/clone', adminOnly, InitController.upsertRepositoryConnection);
app.get('/api/spadd/onboard/status', engineerOrAdmin, InitController.getOnboardStatus);
app.post('/api/spadd/onboard/factory-reset', adminOnly, InitController.factoryReset);
app.post('/api/spadd/onboard/agentic-orchestrator-sdk', adminOnly, InitController.upsertOnboardAgenticOrchestratorSdk);
app.post('/api/spadd/onboard/graphify', adminOnly, InitController.runOnboardGraphify);
app.post('/api/spadd/onboard/skills/import', adminOnly, InitController.importExternalSkill);
app.get('/api/spadd/onboard/graphify/graph.html', engineerOrAdmin, InitController.getOnboardGraphHtml);
app.post('/api/spadd/onboard/graphify/chat', engineerOrAdmin, InitController.runOnboardGraphifyChat);
app.get('/api/vibe/history', engineerOrAdmin, VibeController.getHistory);
app.get('/api/vibe/agents', engineerOrAdmin, VibeController.getAgents);
app.post('/api/vibe/commands', engineerOrAdmin, VibeController.runCommand);
app.get('/api/vibe/commands/:commandId/files/:fileId', engineerOrAdmin, VibeController.downloadGeneratedFile);
app.post('/api/spadd/onboard/technology-platform', adminOnly, InitController.upsertOnboardTechnologyPlatform);
app.get('/api/spadd/integrations/azure-devops/config', engineerOrAdmin, spaddController.getAzureDevOpsConnection);
app.post('/api/spadd/integrations/azure-devops/config', adminOnly, InitController.upsertAzureDevOpsConnection);
app.get('/api/spadd/features', engineerOrAdmin, spaddController.listFeatures);
app.get('/api/spadd/specs/:feature', engineerOrAdmin, spaddController.getSpecResult);
app.post('/api/spadd/execute', engineerOrAdmin, spaddController.execute);
app.post('/api/workflows/build/start', engineerOrAdmin, WorkflowController.start);
app.post('/api/workflows/build/status', engineerOrAdmin, WorkflowController.pollWorkflowStatus);
app.post('/api/workflows/build/restart', engineerOrAdmin, WorkflowController.restart);
app.post('/api/workflows/build/resume', engineerOrAdmin, WorkflowController.resume);
app.post('/api/workflows/build/kill', engineerOrAdmin, WorkflowController.kill);
app.get('/api/workflows/build/artifact', engineerOrAdmin, WorkflowHistoryController.fetchBugArtifact);
app.get('/api/workflows/history/count', engineerOrAdmin, WorkflowHistoryController.fetchWorkflowHistoryCount);
app.get('/api/workflows/history/recent', engineerOrAdmin, WorkflowHistoryController.fetchRecentWorkflowHistory);
app.get('/api/workflows/search', engineerOrAdmin, WorkflowHistoryController.searchWorkflowTargets);
app.get('/api/workflows/history/:runId', engineerOrAdmin, WorkflowHistoryController.fetchSpecificWorkflowHistory);

app.post('/api/repos', engineerOrAdmin, repoController.register);
app.get('/api/repos', engineerOrAdmin, repoController.list);
app.get('/api/repos/:repoId', engineerOrAdmin, repoController.get);
app.post('/api/repos/:repoId/clone', adminOnly, repoController.clone);
app.post('/api/repos/:repoId/pull', adminOnly, repoController.pull);
app.post('/api/repos/:repoId/speckit/init', engineerOrAdmin, repoController.initSpeckit);
app.post('/api/repos/:repoId/spadd/:step', engineerOrAdmin, repoController.runSpaddStep);
app.get('/api/repos/:repoId/jobs', engineerOrAdmin, repoController.listRepoJobs);

app.get('/api/jobs/:jobId', engineerOrAdmin, jobController.get);
app.get('/api/jobs/:jobId/logs', engineerOrAdmin, jobController.logs);

app.get('/api/security', adminOnly, securityController.getSecurityState);
app.get('/api/security/config-file', adminOnly, securityController.getConfigFile);

app.get('/api/security/domain', adminOnly, securityController.getDomain);
app.put('/api/security/domain', adminOnly, securityController.upsertDomain);

app.get('/api/security/users', adminOnly, securityController.listUsers);
app.post('/api/security/users', adminOnly, securityController.addUser);
app.delete('/api/security/users/:userId', adminOnly, securityController.removeUser);

app.get('/api/security/roles', adminOnly, securityController.listRoles);
app.post('/api/security/roles', adminOnly, securityController.upsertRoleAssignment);
app.delete('/api/security/roles/:userId', adminOnly, securityController.removeRoleAssignment);

app.get('/api/settings', adminOnly, settingsController.getSettings);
app.put('/api/settings', adminOnly, settingsController.upsertSettings);
app.get('/api/settings/config-file', adminOnly, settingsController.getConfigFile);

app.get('/api/configure', adminOnly, configureController.getConfigureState);
app.put('/api/configure/token-limits', adminOnly, configureController.upsertTokenLimits);
app.put('/api/configure/process-setup', adminOnly, configureController.upsertProcessSetup);
app.put('/api/configure/agent-prompts', adminOnly, configureController.upsertAgentPrompt);
app.get('/api/configure/agent-prompts/repo', adminOnly, configureController.getRepoAgentPrompts);
app.put('/api/configure/agent-prompts/repo', adminOnly, configureController.upsertRepoAgentPrompt);
app.get('/api/configure/templates', adminOnly, configureController.getTemplateRegistry);
app.get('/api/configure/git', adminOnly, configureController.getGitConfiguration);
app.put('/api/configure/git', adminOnly, configureController.updateGitConfiguration);
app.get('/api/configure/config-file', adminOnly, configureController.getConfigFile);
app.get('/api/configure/quota', adminOnly, configureController.getAccountQuota);

app.get('/api/adapt', engineerOrAdmin, adaptController.getAdaptState);
app.post('/api/adapt/steps/:step/trigger', adminOnly, adaptController.triggerStep);
app.post('/api/adapt/steps/respond', adminOnly, adaptController.respondStep);
app.post('/api/adapt/reset', adminOnly, adaptController.resetAdaptation);
app.post('/api/adapt/run-all', adminOnly, adaptController.runAllSteps);

app.get('/api/compliance/soc', engineerOrAdmin, complianceController.getSocAssessment);
app.get('/api/about/versions', adminOnly, AboutController.getVersions);

// ============================================
// Serve static files (React frontend)
// ============================================
const publicPath = path.join(process.cwd(), 'public');
app.use(express.static(publicPath));

// SPA fallback: serve index.html for any non-API route
// This allows React Router to handle client-side routing
app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'), (err) => {
    if (err) {
      // If index.html doesn't exist, send 404
      res.status(404).send('Frontend not built. Run: npm run build');
    }
  });
});

// Error-handling middleware must be registered last, after all routes.
app.use(exceptionLoggingMiddleware);

async function startServer() {
  app.listen(port, () => {
    console.log('Spadd Abstracted Proxy Server online on port ' + port);
  });
}

startServer();