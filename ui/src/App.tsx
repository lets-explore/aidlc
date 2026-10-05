import { useEffect, useMemo, useState } from 'react';
import HomeView from './Views/HomeView';
import type { ActiveBugDetails } from './Views/HomeView';
import type { HomeMenu } from './Views/MenuControlBar';
import { getDefaultEngineBaseUrl } from './services/engine-url.service';

type ThemeMode = 'dark' | 'light';
const THEME_STORAGE_KEY = 'etrm-theme-mode';
const USER_KID_STORAGE_KEY = 'etrm-user-kid';

type FeatureRecord = {
  feature: string;
  fileName: string;
  path: string;
  createdAt: string;
  updatedAt: string;
};

type CurrentUserResult = {
  ok: boolean;
  userName: string;
  fullName: string;
  initials: string;
  domainName: string;
};

function extractCountryFromLocale(locale: string): string {
  const parts = locale.replace(/_/g, '-').split('-').filter(Boolean);
  for (let index = 1; index < parts.length; index += 1) {
    const part = parts[index];
    if (/^[A-Za-z]{2}$/.test(part)) {
      return part.toUpperCase();
    }
  }
  return '';
}

function detectCountryCode(): string {
  if (typeof navigator !== 'undefined') {
    const localeCandidates = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const locale of localeCandidates) {
      const country = extractCountryFromLocale(locale || '');
      if (country) {
        return country;
      }
    }
  }

  try {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const timezoneCountryMap: Record<string, string> = {
      'America/Los_Angeles': 'US',
      'America/Chicago': 'US',
      'America/New_York': 'US',
      'Europe/London': 'GB',
      'Europe/Paris': 'FR',
      'Europe/Berlin': 'DE',
      'Asia/Kolkata': 'IN',
      'Asia/Tokyo': 'JP',
      'Australia/Sydney': 'AU'
    };

    return timezoneCountryMap[timezone] || 'US';
  } catch {
    return 'US';
  }
}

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

function getStoredUserKid(): string {
  if (typeof window === 'undefined') {
    return '';
  }

  const savedKid = window.localStorage.getItem(USER_KID_STORAGE_KEY) || '';
  return savedKid.trim();
}

async function getInitialUserKid(baseUrl: string): Promise<string> {
  const url = `${baseUrl}/api/current-user`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      return getStoredUserKid() || 'system-user';
    }

    const payload = (await response.json()) as CurrentUserResult;
    return payload.userName?.trim() || getStoredUserKid() || 'system-user';
  } catch {
    return getStoredUserKid() || 'system-user';
  }
}

