import { useCallback, useEffect, useMemo, useState } from 'react';
import { useToastService } from '../services/toast.service';
import { APP_NAME_TITLE_CASE } from '../constants/branding';
import { resolveEngineBaseUrl } from '../services/engine-url.service';

type ThemeMode = 'dark' | 'light';

type SettingsMenuViewProps = {
  baseUrl: string;
  currentUserKid: string;
  setBaseUrl: (value: string) => void;
  themeMode: ThemeMode;
  setThemeMode: (theme: ThemeMode) => void;
};

type SettingsPayload = {
  baseUrl: string;
  themeMode: ThemeMode;
  reindexRequestedAt?: string;
  lastUpdated: string;
};

type SettingsResponse = {
  ok: boolean;
  settings: SettingsPayload;
  error?: string;
};

export default function SettingsMenuView({ baseUrl, currentUserKid, setBaseUrl, themeMode, setThemeMode }: SettingsMenuViewProps) {
  const [draftBaseUrl, setDraftBaseUrl] = useState(baseUrl);
  const [draftThemeMode, setDraftThemeMode] = useState<ThemeMode>(themeMode);
  const [saved, setSaved] = useState(false);
  const [themeSaved, setThemeSaved] = useState(false);
  const [loadingSettings, setLoadingSettings] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const { showErrorToast, Toast } = useToastService({ durationMs: 5000, className: 'security-toast' });

  const normalizedBaseUrl = useMemo(() => baseUrl.replace(/\/$/, ''), [baseUrl]);

  const parseJsonOrThrow = useCallback(async <T,>(response: Response): Promise<T> => {
    const payload = (await response.json()) as T;
    if (!response.ok) {
      const maybeError = payload as { error?: string };
      throw new Error(maybeError.error || `Request failed with status ${response.status}`);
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

  const loadSettings = useCallback(async (): Promise<void> => {
    setLoadingSettings(true);

    try {
      const result = await request<SettingsResponse>('/api/settings');
      const nextBaseUrl = resolveEngineBaseUrl(result.settings.baseUrl, baseUrl);
      const nextTheme = result.settings.themeMode || themeMode;

      setDraftBaseUrl(nextBaseUrl);
      setDraftThemeMode(nextTheme);
      setBaseUrl(nextBaseUrl);
      setThemeMode(nextTheme);
      setSaved(false);
      setThemeSaved(false);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
    } finally {
      setLoadingSettings(false);
    }
  }, [baseUrl, request, setBaseUrl, setThemeMode, showErrorToast, themeMode]);

  useEffect(() => {
    setDraftBaseUrl(baseUrl);
  }, [baseUrl]);

  useEffect(() => {
    setDraftThemeMode(themeMode);
  }, [themeMode]);

  useEffect(() => {
    void loadSettings();
  }, [loadSettings]);

  async function onSave(): Promise<void> {
    const trimmed = draftBaseUrl.trim();
    if (!trimmed) {
      return;
    }

    setSavingSettings(true);

    try {
      const result = await request<SettingsResponse>('/api/settings', {
        method: 'PUT',
        body: JSON.stringify({
          baseUrl: trimmed,
          themeMode
        })
      });

      setBaseUrl(result.settings.baseUrl);
      setDraftBaseUrl(result.settings.baseUrl);
      setSaved(true);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
      setSaved(false);
    } finally {
      setSavingSettings(false);
    }
  }

  async function onSaveTheme(): Promise<void> {
    setSavingSettings(true);

    try {
      const result = await request<SettingsResponse>('/api/settings', {
        method: 'PUT',
        body: JSON.stringify({
          baseUrl,
          themeMode: draftThemeMode
        })
      });

      setThemeMode(result.settings.themeMode);
      setDraftThemeMode(result.settings.themeMode);
      setThemeSaved(true);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
      setThemeSaved(false);
    } finally {
      setSavingSettings(false);
    }
  }

  return (
    <section className="panel menu-panel">
      <div className="menu-view-grid settings-layout-grid">
        <div className="menu-view-card settings-card">
          <div className="settings-form-row">
            <label htmlFor="base-url-home">{APP_NAME_TITLE_CASE} Engine URL</label>
            <input
              id="base-url-home"
              value={draftBaseUrl}
              onChange={(event) => {
                setDraftBaseUrl(event.target.value);
                setSaved(false);
              }}
              placeholder="http://localhost:3000"
            />
          </div>
          <div className="settings-save-row">
            <button
              type="button"
              onClick={() => {
                void onSave();
              }}
              disabled={!draftBaseUrl.trim() || draftBaseUrl.trim() === baseUrl || savingSettings || loadingSettings}
            >
              Save Settings
            </button>
            {saved ? <span className="settings-save-note">Saved</span> : null}
          </div>
        </div>

        <div className="menu-view-card settings-card">
          <div className="settings-reindex-block">
            <p className="settings-reindex-title">Theme</p>
            <p className="empty-text">Switch between the current dark palette and a light white, grey, and blue palette.</p>
          </div>
          <div className="settings-theme-row" role="group" aria-label="Theme selection">
            <button
              type="button"
              className={draftThemeMode === 'dark' ? 'settings-theme-option settings-theme-option-active' : 'settings-theme-option'}
              onClick={() => {
                setDraftThemeMode('dark');
                setThemeSaved(false);
              }}
            >
              Dark
            </button>
            <button
              type="button"
              className={draftThemeMode === 'light' ? 'settings-theme-option settings-theme-option-active' : 'settings-theme-option'}
              onClick={() => {
                setDraftThemeMode('light');
                setThemeSaved(false);
              }}
            >
              Light
            </button>
          </div>
          <div className="settings-save-row settings-save-row-left">
            <button
              type="button"
              onClick={() => {
                void onSaveTheme();
              }}
              disabled={draftThemeMode === themeMode || savingSettings || loadingSettings}
            >
              Save Theme
            </button>
            {themeSaved ? <span className="settings-save-note">Saved</span> : null}
          </div>
        </div>
      </div>
      {Toast}
    </section>
  );
}
