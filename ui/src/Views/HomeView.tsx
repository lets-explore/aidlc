import { useEffect, useRef, useState } from 'react';
import { APP_NAME } from '../constants/branding';
import AdaptMenuView from './AdaptMenuView';
import BugFixMenuView from './BugFixMenuView';
import BuildMenuView from './BuildMenuView';
import ConstitutionMenuView from './ConstitutionMenuView';
import ConfigureMenuView from './ConfigureMenuView';
import GitConfigurationMenuView from './GitConfigurationMenuView';
import HelpMenuView from './HelpMenuView';
import HistoryMenuView from './HistoryMenuView';
import KnowledgeGraphView from './KnowledgeGraphView';
import MenuControlBar, { HomeMenu } from './MenuControlBar';
import OnboardMenuView from './OnboardMenuView';
import OtlpTelemetryView from './OtlpTelemetryView';
import QuickBuildMenuView from './QuickBuildMenuView';
import SecurityMenuView from './SecurityMenuView';
import SettingsMenuView from './SettingsMenuView';
import UsageMenuView from './UsageMenuView';
import VibeView from './VibeView';

export type ActiveBugDetails = {
  workItemNumber: string;
  prompt: string;
  runId?: string;
  status?: 'idle' | 'created' | 'running' | 'paused' | 'completed' | 'failed' | 'aborted';
};

type ThemeMode = 'dark' | 'light';

type FeatureRecord = {
  feature: string;
  fileName: string;
  path: string;
  createdAt: string;
  updatedAt: string;
};

type OnboardStatusResponse = {
  ok: boolean;
  onboarding?: {
    completedSteps: number;
    totalSteps: number;
  };
};

type RepoAgentPromptsResponse = {
  ok: boolean;
  prompts?: unknown[];
};

type NotificationRecord = {
  message: string;
  captured_on: string;
};

type NotificationsResponse = {
  ok: boolean;
  notifications?: NotificationRecord[];
};

type WorkflowSearchMatch = {
  kind: 'feature' | 'quick-feature' | 'bug';
  workflowId: string;
  slug: string | null;
  runId: string | null;
  label: string;
  updatedAt: string | null;
};

type WorkflowSearchResponse = {
  ok: boolean;
  matches?: WorkflowSearchMatch[];
  error?: string;
};

type HomeViewProps = {
  baseUrl: string;
  themeMode: ThemeMode;
  storyNumber: string;
  storyInputError: string;
  activeStoryNumber: string;
  activeStoryPrompt: string;
  activeStoryRunId: string;
  activeStoryStatus: string;
  activeBug: ActiveBugDetails | null;
  currentUserName: string;
  currentUserInitials: string;
  currentUserKid: string;
  currentDomainName: string;
  currentCountryCode: string;
  selectedFeature: FeatureRecord | null;
  specLoading: boolean;
  activeMenu: HomeMenu;
  setBaseUrl: (value: string) => void;
  setThemeMode: (theme: ThemeMode) => void;
  setStoryNumber: (value: string) => void;
  onStartStoryForDevelopment: (workItemNumber: string, prompt: string) => void;
  onWorkflowRunIdChange: (runId: string, status: string, storyNumber?: string) => void;
  onActiveBugChange: (details: ActiveBugDetails | null) => void;
  onMenuChange: (menu: HomeMenu) => void;
};

