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

type CopilotByokProviderType = 'openai' | 'azure' | 'anthropic';
type CopilotByokProfile = {
  id: string;
  name: string;
  type: CopilotByokProviderType;
  baseUrl: string;
  modelId: string;
  wireModel?: string;
  wireApi?: 'completions' | 'responses';
  azureApiVersion?: string;
  apiKey: string;
  apiKeyConfigured?: boolean;
};

function createEmptyCopilotByokProfile(): CopilotByokProfile {
  return {
    id: '',
    name: '',
    type: 'openai',
    baseUrl: 'https://api.openai.com/v1',
    modelId: '',
    wireApi: 'completions',
    apiKey: ''
  };
}

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useToastService } from '../services/toast.service';
import { useAvailableHeight } from '../hooks/useAvailableHeight';

type OnboardStatusResponse = {
  ok: boolean;
  onboarding?: {
    azureDevOps: {
      done: boolean;
      organization: string;
      project: string;
      areaPath: string;
    };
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
      copilotByokEnabled?: boolean;
      activeCopilotByokProfileId?: string;
      copilotByokProfiles?: Array<Omit<CopilotByokProfile, 'apiKey'> & { apiKeyConfigured: boolean }>;
    };
    technologyPlatform: {
      done: boolean;
      ctrmPlatform: string;
      ctrmVersion: string;
    };
    indexCodebase: {
      done: boolean;
      indexedFiles: number;
      graphifyIncludedFolders: string[];
    };
    externalSkills: string[];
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

type OnboardSkillImportResponse = {
  ok: boolean;
  fileName?: string;
  importedPath?: string;
  externalSkills?: string[];
  error?: string;
};

export default function OnboardMenuView({ baseUrl, currentUserKid }: OnboardMenuViewProps) {
  const [azureDevOpsOrganization, setAzureDevOpsOrganization] = useState('');
  const [azureDevOpsProject, setAzureDevOpsProject] = useState('');
  const [azureDevOpsAreaPath, setAzureDevOpsAreaPath] = useState('');
  const [azureDevOpsConnected, setAzureDevOpsConnected] = useState(false);
  const [connectingAzureDevOps, setConnectingAzureDevOps] = useState(false);
  const [repoProvider, setRepoProvider] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [repoBranch, setRepoBranch] = useState('main');
  const [repoPat, setRepoPat] = useState('');
  const [repoConnected, setRepoConnected] = useState(false);
  const [connectingRepo, setConnectingRepo] = useState(false);
  const [ctrmPlatform, setCtrmPlatform] = useState('');
  const [ctrmVersion, setCtrmVersion] = useState('');
  const [codingAgent, setCodingAgent] = useState('');
  const [agenticFrameworkPat, setAgenticFrameworkPat] = useState('');
  const [copilotByokEnabled, setCopilotByokEnabled] = useState(false);
  const [copilotByokProfiles, setCopilotByokProfiles] = useState<CopilotByokProfile[]>([]);
  const [activeCopilotByokProfileId, setActiveCopilotByokProfileId] = useState('');
  const [copilotByokDraft, setCopilotByokDraft] = useState<CopilotByokProfile>(createEmptyCopilotByokProfile);
  const [repoCloned, setRepoCloned] = useState(false);
  const [repoIndexed, setRepoIndexed] = useState(false);
  const [orchestratorConfigured, setOrchestratorConfigured] = useState(false);
  const [agenticFrameworkPatConfigured, setAgenticFrameworkPatConfigured] = useState(false);
  const [initializingAgenticSdk, setInitializingAgenticSdk] = useState(false);
  const [initializingTechnologyPlatform, setInitializingTechnologyPlatform] = useState(false);
  const [graphifyingCodebase, setGraphifyingCodebase] = useState(false);
  const [importingSkill, setImportingSkill] = useState(false);
  const [selectedSkillFile, setSelectedSkillFile] = useState<File | null>(null);
  const [skillImportPrompt, setSkillImportPrompt] = useState('');
  const [externalSkills, setExternalSkills] = useState<string[]>([]);
  const [graphifyIncludedFolders, setGraphifyIncludedFolders] = useState('');
  const [technologyPlatformConfigured, setTechnologyPlatformConfigured] = useState(false);
  const [factoryResetting, setFactoryResetting] = useState(false);
  const { showErrorToast, showInfoToast, Toast } = useToastService({ durationMs: 5000, className: 'security-toast' });
  const viewRef = useRef<HTMLElement | null>(null);
  const availableHeight = useAvailableHeight(viewRef, 16);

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
        setAzureDevOpsOrganization(onboarding.azureDevOps.organization);
        setAzureDevOpsProject(onboarding.azureDevOps.project);
        setAzureDevOpsAreaPath(onboarding.azureDevOps.areaPath);
        setAzureDevOpsConnected(onboarding.azureDevOps.done);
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
        const byokProfiles = Array.isArray(onboarding.agenticOrchestratorSdk.copilotByokProfiles)
          ? onboarding.agenticOrchestratorSdk.copilotByokProfiles.map((profile) => ({ ...profile, apiKey: '' }))
          : [];
        const activeProfileId = String(onboarding.agenticOrchestratorSdk.activeCopilotByokProfileId ?? '');
        setCopilotByokEnabled(onboarding.agenticOrchestratorSdk.copilotByokEnabled === true);
        setCopilotByokProfiles(byokProfiles);
        setActiveCopilotByokProfileId(activeProfileId);
        setCopilotByokDraft({
          ...(byokProfiles.find((profile) => profile.id === activeProfileId) ?? createEmptyCopilotByokProfile()),
          apiKey: ''
        });
        setRepoIndexed(onboarding.indexCodebase.done);
        setCtrmPlatform(onboarding.technologyPlatform.ctrmPlatform);
        setCtrmVersion(onboarding.technologyPlatform.ctrmVersion);
        setCodingAgent(onboarding.agenticOrchestratorSdk.codingAgent);
        setTechnologyPlatformConfigured(onboarding.technologyPlatform.done);
        setGraphifyIncludedFolders(onboarding.indexCodebase.graphifyIncludedFolders.join(', '));
        setExternalSkills(Array.isArray(onboarding.externalSkills) ? onboarding.externalSkills : []);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
    }
  }, [request, showErrorToast]);

  useEffect(() => {
    void loadOnboardingStatus();
  }, [loadOnboardingStatus]);

  const resetSubsequentSteps = useCallback((stepNumber: number): void => {
    if (stepNumber <= 2) {
      setOrchestratorConfigured(false);
      setAgenticFrameworkPatConfigured(false);
      setCodingAgent('');
      setAgenticFrameworkPat('');
      setCopilotByokEnabled(false);
      setCopilotByokProfiles([]);
      setActiveCopilotByokProfileId('');
      setCopilotByokDraft(createEmptyCopilotByokProfile());
    }

    if (stepNumber <= 3) {
      setTechnologyPlatformConfigured(false);
      setCtrmPlatform('');
      setCtrmVersion('');
    }

    if (stepNumber <= 4) {
      setRepoIndexed(false);
    }
  }, []);

  const factoryReset = useCallback(async (): Promise<void> => {
    const confirmed = window.confirm('Factory reset will delete the cloned repository and onboarding configuration files. This cannot be undone. Continue?');
    if (!confirmed) return;

    setFactoryResetting(true);
    try {
      await request('/api/spadd/onboard/factory-reset', { method: 'POST' });
      setAzureDevOpsOrganization('');
      setAzureDevOpsProject('');
      setAzureDevOpsAreaPath('');
      setAzureDevOpsConnected(false);
      setRepoProvider('');
      setRepoUrl('');
      setRepoBranch('main');
      setRepoPat('');
      setRepoConnected(false);
      setRepoCloned(false);
      setCodingAgent('');
      setAgenticFrameworkPat('');
      setCopilotByokEnabled(false);
      setCopilotByokProfiles([]);
      setActiveCopilotByokProfileId('');
      setCopilotByokDraft(createEmptyCopilotByokProfile());
      setOrchestratorConfigured(false);
      setAgenticFrameworkPatConfigured(false);
      setCtrmPlatform('');
      setCtrmVersion('');
      setTechnologyPlatformConfigured(false);
      setRepoIndexed(false);
      setExternalSkills([]);
      setGraphifyIncludedFolders('');
      showInfoToast('Factory reset completed.');
    } catch (error) {
      showErrorToast(error instanceof Error ? error.message : String(error));
    } finally {
      setFactoryResetting(false);
    }
  }, [request, showErrorToast, showInfoToast]);

  const connectAzureDevOps = useCallback(async (): Promise<void> => {
    const nextOrganization = azureDevOpsOrganization.trim();
    const nextProject = azureDevOpsProject.trim();
    const nextAreaPath = azureDevOpsAreaPath.trim();

    if (!nextOrganization || !nextProject) {
      return;
    }

    setConnectingAzureDevOps(true);

    try {
      await request('/api/spadd/integrations/azure-devops/config', {
        method: 'POST',
        body: JSON.stringify({
          organization: nextOrganization,
          project: nextProject,
          areaPath: nextAreaPath
        })
      });

      setAzureDevOpsConnected(true);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
      setAzureDevOpsConnected(false);
    } finally {
      setConnectingAzureDevOps(false);
    }
  }, [azureDevOpsAreaPath, azureDevOpsOrganization, azureDevOpsProject, request, showErrorToast]);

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

    let profilesToSave = copilotByokProfiles;
    let activeProfileId = '';
    if (copilotByokEnabled) {
      const name = copilotByokDraft.name.trim();
      const profileId = copilotByokDraft.id || name.toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '');
      const existingProfile = copilotByokProfiles.find((profile) => profile.id === profileId);
      const apiKey = copilotByokDraft.apiKey.trim();
      const baseUrl = copilotByokDraft.baseUrl.trim();
      const modelId = copilotByokDraft.modelId.trim();

      if (!name || !profileId || !baseUrl || !modelId) {
        showErrorToast('Enter a profile name, endpoint, and model ID for BYOK.');
        return;
      }
      if (!apiKey && !existingProfile?.apiKeyConfigured) {
        const endpointHost = (() => { try { return new URL(baseUrl).hostname.toLowerCase(); } catch { return ''; } })();
        if (!['localhost', '127.0.0.1', '::1'].includes(endpointHost)) {
          showErrorToast('Enter an API key for this provider profile.');
          return;
        }
      }

      const profileToSave: CopilotByokProfile = {
        ...copilotByokDraft,
        id: profileId,
        name,
        baseUrl,
        modelId,
        apiKey,
        apiKeyConfigured: Boolean(apiKey || existingProfile?.apiKeyConfigured)
      };
      profilesToSave = existingProfile
        ? copilotByokProfiles.map((profile) => profile.id === profileId ? profileToSave : profile)
        : [...copilotByokProfiles, profileToSave];
      activeProfileId = profileId;
    }

    setInitializingAgenticSdk(true);

    try {
      const response = await request<OnboardAgenticSdkInitializeResponse>('/api/spadd/onboard/agentic-orchestrator-sdk', {
        method: 'POST',
        body: JSON.stringify({
          codingAgent: nextCodingAgent,
          agenticFrameworkPat: nextAgenticFrameworkPat,
          copilotByokEnabled,
          copilotByokProfiles: profilesToSave,
          activeCopilotByokProfileId: activeProfileId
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
      setCopilotByokProfiles(profilesToSave.map((profile) => ({ ...profile, apiKey: '' })));
      setActiveCopilotByokProfileId(activeProfileId);
      setCopilotByokDraft((profile) => ({ ...profile, id: activeProfileId, apiKey: '', apiKeyConfigured: true }));
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
      setOrchestratorConfigured(false);
      setAgenticFrameworkPatConfigured(false);
    } finally {
      setInitializingAgenticSdk(false);
    }
  }, [agenticFrameworkPat, codingAgent, copilotByokDraft, copilotByokEnabled, copilotByokProfiles, request, showErrorToast, showInfoToast]);

  const selectByokProfile = (profileId: string): void => {
    setActiveCopilotByokProfileId(profileId);
    const profile = copilotByokProfiles.find((item) => item.id === profileId);
    setCopilotByokDraft(profile ? { ...profile, apiKey: '' } : createEmptyCopilotByokProfile());
  };

  const addByokProfile = (): void => {
    setActiveCopilotByokProfileId('');
    setCopilotByokDraft(createEmptyCopilotByokProfile());
  };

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
      showErrorToast('Configure Step 3 with coding Agent before running Graphify.');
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
          includedFolders: graphifyIncludedFolders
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
  }, [agenticFrameworkPat, codingAgent, graphifyIncludedFolders, request, showErrorToast, showInfoToast]);

  const importExternalSkill = useCallback(async (file: File): Promise<void> => {
    const prompt = skillImportPrompt.trim();
    if (!prompt) {
      showErrorToast('Enter a prompt describing how the skill should be imported.');
      return;
    }

    setImportingSkill(true);

    try {
      const contentBase64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const result = String(reader.result ?? '');
          resolve(result.includes(',') ? result.slice(result.indexOf(',') + 1) : result);
        };
        reader.onerror = () => reject(new Error('Unable to read the selected skill file.'));
        reader.readAsDataURL(file);
      });

      const response = await request<OnboardSkillImportResponse>('/api/spadd/onboard/skills/import', {
        method: 'POST',
        body: JSON.stringify({
          fileName: file.name,
          contentBase64,
          prompt
        })
      });

      if (!response.ok) {
        throw new Error(response.error || 'Failed to import external skill.');
      }

      setExternalSkills(Array.isArray(response.externalSkills) ? response.externalSkills : []);
      setSelectedSkillFile(null);
      showInfoToast(`${file.name} imported successfully.`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
    } finally {
      setImportingSkill(false);
    }
  }, [request, showErrorToast, showInfoToast, skillImportPrompt]);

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
        title: 'Connect to Azure DevOps',
        detail: azureDevOpsConnected
          ? `${azureDevOpsOrganization}/${azureDevOpsProject} · Connected`
          : azureDevOpsOrganization.trim() && azureDevOpsProject.trim() && azureDevOpsAreaPath.trim()
          ? 'Ready to connect'
          : 'Enter organization, project, and area path.',
        done: azureDevOpsConnected,
        icon: (
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2.5" y="3.5" width="11" height="9" rx="1.5" />
            <path d="M2.5 6.5h11" />
            <path d="M5 9h3M5 11h2" />
          </svg>
        )
      },
      {
        id: 3,
        title: 'Setup Agentic Harness SDK',
        detail: codingAgent
          ? agenticFrameworkPatConfigured
            ? copilotByokEnabled
              ? `${codingAgent} · BYOK · ${copilotByokProfiles.find((profile) => profile.id === activeCopilotByokProfileId)?.name || 'profile selected'}`
              : `${codingAgent} · PAT configured`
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
        title: 'Build Knowledge Graph of Code Repository',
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
      activeCopilotByokProfileId,
      azureDevOpsAreaPath,
      azureDevOpsConnected,
      azureDevOpsOrganization,
      azureDevOpsProject,
      codingAgent,
      copilotByokEnabled,
      copilotByokProfiles,
      ctrmPlatform,
      ctrmVersion,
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
    <section
      ref={viewRef}
      className="panel menu-panel onboard-view"
      style={availableHeight !== undefined ? { height: `${availableHeight}px` } : undefined}
    >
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

          <div className="onboard-danger-panel">
            <div className="onboard-step-header">
              <h4>Factory Reset</h4>
              <span className="onboard-step-status onboard-danger-status">Destructive</span>
            </div>
            <p className="onboard-check-detail">Deletes the managed cloned repository and onboarding configuration files.</p>
            <div className="onboard-toggle-row">
              <button type="button" className="onboard-danger-button" onClick={() => { void factoryReset(); }} disabled={factoryResetting}>
                {factoryResetting ? 'Resetting...' : 'Factory Reset'}
              </button>
            </div>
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
              <h4>Step 2: Connect to Azure DevOps</h4>
              <span className={`onboard-step-status ${step(2).done ? 'onboard-step-status-done' : ''}`}>
                {step(2).done ? 'DONE' : 'Pending'}
              </span>
            </div>
            <div className="onboard-input-grid">
              <label htmlFor="onboard-ado-organization">Organization</label>
              <input
                id="onboard-ado-organization"
                type="text"
                value={azureDevOpsOrganization}
                onChange={(event) => {
                  setAzureDevOpsOrganization(event.target.value);
                  setAzureDevOpsConnected(false);
                }}
                placeholder="Ex: contoso"
              />

              <label htmlFor="onboard-ado-project">Project</label>
              <input
                id="onboard-ado-project"
                type="text"
                value={azureDevOpsProject}
                onChange={(event) => {
                  setAzureDevOpsProject(event.target.value);
                  setAzureDevOpsConnected(false);
                }}
                placeholder="Ex: ProductPlatform"
              />

              <label htmlFor="onboard-ado-area-path">Area Path (optional)</label>
              <input
                id="onboard-ado-area-path"
                type="text"
                value={azureDevOpsAreaPath}
                onChange={(event) => {
                  setAzureDevOpsAreaPath(event.target.value);
                  setAzureDevOpsConnected(false);
                }}
                placeholder="Ex: ProductPlatform\\Team"
              />

              <div className="onboard-toggle-row">
                <button
                  type="button"
                  disabled={!azureDevOpsOrganization.trim() || !azureDevOpsProject.trim() || connectingAzureDevOps}
                  onClick={() => {
                    void connectAzureDevOps();
                  }}
                >
                  {connectingAzureDevOps ? 'Connecting...' : azureDevOpsConnected ? 'Connected' : 'Connect'}
                </button>
              </div>
            </div>
          </div>
          <div className="menu-view-card onboard-step-panel">
            <div className="onboard-step-header">
              <h4>Step 3: Setup Agentic Harness SDK</h4>
              <span className={`onboard-step-status ${step(3).done ? 'onboard-step-status-done' : ''}`}>
                {step(3).done ? 'DONE' : 'Pending'}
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
                  resetSubsequentSteps(3);
                }}
              >
                <option value="">Select SDK</option>
                <option value="Copilot">Github Copilot</option>
              </select>

              <label htmlFor="onboard-agentic-framework-pat">GitHub PAT</label>
              <input
                id="onboard-agentic-framework-pat"
                type="password"
                value={agenticFrameworkPat}
                onChange={(event) => {
                  setAgenticFrameworkPat(event.target.value);
                  setOrchestratorConfigured(false);
                  setAgenticFrameworkPatConfigured(false);
                  resetSubsequentSteps(3);
                }}
                placeholder="Enter GitHub personal access token"
              />

              <label htmlFor="onboard-copilot-model-source">Model source</label>
              <select
                id="onboard-copilot-model-source"
                value={copilotByokEnabled ? 'byok' : 'copilot'}
                onChange={(event) => {
                  setCopilotByokEnabled(event.target.value === 'byok');
                  setOrchestratorConfigured(false);
                  resetSubsequentSteps(3);
                }}
              >
                <option value="copilot">GitHub Copilot models</option>
                <option value="byok">Bring your own model keys</option>
              </select>

              {copilotByokEnabled ? (
                <>
                  <label htmlFor="onboard-copilot-byok-profile">BYOK profile</label>
                  <div className="onboard-byok-profile-select">
                    <select
                      id="onboard-copilot-byok-profile"
                      value={activeCopilotByokProfileId}
                      onChange={(event) => selectByokProfile(event.target.value)}
                    >
                      <option value="">New provider profile</option>
                      {copilotByokProfiles.map((profile) => (
                        <option key={profile.id} value={profile.id}>{profile.name} · {profile.type}</option>
                      ))}
                    </select>
                    <button type="button" onClick={addByokProfile}>Add provider</button>
                  </div>

                  <label htmlFor="onboard-byok-profile-name">Profile name</label>
                  <input
                    id="onboard-byok-profile-name"
                    value={copilotByokDraft.name}
                    onChange={(event) => setCopilotByokDraft((profile) => ({ ...profile, name: event.target.value }))}
                    placeholder="Work OpenAI"
                    maxLength={64}
                  />

                  <label htmlFor="onboard-byok-provider-type">Provider</label>
                  <select
                    id="onboard-byok-provider-type"
                    value={copilotByokDraft.type}
                    onChange={(event) => setCopilotByokDraft((profile) => ({ ...profile, type: event.target.value as CopilotByokProviderType }))}
                  >
                    <option value="openai">OpenAI-compatible</option>
                    <option value="azure">Azure OpenAI</option>
                    <option value="anthropic">Anthropic</option>
                  </select>

                  <label htmlFor="onboard-byok-base-url">API endpoint</label>
                  <input
                    id="onboard-byok-base-url"
                    type="url"
                    value={copilotByokDraft.baseUrl}
                    onChange={(event) => setCopilotByokDraft((profile) => ({ ...profile, baseUrl: event.target.value }))}
                    placeholder="https://api.openai.com/v1"
                  />

                  <label htmlFor="onboard-byok-model-id">Model ID</label>
                  <input
                    id="onboard-byok-model-id"
                    value={copilotByokDraft.modelId}
                    onChange={(event) => setCopilotByokDraft((profile) => ({ ...profile, modelId: event.target.value }))}
                    placeholder="gpt-4o"
                  />

                  <label htmlFor="onboard-byok-wire-model">Wire model / deployment</label>
                  <input
                    id="onboard-byok-wire-model"
                    value={copilotByokDraft.wireModel ?? ''}
                    onChange={(event) => setCopilotByokDraft((profile) => ({ ...profile, wireModel: event.target.value }))}
                    placeholder="Optional; defaults to Model ID"
                  />

                  {copilotByokDraft.type !== 'anthropic' ? (
                    <>
                      <label htmlFor="onboard-byok-wire-api">Wire API</label>
                      <select
                        id="onboard-byok-wire-api"
                        value={copilotByokDraft.wireApi ?? 'completions'}
                        onChange={(event) => setCopilotByokDraft((profile) => ({ ...profile, wireApi: event.target.value as 'completions' | 'responses' }))}
                      >
                        <option value="completions">Completions</option>
                        <option value="responses">Responses</option>
                      </select>
                    </>
                  ) : null}

                  {copilotByokDraft.type === 'azure' ? (
                    <>
                      <label htmlFor="onboard-byok-azure-api-version">Azure API version</label>
                      <input
                        id="onboard-byok-azure-api-version"
                        value={copilotByokDraft.azureApiVersion ?? ''}
                        onChange={(event) => setCopilotByokDraft((profile) => ({ ...profile, azureApiVersion: event.target.value }))}
                        placeholder="Optional; defaults to versionless v1"
                      />
                    </>
                  ) : null}

                  <label htmlFor="onboard-byok-api-key">Provider API key</label>
                  <input
                    id="onboard-byok-api-key"
                    type="password"
                    autoComplete="new-password"
                    value={copilotByokDraft.apiKey}
                    onChange={(event) => setCopilotByokDraft((profile) => ({ ...profile, apiKey: event.target.value }))}
                    placeholder={copilotByokDraft.apiKeyConfigured ? 'Leave blank to keep the saved key' : 'Enter provider API key'}
                  />
                  <p className="onboard-byok-note">The selected profile is used by workflows. All saved models are available in SDK-backed Copilot sessions.</p>
                </>
              ) : null}

              <div className="onboard-toggle-row">
                <button type="button" onClick={() => { void initializeAgenticSdk(); }} disabled={!codingAgent.trim() || !agenticFrameworkPat.trim() || initializingAgenticSdk}>
                  {initializingAgenticSdk ? 'Initializing' : orchestratorConfigured ? 'Initialized' : copilotByokEnabled ? 'Save and Initialize' : 'Initialize'}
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
                <option value="Endur">ETRM / Endur</option>
                <option value="RightAngle">ETRM / RightAngle</option>
                <option value="Allegro">ETRM / Allegro</option>
                <option value="DataMiddlewareSnowflakeAzure">Data Middleware / Snowflake / Azure Integration Services (Middleware)</option> 
                <option value="DataMiddlewareDatabricks">Data Middleware / Databricks Declarative Pipelines(Middleware)</option>
                <option value="DataTransformationMedallion">Data Transformation / Medallion Architecture</option>
                <option value="Custom">Custom / Other</option>
              </select>

              <label htmlFor="onboard-ctrm-version">Version Number (Optional)</label>
              <input
                id="onboard-ctrm-version"
                type="text"
                value={ctrmVersion}
                onChange={(event) => {
                  setCtrmVersion(event.target.value);
                  setTechnologyPlatformConfigured(false);
                  resetSubsequentSteps(5);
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

            <div className="onboard-additional-skill-card">
              <div className="onboard-step-header">
                <h4>Additional Skill Import (Optional)</h4>
              </div>
              <div className="onboard-input-grid">
                <label htmlFor="onboard-skill-import-prompt">User prompt for importing</label>
                <textarea
                  id="onboard-skill-import-prompt"
                  value={skillImportPrompt}
                  onChange={(event) => setSkillImportPrompt(event.target.value)}
                  placeholder="Describe how this skill should be converted and incorporated."
                  rows={4}
                  disabled={importingSkill}
                />
                <label htmlFor="onboard-additional-skill">Import a skill file</label>
                <input
                  id="onboard-additional-skill"
                  type="file"
                  accept=".md,.txt,.prompt,.instructions.md"
                  disabled={importingSkill}
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    event.target.value = '';
                    if (file) {
                      setSelectedSkillFile(file);
                    }
                  }}
                />
                <div className="onboard-toggle-row">
                  <button
                    type="button"
                    onClick={() => {
                      if (selectedSkillFile) {
                        void importExternalSkill(selectedSkillFile);
                      }
                    }}
                    disabled={!selectedSkillFile || !skillImportPrompt.trim() || importingSkill}
                  >
                    {importingSkill ? 'Importing...' : 'Import Skill'}
                  </button>
                  {selectedSkillFile ? <span className="onboard-check-detail">Selected: {selectedSkillFile.name}</span> : null}
                </div>
                {importingSkill ? <p className="onboard-check-detail">Importing skill...</p> : null}
                <span className="onboard-skill-list-label">Already imported additional skills</span>
                {externalSkills.length > 0 ? (
                  <ul className="onboard-skill-list">
                    {externalSkills.map((skillName) => <li key={skillName}>{skillName}.md</li>)}
                  </ul>
                ) : (
                  <p className="onboard-check-detail">None imported yet.</p>
                )}
              </div>
            </div>
          </div>

          <div className="menu-view-card onboard-step-panel">
            <div className="onboard-step-header">
              <h4>Step 5: Graphify Code Repository</h4>
              <span className={`onboard-step-status ${step(5).done ? 'onboard-step-status-done' : ''}`}>
                {step(5).done ? 'DONE' : 'Pending'}
              </span>
            </div>
            <div className="onboard-input-grid">
              <label htmlFor="onboard-graphify-included-folders">Folders To Graphify</label>
              <input
                id="onboard-graphify-included-folders"
                type="text"
                value={graphifyIncludedFolders}
                onChange={(event) => {
                  setGraphifyIncludedFolders(event.target.value);
                  setRepoIndexed(false);
                }}
                placeholder="Ex: src, .(use dot for graphifying the entire code base)"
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