function App() {
  const [activeHomeMenu, setActiveHomeMenu] = useState<HomeMenu>('build');
  const [baseUrl, setBaseUrl] = useState(getDefaultEngineBaseUrl);
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') {
      return 'dark';
    }

    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    return storedTheme === 'light' ? 'light' : 'dark';
  });

  const [selectedFeature] = useState<FeatureRecord | null>(null);
  const [specLoading, setSpecLoading] = useState(false);
  const [, setSpecError] = useState('');
  const [storyNumber, setStoryNumber] = useState('');
  const [activeStoryNumber, setActiveStoryNumber] = useState('');
  const [activeStoryPrompt, setActiveStoryPrompt] = useState('');
  const [activeStoryRunId, setActiveStoryRunId] = useState('');
  const [activeStoryStatus, setActiveStoryStatus] = useState('');
  const [activeBug, setActiveBug] = useState<ActiveBugDetails | null>(null);
  const [storyInputError, setStoryInputError] = useState('');
  const [currentUserName, setCurrentUserName] = useState('System User');
  const [currentUserInitials, setCurrentUserInitials] = useState('SU');
  const [currentUserKid, setCurrentUserKid] = useState(getStoredUserKid);
  const [currentDomainName, setCurrentDomainName] = useState('LOCAL');
  const [currentCountryCode, setCurrentCountryCode] = useState('US');
  const [userKidReady, setUserKidReady] = useState(false);

  const normalizedBaseUrl = useMemo(() => baseUrl.replace(/\/$/, ''), [baseUrl]);

  async function parseJsonOrThrow<T>(response: Response): Promise<T> {
    const payload = (await response.json()) as T;
    if (!response.ok) {
      const maybeError = payload as { error?: string };
      throw new Error(maybeError.error || `Request failed with status ${response.status}`);
    }
    return payload;
  }

  async function getJson<T>(path: string): Promise<T> {
    const url = `${normalizedBaseUrl}${path}`;
    try {
      const response = await fetch(url, {
        headers: {
          'x-user-kid': currentUserKid || 'system-user'
        }
      });
      return parseJsonOrThrow<T>(response);
    } catch (fetchError) {
      const message = fetchError instanceof Error ? fetchError.message : String(fetchError);
      throw new Error(`GET ${url} failed: ${message}`);
    }
  }

  async function loadSpec(featureName: string): Promise<void> {
    setSpecLoading(true);
    setSpecError('');
    try {
      await getJson<unknown>(`/api/spadd/specs/${encodeURIComponent(featureName)}`);
    } catch (loadError) {
      const message = loadError instanceof Error ? loadError.message : String(loadError);
      setSpecError(message);
    } finally {
      setSpecLoading(false);
    }
  }

  useEffect(() => {
    async function initializeUserKid(): Promise<void> {
      const resolvedKid = await getInitialUserKid(normalizedBaseUrl);
      setCurrentUserKid(resolvedKid);
      setUserKidReady(true);

      if (typeof window !== 'undefined') {
        window.localStorage.setItem(USER_KID_STORAGE_KEY, resolvedKid);
      }
    }

    void initializeUserKid();
  }, [normalizedBaseUrl]);

  useEffect(() => {
    setCurrentCountryCode(detectCountryCode());
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    window.localStorage.setItem(THEME_STORAGE_KEY, themeMode);
  }, [themeMode]);

  useEffect(() => {
    async function loadCurrentUser(): Promise<void> {
      if (!userKidReady) {
        return;
      }

      try {
        const result = await getJson<CurrentUserResult>('/api/current-user');
        const resolvedName = result.fullName || result.userName || 'System User';
        const resolvedKid = result.userName?.trim() || currentUserKid || 'system-user';
        setCurrentUserName(resolvedName);
        setCurrentUserInitials(result.initials || toInitials(resolvedName));
        setCurrentUserKid(resolvedKid);
        setCurrentDomainName((result.domainName || 'local').toUpperCase());

        if (typeof window !== 'undefined') {
          window.localStorage.setItem(USER_KID_STORAGE_KEY, resolvedKid);
        }
      } catch (loadError) {
        const errorMessage = loadError instanceof Error ? loadError.message : String(loadError);
        console.error('Failed to load current user:', errorMessage, loadError);
        setCurrentUserName('System User');
        setCurrentUserInitials('SU');
        setCurrentDomainName('LOCAL');
      }
    }

    void loadCurrentUser();
  }, [normalizedBaseUrl, userKidReady, currentUserKid]);

  useEffect(() => {
    if (!selectedFeature || !userKidReady) {
      return;
    }
    void loadSpec(selectedFeature.feature);
  }, [selectedFeature, normalizedBaseUrl, userKidReady, currentUserKid]);

  function onStartStoryForDevelopment(workItemNumber: string, prompt: string): void {
    const normalizedStory = workItemNumber.trim();
    const normalizedPrompt = prompt.trim();
    if (!normalizedStory && !normalizedPrompt) {
      setStoryInputError('Enter a feature number or describe what you want to build.');
      return;
    }

    setStoryInputError('');
    setActiveStoryRunId('');
    setActiveStoryStatus('idle');
    setActiveStoryNumber(normalizedStory);
    setActiveStoryPrompt(normalizedPrompt);
  }

  return (
    <HomeView
      baseUrl={baseUrl}
      themeMode={themeMode}
      storyNumber={storyNumber}
      storyInputError={storyInputError}
      activeStoryNumber={activeStoryNumber}
      activeStoryPrompt={activeStoryPrompt}
      activeStoryRunId={activeStoryRunId}
      activeStoryStatus={activeStoryStatus}
      activeBug={activeBug}
      currentUserName={currentUserName}
      currentUserInitials={currentUserInitials}
      currentUserKid={currentUserKid}
      currentDomainName={currentDomainName}
      currentCountryCode={currentCountryCode}
      selectedFeature={selectedFeature}
      specLoading={specLoading}
      activeMenu={activeHomeMenu}
      setBaseUrl={setBaseUrl}
      setThemeMode={setThemeMode}
      setStoryNumber={setStoryNumber}
      onStartStoryForDevelopment={onStartStoryForDevelopment}
      onWorkflowRunIdChange={(runId, status, storyNumberForLoadedRun) => {
        if (status === 'aborted' && runId === activeStoryRunId) {
          setActiveStoryNumber('');
          setActiveStoryPrompt('');
          setActiveStoryRunId('');
          setActiveStoryStatus(status);
          return;
        }
        if (storyNumberForLoadedRun !== undefined) setActiveStoryNumber(storyNumberForLoadedRun);
        setActiveStoryRunId(runId);
        setActiveStoryStatus(status);
      }}
      onActiveBugChange={setActiveBug}
      onMenuChange={setActiveHomeMenu}
    />
  );
}

export default App;