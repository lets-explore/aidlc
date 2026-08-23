type OnboardMenuViewProps = {
  baseUrl: string;
  currentUserKid: string;
};

type OnboardStep = {
  id: number;
  title: string;
  detail: string;
  done: boolean;
  icon: JSX.Element;
};

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useToastService } from '../services/toast.service';

type OnboardStatusResponse = {
  ok: boolean;
  onboarding?: {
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
    };
    completedSteps: number;
    totalSteps: number;
  };
  error?: string;
};

type OnboardAgenticSdkInitializeResponse = {
  ok: boolean;
  initializeResponse?: string;
  error?: string;
};

type OnboardGraphifyResponse = {
  ok: boolean;
  graphifyResponse?: string;
  error?: string;
  details?: string;
};

type EndurIntegrationStatusResponse = {
  ok: boolean;
  dbSchema?: {
    done: boolean;
    tableCount: number;
    fetchedAt: string;
  };
  jvsApiSchema?: {
    done: boolean;
    jvsApiUrl: string;
    fetchedAt: string;
  };
  error?: string;
};

type EndurDbSchemaResponse = {
  ok: boolean;
  tableCount?: number;
  error?: string;
};

type EndurJvsSchemaResponse = {
  ok: boolean;
  endpointCount?: number;
  error?: string;
};

