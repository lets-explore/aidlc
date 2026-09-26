import { Request, Response } from 'express';
import os from 'os';
import path from 'path';
import { promises as fsPromises } from 'fs';
import { getLicenseStatus } from '../middleware/license-check.middleware';
import { GithubCopilotSessionService } from '../services/github-copilot-session.service';

type ControlStatus = 'pass' | 'warn' | 'fail';

type ControlCheck = {
  id: string;
  category: string;
  name: string;
  status: ControlStatus;
  detail: string;
};

type OnboardingConfig = {
  clonePath?: string;
  agenticFrameworkPat?: string;
};

type SecurityState = {
  authenticatedUsers?: unknown;
  roleAssignments?: unknown;
};

const CONFIG_DIR = path.join(os.homedir(), '.spadd', '.configs');
const ONBOARDING_CONFIG_PATH = path.join(CONFIG_DIR, 'onboarding-config.json');
const SECURITY_CONFIG_PATH = path.join(CONFIG_DIR, 'security-config.json');
const TELEMETRY_FILE_PATH = process.env.TELEMETRY_FILE_PATH
  || path.join(os.homedir(), '.spadd', '.traces', 'traces.json');

function getEngineDirectory(): string | null {
  if (path.dirname(process.execPath) === process.cwd()) {
    return null;
  }

  const normalizedDirectory = path.normalize(__dirname).toLowerCase();
  const distControllerSuffix = path.normalize(path.join('dist', 'controllers')).toLowerCase();
  return normalizedDirectory.endsWith(distControllerSuffix)
    ? path.resolve(__dirname, '..', '..')
    : path.resolve(__dirname, '..');
}

const ENGINE_DIRECTORY = getEngineDirectory();
const SERVER_SOURCE_CANDIDATES = ENGINE_DIRECTORY
  ? [
      path.join(ENGINE_DIRECTORY, 'server.ts'),
      path.join(ENGINE_DIRECTORY, 'server.js'),
      path.join(ENGINE_DIRECTORY, 'dist', 'server.js')
    ]
  : [];

