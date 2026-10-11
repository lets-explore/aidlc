import { useCallback, useEffect, useMemo, useState } from 'react';
import { useToastService } from '../services/toast.service';

type GitConfigurationMenuViewProps = {
  baseUrl: string;
  currentUserKid: string;
};

type GitConfiguration = {
  branchNumbering: 'sequential' | 'timestamp';
  branchPrefix: string;
  initCommitMessage: string;
  commitStyle: 'fixed' | 'conventional';
  autoCommitMessages: Record<string, string>;
  sourcePath: string | null;
  clonePath: string | null;
};

type GitConfigurationResponse = {
  ok: boolean;
  gitConfiguration: GitConfiguration;
  error?: string;
};

type GitConfigurationSaveResponse = GitConfigurationResponse;

export default function GitConfigurationMenuView({ baseUrl, currentUserKid }: GitConfigurationMenuViewProps) {
  const [configuration, setConfiguration] = useState<GitConfiguration | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const { showErrorToast, Toast } = useToastService({ durationMs: 5000, className: 'security-toast' });
  const normalizedBaseUrl = useMemo(() => baseUrl.replace(/\/$/, ''), [baseUrl]);

  const loadConfiguration = useCallback(async (): Promise<void> => {
    setLoading(true);
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/configure/git`, {
        headers: { 'x-user-kid': currentUserKid || 'system-user' }
      });
      const result = (await response.json()) as GitConfigurationResponse;
      if (!response.ok || !result.ok) throw new Error(result.error || `Request failed with status ${response.status}`);
      setConfiguration(result.gitConfiguration);
      setHasChanges(false);
    } catch (error) {
      setConfiguration(null);
      showErrorToast(error instanceof Error ? error.message : String(error));
    } finally {
      setLoading(false);
    }
  }, [currentUserKid, normalizedBaseUrl, showErrorToast]);

  async function saveConfiguration(): Promise<void> {
    if (!configuration) return;
    setSaving(true);
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/configure/git`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-user-kid': currentUserKid || 'system-user'
        },
        body: JSON.stringify({
          branchNumbering: configuration.branchNumbering,
          branchPrefix: configuration.branchPrefix,
          initCommitMessage: configuration.initCommitMessage,
          commitStyle: configuration.commitStyle,
          autoCommitMessages: configuration.autoCommitMessages
        })
      });
      const result = (await response.json()) as GitConfigurationSaveResponse;
      if (!response.ok || !result.ok) throw new Error(result.error || `Request failed with status ${response.status}`);
      setConfiguration(result.gitConfiguration);
      setHasChanges(false);
    } catch (error) {
      showErrorToast(error instanceof Error ? error.message : String(error));
    } finally {
      setSaving(false);
    }
  }

  function updateConfiguration(update: Partial<GitConfiguration>): void {
    setConfiguration((current) => current ? { ...current, ...update } : current);
    setHasChanges(true);
  }

  useEffect(() => {
    void loadConfiguration();
  }, [loadConfiguration]);

  return (
    <section className="panel menu-panel configure-view">
      <div className="menu-view-grid configure-layout-grid">
        <div className="configure-left-stack">
          <div className="menu-view-card configure-section-card">
            <div className="configure-section-header">
              <h3>Git Configuration</h3>
              <span className="configure-chip configure-chip-muted">Editable</span>
            </div>
            <div className="configure-input-grid">
              <fieldset className="configure-radio-group">
                <legend>Branch Numbering</legend>
                {(['sequential', 'timestamp'] as const).map((option) => (
                  <label key={option}>
                    <input type="radio" name="git-branch-numbering" value={option} checked={configuration?.branchNumbering === option} onChange={() => updateConfiguration({ branchNumbering: option })} disabled={loading || !configuration || saving} />
                    {option}
                  </label>
                ))}
              </fieldset>
              <label className="configure-field-label" htmlFor="git-config-branch-prefix">Branch Prefix</label>
              <input id="git-config-branch-prefix" className="configure-text-input" value={loading ? 'Loading...' : configuration?.branchPrefix || ''} onChange={(event) => updateConfiguration({ branchPrefix: event.target.value })} disabled={loading || !configuration} />
              <label className="configure-field-label" htmlFor="git-config-init-message">Initial Commit Message</label>
              <input id="git-config-init-message" className="configure-text-input" value={loading ? 'Loading...' : configuration?.initCommitMessage || ''} onChange={(event) => updateConfiguration({ initCommitMessage: event.target.value })} disabled={loading || !configuration} />
              <fieldset className="configure-radio-group">
                <legend>Commit Style</legend>
                {(['fixed', 'conventional'] as const).map((option) => (
                  <label key={option}>
                    <input type="radio" name="git-commit-style" value={option} checked={configuration?.commitStyle === option} onChange={() => updateConfiguration({ commitStyle: option })} disabled={loading || !configuration || saving} />
                    {option}
                  </label>
                ))}
              </fieldset>
              <p className="configure-agent-helper">Source: {configuration?.sourcePath || 'Cloned repository is not configured.'}</p>
              <button type="button" onClick={() => { void saveConfiguration(); }} disabled={saving || loading || !configuration || !hasChanges}>
                {saving ? 'Saving...' : 'Save Git Configuration'}
              </button>
            </div>
          </div>
        </div>

        <div className="configure-right-stack">
          <div className="menu-view-card configure-section-card">
            <div className="configure-section-header">
              <h3>Auto-Commit Messages</h3>
              <span className="configure-chip configure-chip-muted">Reference</span>
            </div>
            <div className="configure-input-grid git-auto-commit-message-list">
              {loading ? <p className="configure-no-agents">Loading Git configuration...</p> : null}
              {!loading && !configuration?.autoCommitMessages ? <p className="configure-no-agents">No auto-commit messages configured.</p> : null}
              {!loading && configuration ? Object.entries(configuration.autoCommitMessages).map(([key, message]) => (
                <div className="configure-process-row" key={key}>
                  <label htmlFor={`git-config-message-${key}`}>{key}</label>
                  <input id={`git-config-message-${key}`} className="configure-text-input" value={message} onChange={(event) => updateConfiguration({ autoCommitMessages: { ...configuration.autoCommitMessages, [key]: event.target.value } })} disabled={saving} />
                </div>
              )) : null}
            </div>
          </div>
        </div>
      </div>
      {Toast}
    </section>
  );
}