export default function HomeView({
  baseUrl,
  themeMode,
  storyNumber,
  storyInputError,
  activeStoryNumber,
  activeStoryPrompt,
  activeStoryRunId,
  activeStoryStatus,
  activeBug,
  currentUserName,
  currentUserInitials,
  currentUserKid,
  currentDomainName,
  currentCountryCode,
  selectedFeature,
  specLoading,
  activeMenu,
  setBaseUrl,
  setThemeMode,
  setStoryNumber,
  onStartStoryForDevelopment,
  onWorkflowRunIdChange,
  onActiveBugChange,
  onMenuChange
}: HomeViewProps) {
  const [engineConnected, setEngineConnected] = useState(true);
  const [onboardingCompletedSteps, setOnboardingCompletedSteps] = useState(0);
  const [onboardingTotalSteps, setOnboardingTotalSteps] = useState(5);
  const [agentsConfiguredCount, setAgentsConfiguredCount] = useState(0);
  const [notifications, setNotifications] = useState<NotificationRecord[]>([]);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchMessage, setSearchMessage] = useState('');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [workflowRunToLoad, setWorkflowRunToLoad] = useState<WorkflowSearchMatch | null>(null);
  const notificationsPanelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const checkEngineHealth = async () => {
      try {
        const normalizedBaseUrl = baseUrl.replace(/\/$/, '');
        const response = await fetch(`${normalizedBaseUrl}/api/ping`, {
          method: 'GET',
          headers: {
            'x-user-kid': currentUserKid || 'system-user'
          },
          signal: controller.signal
        });

        setEngineConnected(response.ok);
      } catch {
        if (!controller.signal.aborted) {
          setEngineConnected(false);
        }
      }
    };

    void checkEngineHealth();

    return () => {
      controller.abort();
    };
  }, [baseUrl, currentUserKid]);

  useEffect(() => {
    const controller = new AbortController();

    const loadOnboardingStatus = async () => {
      try {
        const normalizedBaseUrl = baseUrl.replace(/\/$/, '');
        const response = await fetch(`${normalizedBaseUrl}/api/spadd/onboard/status`, {
          method: 'GET',
          headers: {
            'x-user-kid': currentUserKid || 'system-user'
          },
          signal: controller.signal
        });

        if (!response.ok) {
          return;
        }

        const payload = (await response.json()) as OnboardStatusResponse;
        if (payload.onboarding) {
          setOnboardingCompletedSteps(payload.onboarding.completedSteps);
          setOnboardingTotalSteps(payload.onboarding.totalSteps || 5);
        }
      } catch {
        // Do not overwrite current KPI state on transient errors.
      }
    };

    void loadOnboardingStatus();

    // Poll only while the user is on the onboarding view; otherwise refresh on mount/menu change only.
    if (activeMenu !== 'onboard') {
      return () => {
        controller.abort();
      };
    }

    const intervalId = window.setInterval(() => {
      void loadOnboardingStatus();
    }, 5000);

    return () => {
      controller.abort();
      window.clearInterval(intervalId);
    };
  }, [baseUrl, currentUserKid, activeMenu]);

  useEffect(() => {
    const controller = new AbortController();

    const loadAgentsConfiguredCount = async () => {
      try {
        const normalizedBaseUrl = baseUrl.replace(/\/$/, '');
        const response = await fetch(`${normalizedBaseUrl}/api/configure/agent-prompts/repo`, {
          method: 'GET',
          headers: {
            'x-user-kid': currentUserKid || 'system-user'
          },
          signal: controller.signal
        });

        if (!response.ok) {
          return;
        }

        const payload = (await response.json()) as RepoAgentPromptsResponse;
        setAgentsConfiguredCount(Array.isArray(payload.prompts) ? payload.prompts.length : 0);
      } catch {
        // Do not overwrite current KPI state on transient errors.
      }
    };

    void loadAgentsConfiguredCount();

    if (activeMenu !== 'onboard') {
      return () => {
        controller.abort();
      };
    }

    const intervalId = window.setInterval(() => {
      void loadAgentsConfiguredCount();
    }, 5000);

    return () => {
      controller.abort();
      window.clearInterval(intervalId);
    };
  }, [baseUrl, currentUserKid, activeMenu]);

  useEffect(() => {
    const controller = new AbortController();

    const loadNotifications = async () => {
      try {
        const normalizedBaseUrl = baseUrl.replace(/\/$/, '');
        const response = await fetch(`${normalizedBaseUrl}/api/notifications`, {
          method: 'GET',
          headers: {
            'x-user-kid': currentUserKid || 'system-user'
          },
          signal: controller.signal
        });

        if (!response.ok) {
          return;
        }

        const payload = (await response.json()) as NotificationsResponse;
        setNotifications(Array.isArray(payload.notifications) ? payload.notifications : []);
      } catch {
        // Do not overwrite current notifications on transient errors.
      }
    };

    void loadNotifications();

    const intervalId = window.setInterval(() => {
      void loadNotifications();
    }, 10000);

    return () => {
      controller.abort();
      window.clearInterval(intervalId);
    };
  }, [baseUrl, currentUserKid]);

  useEffect(() => {
    if (!notificationsOpen) {
      return;
    }

    function handleOutsideClick(event: MouseEvent): void {
      if (notificationsPanelRef.current && !notificationsPanelRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [notificationsOpen]);

  async function closeNotification(capturedOn: string): Promise<void> {
    try {
      const normalizedBaseUrl = baseUrl.replace(/\/$/, '');
      const response = await fetch(`${normalizedBaseUrl}/api/notifications/close`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-kid': currentUserKid || 'system-user'
        },
        body: JSON.stringify({ capturedOn })
      });

      if (!response.ok) {
        return;
      }

      const payload = (await response.json()) as NotificationsResponse;
      setNotifications(Array.isArray(payload.notifications) ? payload.notifications : []);
    } catch {
      // Leave current notifications state untouched on transient errors.
    }
  }

  async function clearAllNotifications(): Promise<void> {
    try {
      const normalizedBaseUrl = baseUrl.replace(/\/$/, '');
      const response = await fetch(`${normalizedBaseUrl}/api/notifications/clear-all`, {
        method: 'POST',
        headers: {
          'x-user-kid': currentUserKid || 'system-user'
        }
      });

      if (!response.ok) {
        return;
      }

      const payload = (await response.json()) as NotificationsResponse;
      setNotifications(Array.isArray(payload.notifications) ? payload.notifications : []);
    } catch {
      // Leave current notifications state untouched on transient errors.
    }
  }

  async function searchWorkflows(): Promise<void> {
    const query = searchQuery.trim();
    if (!query) {
      setSearchMessage('Enter a feature, bug, slug, run ID, or wildcard pattern.');
      return;
    }

    setSearchMessage('Searching workflows...');
    try {
      const normalizedBaseUrl = baseUrl.replace(/\/$/, '');
      const response = await fetch(`${normalizedBaseUrl}/api/workflows/search?q=${encodeURIComponent(query)}`, {
        headers: { 'x-user-kid': currentUserKid || 'system-user' }
      });
      const result = (await response.json()) as WorkflowSearchResponse;
      if (!response.ok || !result.ok) throw new Error(result.error || `Search failed with status ${response.status}`);

      const matches = Array.isArray(result.matches) ? result.matches : [];
      const match = matches.find((item) => item.runId);
      if (!match?.runId) {
        setWorkflowRunToLoad(null);
        setSearchMessage(matches.length > 0
          ? 'A matching spec was found, but no workflow run is available to load.'
          : 'No matching feature, bug, slug, or workflow run found.');
        return;
      }

      setWorkflowRunToLoad(match);
      if (match.kind === 'bug') {
        onActiveBugChange({ workItemNumber: match.label, prompt: '', runId: match.runId });
        onMenuChange('bug-fix');
      } else {
        setStoryNumber(match.label);
        onWorkflowRunIdChange(match.runId, 'running');
        onMenuChange(match.kind === 'quick-feature' ? 'quick-build' : 'build');
      }
      const workflowLabel = match.kind === 'quick-feature' ? 'user story' : match.kind;
      setSearchMessage(`Loaded ${workflowLabel} workflow ${match.runId}.`);
    } catch (error) {
      setWorkflowRunToLoad(null);
      setSearchMessage(error instanceof Error ? error.message : String(error));
    }
  }

  const activeBugStatus = activeBug?.status ?? '';
  const activeBugLabel = ['created', 'running', 'paused'].includes(activeBugStatus)
    ? `Bug ${activeBug?.workItemNumber || activeBug?.runId || 'report'}`
    : '';
  const activeStoryLabel = activeBugLabel || activeStoryNumber || activeStoryRunId || selectedFeature?.feature || 'None';
  const activeWorkflowRunning = ['created', 'running', 'paused'].includes(activeBugStatus) || ['created', 'running', 'paused'].includes(activeStoryStatus);
  const onboardingProgress = onboardingTotalSteps > 0
    ? onboardingCompletedSteps / onboardingTotalSteps
    : 0;
  const onboardingTone = onboardingProgress >= 1
    ? 'green'
    : onboardingProgress >= 0.75
    ? 'lime'
    : onboardingProgress >= 0.5
    ? 'orange'
    : 'indigo';

  const kpiCards: Array<{ value: string; label: string; delta: string; tone: 'indigo' | 'orange' | 'yellow' | 'lime' | 'green' | 'red'; target: HomeMenu; details?: string }> = [
    {
      value: engineConnected ? 'Connected' : 'Not Connected',
      label: 'Engine',
      delta: engineConnected ? '+ Healthy' : '- Unhealthy',
      tone: engineConnected ? 'green' : 'indigo',
      target: 'settings'
    },
    {
      value: `${onboardingCompletedSteps}/${onboardingTotalSteps}`,
      label: 'Onboarding Status',
      delta: onboardingCompletedSteps === onboardingTotalSteps ? '+ Onboarded' : 'Onboarding...',
      tone: onboardingTone,
      target: 'onboard'
    },
    {
      value: String(agentsConfiguredCount),
      label: 'Agent Skills Available',
      delta: agentsConfiguredCount > 0 ? '+ Active' : '+ None Configured',
      tone: agentsConfiguredCount > 0 ? 'green' : 'indigo',
      target: 'configure'
    },
    {
      value: activeStoryLabel,
      label: 'Active Story',
      delta: activeStoryLabel === 'None' ? '+ Select Story' : '+ Live',
      tone: activeWorkflowRunning ? 'green' : 'indigo',
      target: activeBugLabel ? 'bug-fix' : 'build'
    }
  ];

  function toInitials(name: string): string {
    const cleanedName = name.trim();
    if (!cleanedName) {
      return 'SU';
    }

    const tokens = cleanedName.split(/\s+/).filter(Boolean);
    if (tokens.length === 1) {
      return tokens[0].slice(0, 2).toUpperCase();
    }

    return `${tokens[0][0] || ''}${tokens[tokens.length - 1][0] || ''}`.toUpperCase();
  }

  const userInitials = currentUserInitials || toInitials(currentUserName);

  const normalizedCountryCode = currentCountryCode.trim().toUpperCase();
  const countryFlagImageUrl = /^[A-Z]{2}$/.test(normalizedCountryCode)
    ? `https://flagcdn.com/24x18/${normalizedCountryCode.toLowerCase()}.png`
    : '';

  function renderMenuView() {
    if (activeMenu === 'adapt') {
      return (
        <AdaptMenuView
          baseUrl={baseUrl}
          currentUserKid={currentUserKid}
        />
      );
    }

    if (activeMenu === 'build') {
      return (
        <BuildMenuView
          baseUrl={baseUrl}
          currentUserKid={currentUserKid}
          storyNumber={storyNumber}
          storyInputError={storyInputError}
          activeStoryNumber={activeStoryNumber}
          activeStoryPrompt={activeStoryPrompt}
          onWorkflowRunIdChange={onWorkflowRunIdChange}
          selectedFeature={selectedFeature}
          specLoading={specLoading}
          setStoryNumber={setStoryNumber}
          onStartStoryForDevelopment={onStartStoryForDevelopment}
          workflowRunToLoad={workflowRunToLoad?.kind === 'feature' ? workflowRunToLoad.runId : activeStoryRunId || null}
        />
      );
    }

    if (activeMenu === 'quick-build') {
      return (
        <QuickBuildMenuView
          baseUrl={baseUrl}
          currentUserKid={currentUserKid}
          storyNumber={storyNumber}
          storyInputError={storyInputError}
          activeStoryNumber={activeStoryNumber}
          activeStoryPrompt={activeStoryPrompt}
          setStoryNumber={setStoryNumber}
          onStartStoryForDevelopment={onStartStoryForDevelopment}
          onWorkflowRunIdChange={onWorkflowRunIdChange}
          workflowRunToLoad={workflowRunToLoad?.kind === 'quick-feature' ? workflowRunToLoad.runId : null}
        />
      );
    }

    if (activeMenu === 'bug-fix') {
      return (
        <BugFixMenuView
          activeBug={activeBug}
          onActiveBugChange={onActiveBugChange}
          baseUrl={baseUrl}
          currentUserKid={currentUserKid}
          workflowRunToLoad={workflowRunToLoad?.kind === 'bug' ? workflowRunToLoad.runId : null}
        />
      );
    }

    if (activeMenu === 'constitution') {
      return (
        <ConstitutionMenuView
          baseUrl={baseUrl}
          currentUserKid={currentUserKid}
        />
      );
    }

    if (activeMenu === 'usage') {
      return (
        <UsageMenuView
          baseUrl={baseUrl}
          currentUserKid={currentUserKid}
        />
      );
    }

    if (activeMenu === 'history') {
      return (
        <HistoryMenuView
          baseUrl={baseUrl}
          currentUserKid={currentUserKid}
          onWorkflowLoaded={({ runId, workflowId, status, inputs }) => {
            const normalizedWorkflowId = workflowId.trim().toLowerCase();
            const kind = normalizedWorkflowId === 'bug'
              ? 'bug'
              : normalizedWorkflowId === 'quick-feature' || normalizedWorkflowId === 'user-story' ? 'quick-feature' : 'feature';
            setWorkflowRunToLoad({ kind, workflowId: kind, slug: null, runId, label: '', updatedAt: null });
            if (kind === 'bug') onMenuChange('bug-fix');
            else {
              const workItemNumber = String(inputs?.spec ?? '').match(/(?:^|\|\s*)Work item:\s*([^|]+)/i)?.[1]?.trim() ?? '';
              onWorkflowRunIdChange(runId, status, workItemNumber);
              onMenuChange(kind === 'quick-feature' ? 'quick-build' : 'build');
            }
          }}
          onWorkflowKilled={(runId, workflowId) => {
            if (['feature', 'quick-feature', 'user-story'].includes(workflowId.trim().toLowerCase()) && runId === activeStoryRunId) {
              onWorkflowRunIdChange(runId, 'aborted');
            }
            if (workflowId === 'bug' && runId === activeBug?.runId && activeBug) {
              onActiveBugChange({ ...activeBug, status: 'aborted' });
            }
          }}
        />
      );
    }

    if (activeMenu === 'knowledge-graph') {
      return (
        <KnowledgeGraphView
          baseUrl={baseUrl}
          currentUserKid={currentUserKid}
        />
      );
    }

    if (activeMenu === 'token-usage') {
      return (
        <UsageMenuView
          baseUrl={baseUrl}
          currentUserKid={currentUserKid}
        />
      );
    }

    if (activeMenu === 'otlp-telemetry') {
      return (
        <OtlpTelemetryView
          baseUrl={baseUrl}
          currentUserKid={currentUserKid}
        />
      );
    }

    if (activeMenu === 'onboard') {
      return (
        <OnboardMenuView
          baseUrl={baseUrl}
          currentUserKid={currentUserKid}
        />
      );
    }

    if (activeMenu === 'configure') {
      return (
        <ConfigureMenuView
          baseUrl={baseUrl}
          currentUserKid={currentUserKid}
        />
      );
    }

    if (activeMenu === 'git-configuration') {
      return (
        <GitConfigurationMenuView
          baseUrl={baseUrl}
          currentUserKid={currentUserKid}
        />
      );
    }

    if (activeMenu === 'security') {
      return (
        <SecurityMenuView
          systemDomain={currentDomainName}
          baseUrl={baseUrl}
          currentUserKid={currentUserKid}
        />
      );
    }

    if (activeMenu === 'settings') {
      return (
        <SettingsMenuView
          baseUrl={baseUrl}
          currentUserKid={currentUserKid}
          setBaseUrl={setBaseUrl}
          themeMode={themeMode}
          setThemeMode={setThemeMode}
        />
      );
    }

    if (activeMenu === 'help') {
      return <HelpMenuView baseUrl={baseUrl} currentUserKid={currentUserKid} />;
    }


    return (
      <BuildMenuView
        baseUrl={baseUrl}
        currentUserKid={currentUserKid}
        storyNumber={storyNumber}
        storyInputError={storyInputError}
        activeStoryNumber={activeStoryNumber}
        activeStoryPrompt={activeStoryPrompt}
        onWorkflowRunIdChange={onWorkflowRunIdChange}
        selectedFeature={selectedFeature}
        specLoading={specLoading}
        setStoryNumber={setStoryNumber}
        onStartStoryForDevelopment={onStartStoryForDevelopment}
        workflowRunToLoad={workflowRunToLoad?.kind === 'feature' ? workflowRunToLoad.runId : activeStoryRunId || null}
      />
    );
  }

  return (
    <div className={`dashboard-scene theme-${themeMode}${isSidebarCollapsed ? ' dashboard-scene-sidebar-collapsed' : ''}`}>
      <aside className={`dashboard-sidebar${isSidebarCollapsed ? ' dashboard-sidebar-collapsed' : ''}`}>
        <MenuControlBar
          activeMenu={activeMenu}
          onSelectMenu={onMenuChange}
        />

        <div className="sidebar-hint-card">
        </div>
        <button
          type="button"
          className="dashboard-sidebar-toggle"
          onClick={() => setIsSidebarCollapsed((collapsed) => !collapsed)}
          aria-label={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!isSidebarCollapsed}
          title={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            {isSidebarCollapsed
              ? <path d="m9 5 7 7-7 7" />
              : <path d="m15 5-7 7 7 7" />}
          </svg>
        </button>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <label className="dashboard-search" htmlFor="dashboard-search-input">
            <span aria-hidden="true">Search</span>
            <input
              id="dashboard-search-input"
              type="search"
              placeholder="Search feature, bug, slug, or *pattern*"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  void searchWorkflows();
                }
              }}
            />
          </label>
          {searchMessage ? <span className="dashboard-search-message" role="status">{searchMessage}</span> : null}

          <div className="dashboard-actions" aria-label="Quick actions">
            <div className="dashboard-country-flag" title={`Country: ${currentCountryCode}`} aria-label={`Country ${currentCountryCode}`}>
              {countryFlagImageUrl ? (
                <img
                  className="dashboard-country-flag-image"
                  src={countryFlagImageUrl}
                  alt={`${normalizedCountryCode} flag`}
                />
              ) : (
                <span className="dashboard-country-fallback" aria-hidden="true">🌐</span>
              )}
            </div>
            <div className="dashboard-notifications" ref={notificationsPanelRef}>
              <button
                type="button"
                className="dashboard-avatar dashboard-avatar-button"
                title={currentUserName}
                aria-label={`Logged in user ${currentUserName}, ${notifications.length} notifications`}
                onClick={() => setNotificationsOpen((current) => !current)}
              >
                {userInitials}
                {notifications.length > 0 ? (
                  <span className="dashboard-notification-badge">{notifications.length}</span>
                ) : null}
              </button>

              {notificationsOpen ? (
                <div className="dashboard-notification-popup" role="menu" aria-label="Notifications">
                  <div className="dashboard-notification-header">
                    <span>Notifications</span>
                    <button
                      type="button"
                      className="dashboard-notification-clear-all"
                      onClick={() => { void clearAllNotifications(); }}
                      disabled={notifications.length === 0}
                    >
                      Clear All
                    </button>
                  </div>
                  {notifications.length === 0 ? (
                    <p className="dashboard-notification-empty">No open notifications.</p>
                  ) : (
                    notifications.map((notification, index) => (
                      <div className="dashboard-notification-item" key={`${notification.captured_on}-${index}`}>
                        <button
                          type="button"
                          className="dashboard-notification-close"
                          aria-label="Dismiss notification"
                          onClick={() => { void closeNotification(notification.captured_on); }}
                        >
                          ×
                        </button>
                        <p className="dashboard-notification-message">{notification.message}</p>
                        <span className="dashboard-notification-time">{new Date(notification.captured_on).toLocaleString()}</span>
                      </div>
                    ))
                  )}
                </div>
              ) : null}
            </div>
          </div>
        </header>

        <section className="dashboard-kpi-row" aria-label="Overview cards">
          {kpiCards.map((card) => (
            <button
              key={card.label}
              type="button"
              className={`kpi-card kpi-${card.tone}`}
              title={card.details}
              onClick={() => onMenuChange(card.target)}
            >
              <p className="kpi-value">{card.value}</p>
              <div className="kpi-meta-row">
                <p>{card.label}</p>
                <span>{card.delta}</span>
              </div>
            </button>
          ))}
        </section>

        <section className={`dashboard-content-wrap${activeMenu === 'vibe' ? ' dashboard-content-wrap-vibe' : ''}`}>
          <div className="dashboard-vibe-panel" hidden={activeMenu !== 'vibe'}>
            <VibeView baseUrl={baseUrl} currentUserKid={currentUserKid} isActive={activeMenu === 'vibe'} />
          </div>
          {activeMenu !== 'vibe' ? renderMenuView() : null}
        </section>
      </main>
    </div>
  );
}