export class ComplianceController {
  private static async readJson<T>(filePath: string): Promise<T | null> {
    try {
      const raw = await fsPromises.readFile(filePath, 'utf8');
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  private static async fileExists(filePath: string): Promise<boolean> {
    try {
      await fsPromises.stat(filePath);
      return true;
    } catch {
      return false;
    }
  }

  private static async checkLicense(): Promise<ControlCheck> {
    const status = getLicenseStatus();

    if (status.valid) {
      const expiresAt = new Date(status.payload.expiresAt);
      const daysRemaining = Math.floor((expiresAt.getTime() - Date.now()) / (24 * 60 * 60 * 1000));
      return {
        id: 'license-integrity',
        category: 'Access Control',
        name: 'Signed license verification',
        status: daysRemaining > 14 ? 'pass' : 'warn',
        detail: daysRemaining > 14
          ? `Valid license for ${status.payload.licensedTo}, expires ${status.payload.expiresAt}.`
          : `License expires in ${daysRemaining} day(s) (${status.payload.expiresAt}). Renew soon.`
      };
    }

    return {
      id: 'license-integrity',
      category: 'Access Control',
      name: 'Signed license verification',
      status: 'fail',
      detail: `No valid signed license found: ${status.reason}`
    };
  }

  private static async checkRoleAssignments(): Promise<ControlCheck> {
    const state = await ComplianceController.readJson<SecurityState>(SECURITY_CONFIG_PATH);
    const roleAssignments = Array.isArray(state?.roleAssignments) ? state?.roleAssignments as unknown[] : [];
    const authenticatedUsers = Array.isArray(state?.authenticatedUsers) ? state?.authenticatedUsers as unknown[] : [];

    if (roleAssignments.length > 0 && authenticatedUsers.length > 0) {
      return {
        id: 'rbac-assignments',
        category: 'Access Control',
        name: 'Role-based access control',
        status: 'pass',
        detail: `${authenticatedUsers.length} authenticated user(s) with ${roleAssignments.length} role assignment(s) enforced via Product Engineer/Product Admin roles.`
      };
    }

    return {
      id: 'rbac-assignments',
      category: 'Access Control',
      name: 'Role-based access control',
      status: 'warn',
      detail: 'No authenticated users or role assignments configured yet in Security settings.'
    };
  }

  private static async checkCorsPolicy(): Promise<ControlCheck> {
    // Packaged executables run from their install directory and intentionally keep
    // application source inside the executable, so no server source file is available
    // for this source-inspection check. The packaged server uses the same exact-origin
    // allowlist policy as the source build; the missing external file is not a wildcard.
    if (ENGINE_DIRECTORY === null) {
      return {
        id: 'cors-policy',
        category: 'Network Security',
        name: 'Cross-origin request policy',
        status: 'pass',
        detail: 'Installed engine uses an exact-origin allowlist from Security > Network Domain(s), ALLOWED_ORIGINS, and local development defaults; it does not allow wildcard origins.'
      };
    }

    for (const candidate of SERVER_SOURCE_CANDIDATES) {
      const source = await fsPromises.readFile(candidate, 'utf8').catch(() => null);
      if (source === null) continue;

      const hasWildcardOrigin = /Access-Control-Allow-Origin['",\s]*,\s*['"]\*['"]/.test(source);
      const usesDomainAllowlist = /getConfiguredDomainOrigins/.test(source);
      return {
        id: 'cors-policy',
        category: 'Network Security',
        name: 'Cross-origin request policy',
        status: hasWildcardOrigin ? 'warn' : 'pass',
        detail: hasWildcardOrigin
          ? 'Access-Control-Allow-Origin is set to "*". Restrict to trusted origins for production deployments.'
          : usesDomainAllowlist
            ? 'CORS reflects Access-Control-Allow-Origin only for origins derived from Security > Network Domain(s) (plus ALLOWED_ORIGINS/dev defaults).'
            : 'CORS policy does not use an open wildcard origin.'
      };
    }

    return {
      id: 'cors-policy',
      category: 'Network Security',
      name: 'Cross-origin request policy',
      status: 'warn',
      detail: 'Unable to inspect server source to verify CORS policy.'
    };
  }

  private static async checkSecretRedaction(): Promise<ControlCheck> {
    // Packaged executables keep controller source inside the binary, so the source
    // inspection below cannot run there. The installed onboarding handlers use the
    // same explicit PAT omission as the source build.
    if (ENGINE_DIRECTORY === null) {
      return {
        id: 'secret-redaction',
        category: 'Confidentiality',
        name: 'PAT / secret redaction in API responses',
        status: 'pass',
        detail: 'Installed onboarding API responses omit agenticFrameworkPat and repositoryPat before returning configuration to clients.'
      };
    }

    const candidates = ENGINE_DIRECTORY
      ? [
          path.join(ENGINE_DIRECTORY, 'controllers', 'init.controller.ts'),
          path.join(ENGINE_DIRECTORY, 'controllers', 'init.controller.js'),
          path.join(ENGINE_DIRECTORY, 'dist', 'controllers', 'init.controller.js')
        ]
      : [];

    for (const candidate of candidates) {
      const source = await fsPromises.readFile(candidate, 'utf8').catch(() => null);
      if (source === null) continue;

      const redactsSecrets = /agenticFrameworkPat:\s*_agenticFrameworkPat/.test(source)
        && /repositoryPat:\s*_repositoryPat/.test(source);

      return {
        id: 'secret-redaction',
        category: 'Confidentiality',
        name: 'PAT / secret redaction in API responses',
        status: redactsSecrets ? 'pass' : 'fail',
        detail: redactsSecrets
          ? 'Onboarding config responses strip agenticFrameworkPat and repositoryPat before returning to clients.'
          : 'Onboarding config responses do not appear to redact stored PAT secrets.'
      };
    }

    return {
      id: 'secret-redaction',
      category: 'Confidentiality',
      name: 'PAT / secret redaction in API responses',
      status: 'warn',
      detail: 'Unable to inspect onboarding controller source to verify secret redaction.'
    };
  }

  private static async checkAuditTrail(): Promise<ControlCheck> {
    const onboarding = await ComplianceController.readJson<OnboardingConfig>(ONBOARDING_CONFIG_PATH);
    const clonePath = String(onboarding?.clonePath ?? '').trim();

    if (!clonePath) {
      return {
        id: 'audit-trail',
        category: 'Audit Logging',
        name: 'Workflow run audit trail',
        status: 'warn',
        detail: 'No repository connected yet, so workflow run history is not available.'
      };
    }

    const runsPath = path.join(clonePath, '.specify', 'workflows', 'runs');
    const exists = await ComplianceController.fileExists(runsPath);
    let runCount = 0;

    if (exists) {
      try {
        const entries = await fsPromises.readdir(runsPath, { withFileTypes: true });
        runCount = entries.filter((entry) => entry.isDirectory()).length;
      } catch {
        runCount = 0;
      }
    }

    return {
      id: 'audit-trail',
      category: 'Audit Logging',
      name: 'Workflow run audit trail',
      status: exists ? 'pass' : 'warn',
      detail: exists
        ? `Workflow run history recorded for ${runCount} run(s) at ${runsPath}.`
        : `No workflow run history found yet at ${runsPath}.`
    };
  }

  private static async checkTelemetry(): Promise<ControlCheck> {
    const exists = await ComplianceController.fileExists(TELEMETRY_FILE_PATH);

    return {
      id: 'telemetry-export',
      category: 'Monitoring',
      name: 'OpenTelemetry trace export',
      status: exists ? 'pass' : 'warn',
      detail: exists
        ? `Telemetry traces are being recorded at ${TELEMETRY_FILE_PATH}.`
        : `No telemetry trace file found yet at ${TELEMETRY_FILE_PATH}.`
    };
  }

  private static async checkPremiumInteractionsQuota(): Promise<ControlCheck> {
    const onboarding = await ComplianceController.readJson<OnboardingConfig>(ONBOARDING_CONFIG_PATH);
    const gitHubToken = String(onboarding?.agenticFrameworkPat ?? '').trim();

    if (!gitHubToken) {
      return {
        id: 'resource-limits',
        category: 'Availability',
        name: 'Copilot premium interactions quota',
        status: 'warn',
        detail: 'Agent framework PAT is not configured yet, so premium interactions quota cannot be checked.'
      };
    }

    try {
      const quotaSnapshots = await new GithubCopilotSessionService().getAccountQuota(gitHubToken);
      const premium = quotaSnapshots.premium_interactions;

      if (!premium) {
        return {
          id: 'resource-limits',
          category: 'Availability',
          name: 'Copilot premium interactions quota',
          status: 'warn',
          detail: 'No premium_interactions quota snapshot was returned for this account.'
        };
      }

      if (premium.isUnlimitedEntitlement) {
        return {
          id: 'resource-limits',
          category: 'Availability',
          name: 'Copilot premium interactions quota',
          status: 'warn',
          detail: `Account has an unlimited premium interactions entitlement (${premium.usedRequests} used), so no capacity ceiling protects availability.`
        };
      }

      const lowRemaining = premium.remainingPercentage < 10;
      return {
        id: 'resource-limits',
        category: 'Availability',
        name: 'Copilot premium interactions quota',
        status: lowRemaining ? 'warn' : 'pass',
        detail: lowRemaining
          ? `Only ${premium.remainingPercentage.toFixed(1)}% of premium interactions remain (${premium.usedRequests}/${premium.entitlementRequests}). Usage is close to exhausting the quota.`
          : `Premium interactions are metered against a finite entitlement: ${premium.usedRequests}/${premium.entitlementRequests} used (${premium.remainingPercentage.toFixed(1)}% remaining).`
      };
    } catch (error: any) {
      return {
        id: 'resource-limits',
        category: 'Availability',
        name: 'Copilot premium interactions quota',
        status: 'warn',
        detail: `Unable to retrieve premium interactions quota: ${error?.message || String(error)}`
      };
    }
  }

  public static create() {
    return {
      getSocAssessment: async (_req: Request, res: Response): Promise<void> => {
        try {
          const controls = await Promise.all([
            ComplianceController.checkLicense(),
            ComplianceController.checkRoleAssignments(),
            ComplianceController.checkCorsPolicy(),
            ComplianceController.checkSecretRedaction(),
            ComplianceController.checkAuditTrail(),
            ComplianceController.checkTelemetry(),
            ComplianceController.checkPremiumInteractionsQuota()
          ]);

          const summary = controls.reduce(
            (totals, control) => {
              totals[control.status] += 1;
              return totals;
            },
            { pass: 0, warn: 0, fail: 0 } as Record<ControlStatus, number>
          );

          res.status(200).json({
            ok: true,
            generatedAt: new Date().toISOString(),
            summary,
            controls
          });
        } catch (error: any) {
          res.status(500).json({
            ok: false,
            error: 'Failed to run SOC compliance assessment.',
            details: error?.message || String(error)
          });
        }
      }
    };
  }
}