export default function OnboardMenuView({ baseUrl, currentUserKid }: OnboardMenuViewProps) {
  const [repoProvider, setRepoProvider] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [repoBranch, setRepoBranch] = useState('main');
  const [repoPat, setRepoPat] = useState('');
  const [repoConnected, setRepoConnected] = useState(false);
  const [connectingRepo, setConnectingRepo] = useState(false);
  const [framework, setFramework] = useState('');
  const [ctrmPlatform, setCtrmPlatform] = useState('');
  const [ctrmVersion, setCtrmVersion] = useState('');
  const [codingAgent, setCodingAgent] = useState('');
  const [agenticFrameworkPat, setAgenticFrameworkPat] = useState('');
  const [repoCloned, setRepoCloned] = useState(false);
  const [repoIndexed, setRepoIndexed] = useState(false);
  const [orchestratorConfigured, setOrchestratorConfigured] = useState(false);
  const [agenticFrameworkPatConfigured, setAgenticFrameworkPatConfigured] = useState(false);
  const [initializingAgenticSdk, setInitializingAgenticSdk] = useState(false);
  const [initializingFrameworkSetup, setInitializingFrameworkSetup] = useState(false);
  const [initializingTechnologyPlatform, setInitializingTechnologyPlatform] = useState(false);
  const [graphifyingCodebase, setGraphifyingCodebase] = useState(false);
  const [graphifyIgnoredFolders, setGraphifyIgnoredFolders] = useState('');
  const [frameworkConfigured, setFrameworkConfigured] = useState(false);
  const [technologyPlatformConfigured, setTechnologyPlatformConfigured] = useState(false);
  const [endurDbConnectionString, setEndurDbConnectionString] = useState('');
  const [endurDbSchemaFetched, setEndurDbSchemaFetched] = useState(false);
  const [endurDbSchemaTableCount, setEndurDbSchemaTableCount] = useState(0);
  const [fetchingEndurDbSchema, setFetchingEndurDbSchema] = useState(false);
  const [endurJvsApiUrl, setEndurJvsApiUrl] = useState('');
  const [endurJvsSchemaFetched, setEndurJvsSchemaFetched] = useState(false);
  const [fetchingEndurJvsSchema, setFetchingEndurJvsSchema] = useState(false);
  const { showErrorToast, showInfoToast, Toast } = useToastService({ durationMs: 5000, className: 'security-toast' });

  const normalizedBaseUrl = useMemo(() => baseUrl.replace(/\/$/, ''), [baseUrl]);

  const parseJsonOrThrow = useCallback(async <T,>(response: Response): Promise<T> => {
    const payload = (await response.json()) as T;
    if (!response.ok) {
      const maybeError = payload as { error?: string; details?: string };
      const errorMessage = maybeError.error || `Request failed with status ${response.status}`;
      const detailsMessage = String(maybeError.details ?? '').trim();
      throw new Error(detailsMessage ? `${errorMessage} ${detailsMessage}` : errorMessage);
    }

    return payload;
  }, []);

  const request = useCallback(
    async <T,>(path: string, init?: RequestInit): Promise<T> => {
      const url = `${normalizedBaseUrl}${path}`;
      const response = await fetch(url, {
        ...init,
        headers: {
          'Content-Type': 'application/json',
          'x-user-kid': currentUserKid || 'system-user',
          ...(init?.headers || {})
        }
      });

      return parseJsonOrThrow<T>(response);
    },
    [currentUserKid, normalizedBaseUrl, parseJsonOrThrow]
  );

  const loadOnboardingStatus = useCallback(async (): Promise<void> => {
    try {
      const response = await request<OnboardStatusResponse>('/api/spadd/onboard/status');
      const onboarding = response.onboarding;

      if (onboarding) {
        setRepoProvider(onboarding.cloneRepo.provider);
        setRepoUrl(onboarding.cloneRepo.repositoryUrl);
        try {
          const parsedRepositoryUrl = new URL(onboarding.cloneRepo.repositoryUrl);
          setRepoBranch(parsedRepositoryUrl.hash.replace(/^#/, '') || 'main');
        } catch {
          setRepoBranch('main');
        }
        setRepoConnected(onboarding.cloneRepo.done);
        setRepoCloned(onboarding.cloneRepo.done);
        setOrchestratorConfigured(onboarding.agenticOrchestratorSdk.done);
        setAgenticFrameworkPatConfigured(onboarding.agenticOrchestratorSdk.agenticFrameworkPatConfigured);
        setRepoIndexed(onboarding.indexCodebase.done);
        setFramework(onboarding.frameworkSetup.framework);
        setCtrmPlatform(onboarding.technologyPlatform.ctrmPlatform);
        setCtrmVersion(onboarding.technologyPlatform.ctrmVersion);
        setCodingAgent(onboarding.agenticOrchestratorSdk.codingAgent);
        setFrameworkConfigured(onboarding.frameworkSetup.done);
        setTechnologyPlatformConfigured(onboarding.technologyPlatform.done);
        setGraphifyIgnoredFolders(onboarding.indexCodebase.graphifyIgnoredFolders.join(', '));
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
    }
  }, [request, showErrorToast]);

  useEffect(() => {
    void loadOnboardingStatus();
  }, [loadOnboardingStatus]);

  const loadEndurIntegrationStatus = useCallback(async (): Promise<void> => {
    try {
      const response = await request<EndurIntegrationStatusResponse>('/api/spadd/onboard/endur/status');

      setEndurDbSchemaFetched(Boolean(response.dbSchema?.done));
      setEndurDbSchemaTableCount(response.dbSchema?.tableCount ?? 0);
      setEndurJvsSchemaFetched(Boolean(response.jvsApiSchema?.done));
      setEndurJvsApiUrl((current) => current || response.jvsApiSchema?.jvsApiUrl || '');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
    }
  }, [request, showErrorToast]);

  useEffect(() => {
    if (ctrmPlatform === 'Endur') {
      void loadEndurIntegrationStatus();
    }
  }, [ctrmPlatform, loadEndurIntegrationStatus]);

  const fetchEndurDbSchema = useCallback(async (): Promise<void> => {
    const nextConnectionString = endurDbConnectionString.trim();

    if (!nextConnectionString) {
      return;
    }

    setFetchingEndurDbSchema(true);

    try {
      const response = await request<EndurDbSchemaResponse>('/api/spadd/onboard/endur/db-schema', {
        method: 'POST',
        body: JSON.stringify({ connectionString: nextConnectionString })
      });

      setEndurDbSchemaFetched(true);
      setEndurDbSchemaTableCount(response.tableCount ?? 0);
      showInfoToast(`Fetched schema for ${response.tableCount ?? 0} table(s).`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
      setEndurDbSchemaFetched(false);
    } finally {
      setFetchingEndurDbSchema(false);
    }
  }, [endurDbConnectionString, request, showErrorToast, showInfoToast]);

  const fetchEndurJvsApiSchema = useCallback(async (): Promise<void> => {
    const nextJvsApiUrl = endurJvsApiUrl.trim();

    if (!nextJvsApiUrl) {
      return;
    }

    setFetchingEndurJvsSchema(true);

    try {
      const response = await request<EndurJvsSchemaResponse>('/api/spadd/onboard/endur/jvs-schema', {
        method: 'POST',
        body: JSON.stringify({ jvsApiUrl: nextJvsApiUrl })
      });

      setEndurJvsSchemaFetched(true);
      showInfoToast(`Fetched JVS API schema (${response.endpointCount ?? 0} endpoint reference(s) found).`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
      setEndurJvsSchemaFetched(false);
    } finally {
      setFetchingEndurJvsSchema(false);
    }
  }, [endurJvsApiUrl, request, showErrorToast, showInfoToast]);

  const resetSubsequentSteps = useCallback((stepNumber: number): void => {
    if (stepNumber <= 1) {
      setOrchestratorConfigured(false);
      setAgenticFrameworkPatConfigured(false);
      setCodingAgent('');
      setAgenticFrameworkPat('');
    }

    if (stepNumber <= 2) {
      setFrameworkConfigured(false);
      setFramework('');
    }

    if (stepNumber <= 3) {
      setTechnologyPlatformConfigured(false);
      setCtrmPlatform('');
      setCtrmVersion('');
      setEndurDbConnectionString('');
      setEndurDbSchemaFetched(false);
      setEndurDbSchemaTableCount(0);
      setEndurJvsApiUrl('');
      setEndurJvsSchemaFetched(false);
    }

    if (stepNumber <= 4) {
      setRepoIndexed(false);
    }
  }, []);

  const connectRepository = useCallback(async (): Promise<void> => {
    const nextRepoUrl = repoUrl.trim();
    const nextRepoBranch = repoBranch.trim();
    const nextRepoPat = repoPat.trim();

    if (!repoProvider || !nextRepoUrl || !nextRepoBranch || !nextRepoPat) {
      return;
    }

    if (repoCloned) {
      const confirmed = window.confirm('This repository is already cloned. Re-cloning can reset system state. Do you want to continue?');
      if (!confirmed) {
        return;
      }
    }

    setConnectingRepo(true);

    try {
      const nextRepositoryUrl = nextRepoUrl.includes('#')
        ? nextRepoUrl
        : `${nextRepoUrl}#${nextRepoBranch}`;

      await request('/api/spadd/integrations/repo/clone', {
        method: 'POST',
        body: JSON.stringify({
          provider: repoProvider,
          repositoryUrl: nextRepositoryUrl,
          repositoryPat: nextRepoPat
        })
      });

      setRepoConnected(true);
      setRepoCloned(true);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
      setRepoConnected(false);
    } finally {
      setConnectingRepo(false);
    }
  }, [repoBranch, repoCloned, repoPat, repoProvider, repoUrl, request, showErrorToast]);

  const initializeAgenticSdk = useCallback(async (): Promise<void> => {
    const nextCodingAgent = codingAgent.trim();
    const nextAgenticFrameworkPat = agenticFrameworkPat.trim();

    if (!nextCodingAgent || !nextAgenticFrameworkPat) {
      return;
    }

    setInitializingAgenticSdk(true);

    try {
      const response = await request<OnboardAgenticSdkInitializeResponse>('/api/spadd/onboard/agentic-orchestrator-sdk', {
        method: 'POST',
        body: JSON.stringify({
          codingAgent: nextCodingAgent,
          agenticFrameworkPat: nextAgenticFrameworkPat
        })
      });

      if (!response.ok) {
        throw new Error(response.error || 'Failed to initialize agentic SDK.');
      }

      const initializeMessage = String(response.initializeResponse ?? '').trim();
      if (initializeMessage) {
        showInfoToast(initializeMessage);
      }

      setOrchestratorConfigured(true);
      setAgenticFrameworkPatConfigured(true);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
      setOrchestratorConfigured(false);
      setAgenticFrameworkPatConfigured(false);
    } finally {
      setInitializingAgenticSdk(false);
    }
  }, [agenticFrameworkPat, codingAgent, request, showErrorToast, showInfoToast]);

  const saveFrameworkSetup = useCallback(async (): Promise<void> => {
    if (!framework) {
      return;
    }

    setInitializingFrameworkSetup(true);

    try {
      await request('/api/spadd/onboard/framework', {
        method: 'POST',
        body: JSON.stringify({
          framework
        })
      });

      setFrameworkConfigured(true);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
      setFrameworkConfigured(false);
    } finally {
      setInitializingFrameworkSetup(false);
    }
  }, [framework, request, showErrorToast]);

  const saveTechnologyPlatform = useCallback(async (): Promise<void> => {
    const nextCtrmPlatform = ctrmPlatform.trim();
    const nextCtrmVersion = ctrmVersion.trim();

    if (!nextCtrmPlatform) {
      return;
    }

    setInitializingTechnologyPlatform(true);

    try {
      await request('/api/spadd/onboard/technology-platform', {
        method: 'POST',
        body: JSON.stringify({
          ctrmPlatform: nextCtrmPlatform,
          ctrmVersion: nextCtrmVersion
        })
      });

      setTechnologyPlatformConfigured(true);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
      setTechnologyPlatformConfigured(false);
    } finally {
      setInitializingTechnologyPlatform(false);
    }
  }, [ctrmPlatform, ctrmVersion, request, showErrorToast]);

  const markCodebaseIndexed = useCallback(async (): Promise<void> => {
    const nextCodingAgent = codingAgent.trim();
    const nextAgenticFrameworkPat = agenticFrameworkPat.trim();

    if (!nextCodingAgent) {
      showErrorToast('Configure Step 2 with coding Agent before running Graphify.');
      return;
    }

    showInfoToast('This process can take 20-30 mins for the first run.');

    setGraphifyingCodebase(true);

    try {
      const response = await request<OnboardGraphifyResponse>('/api/spadd/onboard/graphify', {
        method: 'POST',
        body: JSON.stringify({
          codingAgent: nextCodingAgent,
          agenticFrameworkPat: nextAgenticFrameworkPat,
          ignoredFolders: graphifyIgnoredFolders
        })
      });

      const graphifyMessage = String(response.graphifyResponse ?? '').trim();
      showInfoToast(graphifyMessage || 'Graphify completed successfully.');

      setRepoIndexed(true);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
      setRepoIndexed(false);
    } finally {
      setGraphifyingCodebase(false);
    }
  }, [agenticFrameworkPat, codingAgent, graphifyIgnoredFolders, request, showErrorToast, showInfoToast]);

  const steps: OnboardStep[] = useMemo(
    () => [
      {
        id: 1,
        title: 'Clone Repo',
        detail: repoConnected || repoCloned
          ? `${repoProvider} · Connected and cloned`
          : repoProvider && repoUrl.trim() && repoBranch.trim() && repoPat.trim()
          ? `${repoProvider} · Ready to clone`
          : repoProvider && repoUrl.trim() && repoBranch.trim()
          ? `${repoProvider} · PAT needed`
          : repoProvider && repoUrl.trim()
          ? `${repoProvider} · Branch and PAT needed`
          : repoProvider
          ? `${repoProvider} · URL, branch and PAT needed`
          : 'Choose a provider, add repository URL, branch name, and enter your access token.',
        done: repoConnected && repoCloned,
        icon: (
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="5" cy="3.5" r="1.5" />
            <circle cx="5" cy="12.5" r="1.5" />
            <circle cx="11" cy="8" r="1.5" />
            <path d="M5 5v5.9M5 5.1C5 5.1 11 6 11 6.5" />
          </svg>
        )
      },
      {
        id: 2,
        title: 'Setup Agentic Orchestrator SDK',
        detail: codingAgent
          ? agenticFrameworkPatConfigured
            ? `${codingAgent} · PAT configured`
            : `${codingAgent} · PAT needed`
          : 'Configure the coding agent and PAT used by orchestration workflows.',
        done: orchestratorConfigured,
        icon: (
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 5.5h10" />
            <path d="M5 3v5" />
            <path d="M11 8V3" />
            <path d="M4 11l2 2 6-6" />
          </svg>
        )
      },
      {
        id: 3,
        title: 'SDD Framework Setup',
        detail: framework ? framework : 'Speckit, Kiro, Superpowers or OpenSpec.',
        done: frameworkConfigured,
        icon: (
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 2l5.5 3L8 8 2.5 5 8 2z" />
            <path d="M2.5 8.5L8 11.5l5.5-3" />
            <path d="M2.5 11.5L8 14.5l5.5-3" />
          </svg>
        )
      },
      {
        id: 4,
        title: 'Technology Platform',
        detail: ctrmPlatform
          ? ctrmVersion
            ? `${ctrmPlatform} · ${ctrmVersion}`
            : `${ctrmPlatform} · Version optional`
          : 'Select the platform. Version is optional.',
        done: technologyPlatformConfigured,
        icon: (
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2.5" y="2.5" width="11" height="11" rx="2" />
            <path d="M5 5.5h6M5 8h6M5 10.5h4" />
          </svg>
        )
      },
      {
        id: 5,
        title: 'Index Code Repository',
        detail: 'Build code index for efficient and faster code evaluation.',
        done: repoIndexed,
        icon: (
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="7" cy="7" r="4" />
            <line x1="10" y1="10" x2="14" y2="14" />
            <path d="M5.5 7h3M7 5.5v3" />
          </svg>
        )
      }
    ],
    [
      agenticFrameworkPatConfigured,
      codingAgent,
      ctrmPlatform,
      ctrmVersion,
      framework,
      frameworkConfigured,
      orchestratorConfigured,
      repoConnected,
      repoCloned,
      repoIndexed,
      repoPat,
      repoProvider,
      repoBranch,
      repoUrl,
      technologyPlatformConfigured
    ]
  );

  const completedSteps = steps.filter((step) => step.done).length;
  const step = (id: number): OnboardStep => steps[id - 1];

  const donutR = 34;
  const donutCircumference = 2 * Math.PI * donutR;
  const donutOffset = donutCircumference * (1 - completedSteps / steps.length);

  return (
    <section className="panel menu-panel">
      <div className="menu-view-grid onboard-layout-grid">
        <div className="menu-view-card onboard-checklist-card">
          <div className="onboard-checklist-header">
            <div>
              <p className="onboard-caption">Onboarding Checklist</p>
              <h3>Get Ready In 5 Steps</h3>
              <p className="onboard-progress-text">
                <strong>{completedSteps}</strong> of {steps.length} complete
              </p>
            </div>
            <div className="adapt-progress-donut" aria-label={`${completedSteps} of ${steps.length} steps complete`}>
              <svg viewBox="0 0 84 84" aria-hidden="true">
                <circle className="adapt-progress-track" cx="42" cy="42" r={donutR} />
                <circle
                  className="adapt-progress-ring"
                  cx="42" cy="42" r={donutR}
                  strokeDasharray={`${donutCircumference} ${donutCircumference}`}
                  strokeDashoffset={donutOffset}
                />
              </svg>
              <div className="adapt-progress-value">
                {completedSteps === steps.length ? '✓' : `${completedSteps}/${steps.length}`}
              </div>
            </div>
          </div>

          <div className="onboard-checklist" role="list" aria-label="Onboarding steps">
            {steps.map((checkStep) => (
              <div key={checkStep.id} className={`onboard-check-item ${checkStep.done ? 'onboard-check-item-done' : ''}`} role="listitem">
                <div className={`onboard-step-logo ${checkStep.done ? 'onboard-step-logo-done' : ''}`} aria-hidden="true">
                  {checkStep.icon}
                </div>
                <div>
                  <p className="onboard-check-title">
                    {checkStep.id}. {checkStep.title}
                    {checkStep.done ? <span className="onboard-done-indicator">DONE</span> : null}
                  </p>
                  <p className="onboard-check-detail">{checkStep.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="onboard-control-stack">
          <div className="menu-view-card onboard-step-panel">
            <div className="onboard-step-header">
              <h4>Step 1: Clone Repo</h4>
              <span className={`onboard-step-status ${step(1).done ? 'onboard-step-status-done' : ''}`}>
                {step(1).done ? 'DONE' : 'Pending'}
              </span>
            </div>
            <div className="onboard-input-grid">
              <label htmlFor="onboard-repo-provider">Code Repo Provider</label>
              <select
                id="onboard-repo-provider"
                value={repoProvider}
                onChange={(event) => {
                  setRepoProvider(event.target.value);
                  setRepoConnected(false);
                  setRepoCloned(false);
                  resetSubsequentSteps(1);
                }}
              >
                <option value="">Select provider</option>
                <option value="Azure DevOps">Azure DevOps</option>
                <option value="GitHub">GitHub</option>
                <option value="GitLab">GitLab</option>
                <option value="Bitbucket">Bitbucket</option>
              </select>

              <label htmlFor="onboard-repo-url">Repository URL</label>
              <input
                id="onboard-repo-url"
                type="url"
                value={repoUrl}
                onChange={(event) => {
                  setRepoUrl(event.target.value);
                  setRepoConnected(false);
                  setRepoCloned(false);
                  resetSubsequentSteps(1);
                }}
                placeholder="https://github.com/org/repo.git"
              />

              <label htmlFor="onboard-repo-branch">Integration Branch Name</label>
              <input
                id="onboard-repo-branch"
                type="text"
                value={repoBranch}
                onChange={(event) => {
                  setRepoBranch(event.target.value);
                  setRepoConnected(false);
                  setRepoCloned(false);
                  resetSubsequentSteps(1);
                }}
                placeholder="main"
              />

              <label htmlFor="onboard-repo-pat">Repository PAT</label>
              <input
                id="onboard-repo-pat"
                type="password"
                value={repoPat}
                onChange={(event) => {
                  setRepoPat(event.target.value);
                  setRepoConnected(false);
                  setRepoCloned(false);
                  resetSubsequentSteps(1);
                }}
                placeholder="Enter personal access token"
              />

              <div className="onboard-toggle-row">
                <button
                  type="button"
                  disabled={!repoProvider || !repoUrl.trim() || !repoBranch.trim() || !repoPat.trim() || connectingRepo}
                  onClick={() => {
                    void connectRepository();
                  }}
                >
                  {connectingRepo ? 'Cloning...' : 'Clone'}
                </button>
              </div>
            </div>
          </div>
          <div className="menu-view-card onboard-step-panel">
            <div className="onboard-step-header">
              <h4>Step 2: Setup Agentic Orchestrator SDK</h4>
              <span className={`onboard-step-status ${step(2).done ? 'onboard-step-status-done' : ''}`}>
                {step(2).done ? 'DONE' : 'Pending'}
              </span>
            </div>
            <div className="onboard-input-grid">
              <label htmlFor="onboard-coding-agent">Agentic Framework</label>
              <select
                id="onboard-coding-agent"
                value={codingAgent}
                onChange={(event) => {
                  setCodingAgent(event.target.value);
                  setOrchestratorConfigured(false);
                  setAgenticFrameworkPatConfigured(false);
                  resetSubsequentSteps(2);
                }}
              >
                <option value="">Select SDK</option>
                <option value="Copilot">Copilot</option>
                <option value="Codex">Codex</option>
                <option value="Claude">Claude</option>
              </select>

              <label htmlFor="onboard-agentic-framework-pat">PAT Token</label>
              <input
                id="onboard-agentic-framework-pat"
                type="password"
                value={agenticFrameworkPat}
                onChange={(event) => {
                  setAgenticFrameworkPat(event.target.value);
                  setOrchestratorConfigured(false);
                  setAgenticFrameworkPatConfigured(false);
                  resetSubsequentSteps(2);
                }}
                placeholder="Enter personal access token"
              />

              <div className="onboard-toggle-row">
                <button type="button" onClick={() => { void initializeAgenticSdk(); }} disabled={!codingAgent.trim() || !agenticFrameworkPat.trim() || initializingAgenticSdk}>
                  {initializingAgenticSdk ? 'Initializing' : orchestratorConfigured ? 'Initialized' : 'Initialize'}
                </button>
              </div>
            </div>
          </div>

          <div className="menu-view-card onboard-step-panel">
            <div className="onboard-step-header">
              <h4>Step 3: Setup Spec Driven Development Framework</h4>
              <span className={`onboard-step-status ${step(3).done ? 'onboard-step-status-done' : ''}`}>
                {step(3).done ? 'DONE' : 'Pending'}
              </span>
            </div>
            <div className="onboard-input-grid">
              <label htmlFor="onboard-framework">Spec Driven Framework</label>
              <select
                id="onboard-framework"
                value={framework}
                onChange={(event) => {
                  setFramework(event.target.value);
                  setFrameworkConfigured(false);
                  resetSubsequentSteps(3);
                }}
              >
                <option value="">Select framework</option>
                <option value="GitHub Speckit">GitHub Speckit (SPADD Preferred)</option>
              </select>

              <div className="onboard-toggle-row">
                <button
                  type="button"
                  onClick={() => { void saveFrameworkSetup(); }}
                  disabled={!framework || initializingFrameworkSetup}
                >
                  {initializingFrameworkSetup ? 'Initializing' : frameworkConfigured ? 'Initialized' : 'Initialize'}
                </button>
              </div>
            </div>
          </div>

          <div className="menu-view-card onboard-step-panel">
            <div className="onboard-step-header">
              <h4>Step 4: Setup Technology Platform</h4>
              <span className={`onboard-step-status ${step(4).done ? 'onboard-step-status-done' : ''}`}>
                {step(4).done ? 'DONE' : 'Pending'}
              </span>
            </div>
            <div className="onboard-input-grid">
              <label htmlFor="onboard-ctrm-platform">Platform</label>
              <select
                id="onboard-ctrm-platform"
                value={ctrmPlatform}
                onChange={(event) => {
                  setCtrmPlatform(event.target.value);
                  setTechnologyPlatformConfigured(false);
                  resetSubsequentSteps(4);
                }}
              >
                <option value="">Select platform</option>
                <option value="Endur">Endur</option>
                <option value="RightAngle">RightAngle</option>
                <option value="Allegro">Allegro</option>
                <option value="DataMiddleware">Azure Integration Services (Middleware)</option>
                <option value="MERN">Full Stack App Development (MERN Stack)</option>
              </select>

              <label htmlFor="onboard-ctrm-version">Version Number (Optional)</label>
              <input
                id="onboard-ctrm-version"
                type="text"
                value={ctrmVersion}
                onChange={(event) => {
                  setCtrmVersion(event.target.value);
                  setTechnologyPlatformConfigured(false);
                  resetSubsequentSteps(4);
                }}
                placeholder="Ex: v16.2 or 2024.1"
              />

              <div className="onboard-toggle-row">
                <button
                  type="button"
                  onClick={() => { void saveTechnologyPlatform(); }}
                  disabled={!ctrmPlatform.trim() || initializingTechnologyPlatform}
                >
                  {initializingTechnologyPlatform ? 'Initializing' : technologyPlatformConfigured ? 'Initialized' : 'Initialize'}
                </button>
              </div>
            </div>
          </div>

          {ctrmPlatform === 'Endur' ? (
            <div className="menu-view-card onboard-step-panel">
              <div className="onboard-step-header">
                <h4>Endur Integration Setup</h4>
              </div>

              <div className="onboard-input-grid">
                <label htmlFor="onboard-endur-db-connection-string">Database Connection String</label>
                <input
                  id="onboard-endur-db-connection-string"
                  type="password"
                  value={endurDbConnectionString}
                  onChange={(event) => {
                    setEndurDbConnectionString(event.target.value);
                    setEndurDbSchemaFetched(false);
                  }}
                  placeholder="Server=host;Database=name;User Id=user;Password=***;"
                />

                <div className="onboard-toggle-row">
                  <span className={`onboard-step-status ${endurDbSchemaFetched ? 'onboard-step-status-done' : ''}`}>
                    {endurDbSchemaFetched ? `DONE · ${endurDbSchemaTableCount} table(s)` : 'Pending'}
                  </span>
                  <button
                    type="button"
                    onClick={() => { void fetchEndurDbSchema(); }}
                    disabled={!endurDbConnectionString.trim() || fetchingEndurDbSchema}
                  >
                    {fetchingEndurDbSchema ? 'Fetching...' : endurDbSchemaFetched ? 'Fetched DB Schema' : 'Fetch DB Schema'}
                  </button>
                </div>
              </div>

              <div className="onboard-input-grid">
                <label htmlFor="onboard-endur-jvs-api-url">JVS API URL</label>
                <input
                  id="onboard-endur-jvs-api-url"
                  type="text"
                  value={endurJvsApiUrl}
                  onChange={(event) => {
                    setEndurJvsApiUrl(event.target.value);
                    setEndurJvsSchemaFetched(false);
                  }}
                  placeholder="https://host/jvs/help"
                />

                <div className="onboard-toggle-row">
                  <span className={`onboard-step-status ${endurJvsSchemaFetched ? 'onboard-step-status-done' : ''}`}>
                    {endurJvsSchemaFetched ? 'DONE' : 'Pending'}
                  </span>
                  <button
                    type="button"
                    onClick={() => { void fetchEndurJvsApiSchema(); }}
                    disabled={!endurJvsApiUrl.trim() || fetchingEndurJvsSchema}
                  >
                    {fetchingEndurJvsSchema ? 'Fetching...' : endurJvsSchemaFetched ? 'Fetched JVS API Schema' : 'Fetch JVS API Schema'}
                  </button>
                </div>
              </div>
            </div>
          ) : null}

          <div className="menu-view-card onboard-step-panel">
            <div className="onboard-step-header">
              <h4>Step 5: Graphify Code Repository</h4>
              <span className={`onboard-step-status ${step(5).done ? 'onboard-step-status-done' : ''}`}>
                {step(5).done ? 'DONE' : 'Pending'}
              </span>
            </div>
            <div className="onboard-input-grid">
              <label htmlFor="onboard-graphify-ignored-folders">Folders To Graphify</label>
              <input
                id="onboard-graphify-ignored-folders"
                type="text"
                value={graphifyIgnoredFolders}
                onChange={(event) => {
                  setGraphifyIgnoredFolders(event.target.value);
                  setRepoIndexed(false);
                }}
                placeholder="Ex: docs, tmp, generated"
              />
            </div>
            <div className="onboard-toggle-row">
              <button
                type="button"
                onClick={() => { void markCodebaseIndexed(); }}
                disabled={graphifyingCodebase}
              >
                {graphifyingCodebase ? 'Graphifying' : repoIndexed ? 'Graphified' : 'Graphify'}
              </button>
            </div>
          </div>
        </div>
      </div>
      {Toast}
    </section>
  );
}