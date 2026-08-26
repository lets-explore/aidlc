import { FormEvent, useEffect, useMemo, useState } from 'react';
import HomeView from './Views/HomeView';
import type { ActiveBugDetails } from './Views/HomeView';
import type { HomeMenu } from './Views/MenuControlBar';

type ThemeMode = 'dark' | 'light';
const THEME_STORAGE_KEY = 'etrm-theme-mode';
const USER_KID_STORAGE_KEY = 'etrm-user-kid';

type JsonResponse<T> = {
  ok: boolean;
  error?: string;
} & T;

type FeatureRecord = {
  feature: string;
  fileName: string;
  path: string;
  createdAt: string;
  updatedAt: string;
};

type SpecResult = {
  feature: string;
  markdown: string;
};

type FlowState = {
  label: string;
  status: 'completed' | 'pending';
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
  const [baseUrl, setBaseUrl] = useState('http://localhost:3000');
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') {
      return 'dark';
    }

    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    return storedTheme === 'light' ? 'light' : 'dark';
  });

  const [features, setFeatures] = useState<FeatureRecord[]>([]);
  const [featuresLoading, setFeaturesLoading] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<FeatureRecord | null>(null);
  const [selectedSpecMarkdown, setSelectedSpecMarkdown] = useState('');
  const [specLoading, setSpecLoading] = useState(false);
  const [specError, setSpecError] = useState('');
  const [storyNumber, setStoryNumber] = useState('');
  const [activeStoryNumber, setActiveStoryNumber] = useState('');
  const [activeBug, setActiveBug] = useState<ActiveBugDetails | null>(null);
  const [storyInputError, setStoryInputError] = useState('');
  const [currentUserName, setCurrentUserName] = useState('System User');
  const [currentUserInitials, setCurrentUserInitials] = useState('SU');
  const [currentUserKid, setCurrentUserKid] = useState(getStoredUserKid);
  const [currentDomainName, setCurrentDomainName] = useState('LOCAL');
  const [currentCountryCode, setCurrentCountryCode] = useState('US');
  const [userKidReady, setUserKidReady] = useState(false);

  const normalizedBaseUrl = useMemo(() => baseUrl.replace(/\/$/, ''), [baseUrl]);

  function hasHeading(markdown: string, heading: string): boolean {
    const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = new RegExp(`^#{1,6}\\s+${escaped}\\b`, 'im');
    return pattern.test(markdown);
  }

  const flowStates = useMemo<FlowState[]>(() => {
    if (!selectedFeature) {
      return [
        { label: 'Specify', status: 'pending' },
        { label: 'Plan', status: 'pending' },
        { label: 'Tasks', status: 'pending' },
        { label: 'Implement', status: 'pending' }
      ];
    }

    const markdown = selectedSpecMarkdown;
    const planDone = hasHeading(markdown, 'Plan');
    const tasksDone = hasHeading(markdown, 'Tasks') || /\[[ xX]\]/.test(markdown);
    const implementDone =
      hasHeading(markdown, 'Implementation') ||
      hasHeading(markdown, 'Implement') ||
      /status\s*:\s*implemented/i.test(markdown);

    return [
      { label: 'Specify', status: 'completed' },
      { label: 'Plan', status: planDone ? 'completed' : 'pending' },
      { label: 'Tasks', status: tasksDone ? 'completed' : 'pending' },
      { label: 'Implement', status: implementDone ? 'completed' : 'pending' }
    ];
  }, [selectedFeature, selectedSpecMarkdown]);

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

  async function loadFeatures(): Promise<void> {
    setFeaturesLoading(true);
    setSpecError('');
    try {
      const result = await getJson<JsonResponse<{ features: FeatureRecord[] }>>('/api/spadd/features');
      setFeatures(result.features || []);

      if (!selectedFeature && result.features?.length) {
        setSelectedFeature(result.features[result.features.length - 1]);
      }
    } catch (loadError) {
      const message = loadError instanceof Error ? loadError.message : String(loadError);
      setSpecError(message);
      setFeatures([]);
      setSelectedFeature(null);
      setSelectedSpecMarkdown('');
    } finally {
      setFeaturesLoading(false);
    }
  }

  async function loadSpec(featureName: string): Promise<void> {
    setSpecLoading(true);
    setSpecError('');
    try {
      const result = await getJson<SpecResult>(`/api/spadd/specs/${encodeURIComponent(featureName)}`);
      setSelectedSpecMarkdown(result.markdown || '');
    } catch (loadError) {
      const message = loadError instanceof Error ? loadError.message : String(loadError);
      setSpecError(message);
      setSelectedSpecMarkdown('');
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
    if (!userKidReady) {
      return;
    }

    void loadFeatures();
  }, [normalizedBaseUrl, userKidReady, currentUserKid]);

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

  function onStartStoryForDevelopment(event: FormEvent): void {
    event.preventDefault();

    const normalizedStory = storyNumber.trim();
    if (!normalizedStory) {
      setStoryInputError('Feature number is required.');
      return;
    }

    setStoryInputError('');
    setActiveStoryNumber(normalizedStory);
    setStoryNumber('');
  }

  return (
    <HomeView
      baseUrl={baseUrl}
      themeMode={themeMode}
      storyNumber={storyNumber}
      storyInputError={storyInputError}
      activeStoryNumber={activeStoryNumber}
      activeBug={activeBug}
      currentUserName={currentUserName}
      currentUserInitials={currentUserInitials}
      currentUserKid={currentUserKid}
      currentDomainName={currentDomainName}
      currentCountryCode={currentCountryCode}
      featuresLoading={featuresLoading}
      specError={specError}
      features={features}
      selectedFeature={selectedFeature}
      specLoading={specLoading}
      flowStates={flowStates}
      activeMenu={activeHomeMenu}
      setBaseUrl={setBaseUrl}
      setThemeMode={setThemeMode}
      setStoryNumber={setStoryNumber}
      onStartStoryForDevelopment={onStartStoryForDevelopment}
      onActiveBugChange={setActiveBug}
      onRefreshFeatures={() => {
        void loadFeatures();
      }}
      onSelectFeature={setSelectedFeature}
      onMenuChange={setActiveHomeMenu}
    />
  );
}

export default App;