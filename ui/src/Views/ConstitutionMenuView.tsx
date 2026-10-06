import { ChangeEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useToastService } from '../services/toast.service';
import { useAvailableHeight } from '../hooks/useAvailableHeight';
import MarkdownViewer from '../components/MarkdownViewer';

type ConstitutionMenuViewProps = {
  baseUrl: string;
  currentUserKid: string;
};

type ConstitutionResponse = {
  ok: boolean;
  markdown?: string;
  source?: 'custom' | 'default';
  error?: string;
};

type ConstitutionViewMode = 'preview' | 'edit';

export default function ConstitutionMenuView({ baseUrl, currentUserKid }: ConstitutionMenuViewProps) {
  const [viewMode, setViewMode] = useState<ConstitutionViewMode>('preview');
  const [constitutionText, setConstitutionText] = useState<string>('');
  const [lastLoadedConstitutionText, setLastLoadedConstitutionText] = useState<string>('');
  const [hasChanges, setHasChanges] = useState<boolean>(false);
  const [savedAt, setSavedAt] = useState<string>('');
  const [loadingConstitution, setLoadingConstitution] = useState(false);
  const [savingConstitution, setSavingConstitution] = useState(false);
  const { showErrorToast, Toast } = useToastService({ durationMs: 5000, className: 'security-toast' });
  const viewRef = useRef<HTMLElement | null>(null);
  const availableHeight = useAvailableHeight(viewRef, 16);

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

  const loadConstitution = useCallback(async (): Promise<void> => {
    setLoadingConstitution(true);

    try {
      const result = await request<ConstitutionResponse>('/api/spadd/constitution');
      if (typeof result.markdown === 'string' && result.markdown.trim().length > 0) {
        setConstitutionText(result.markdown);
        setLastLoadedConstitutionText(result.markdown);
      } else {
        const fallback = await request<ConstitutionResponse>('/api/spadd/constitution/default');
        const fallbackMarkdown = fallback.markdown || '';
        setConstitutionText(fallbackMarkdown);
        setLastLoadedConstitutionText(fallbackMarkdown);
      }

      setHasChanges(false);
      setSavedAt('');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      try {
        const fallback = await request<ConstitutionResponse>('/api/spadd/constitution/default');
        const fallbackMarkdown = fallback.markdown || '';
        setConstitutionText(fallbackMarkdown);
        setLastLoadedConstitutionText(fallbackMarkdown);
        setHasChanges(false);
        setSavedAt('');
      } catch {
        showErrorToast(message);
        setConstitutionText('');
        setLastLoadedConstitutionText('');
        setHasChanges(false);
        setSavedAt('');
      }
    } finally {
      setLoadingConstitution(false);
    }
  }, [request, showErrorToast]);

  useEffect(() => {
    void loadConstitution();
  }, [loadConstitution]);

  const handleTextChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setConstitutionText(e.target.value);
    setHasChanges(true);
  };

  const handleSave = async () => {
    const markdown = constitutionText.trim();
    if (!markdown) {
      showErrorToast('Constitution content cannot be empty.');
      return;
    }

    setSavingConstitution(true);

    try {
      await request('/api/spadd/constitution', {
        method: 'POST',
        body: JSON.stringify({ markdown })
      });

      setSavedAt(new Date().toLocaleTimeString());
      setHasChanges(false);
      setConstitutionText(markdown);
      setLastLoadedConstitutionText(markdown);
      setViewMode('preview');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
    } finally {
      setSavingConstitution(false);
    }
  };

  const handleCancel = () => {
    if (hasChanges) {
      const confirmed = window.confirm(
        'You have unsaved changes. Are you sure you want to discard them?'
      );
      if (!confirmed) return;
    }
    setConstitutionText(lastLoadedConstitutionText);
    setHasChanges(false);
    setViewMode('preview');
  };

  return (
    <section
      ref={viewRef}
      className="panel menu-panel constitution-view"
      style={availableHeight !== undefined ? { height: `${availableHeight}px` } : undefined}
    >

      <div className="menu-view-card constitution-editor-card">
        <div className="constitution-editor-header">
          <h4>Architecture Document</h4>
          <div className="constitution-editor-controls">
            <div className="constitution-mode-toggle" role="group" aria-label="Constitution mode">
              <button
                type="button"
                className="constitution-mode-button"
                aria-pressed={viewMode === 'preview'}
                onClick={() => setViewMode('preview')}
              >
                Preview
              </button>
              <button
                type="button"
                className="constitution-mode-button"
                aria-pressed={viewMode === 'edit'}
                onClick={() => setViewMode('edit')}
              >
                Edit
              </button>
            </div>
            {viewMode === 'edit' ? (
              <div className="constitution-actions">
                <button
                  className="constitution-button constitution-button-save"
                  onClick={() => {
                    void handleSave();
                  }}
                  disabled={!hasChanges || savingConstitution || loadingConstitution}
                  aria-label="Save constitution"
                >
                  Save
                </button>
                <button
                  className="constitution-button constitution-button-cancel"
                  onClick={handleCancel}
                  disabled={savingConstitution}
                  aria-label="Cancel and discard changes"
                >
                  Cancel
                </button>
              </div>
            ) : null}
            <div className="constitution-header-status" aria-live="polite">
              {hasChanges ? <p className="constitution-unsaved-indicator">Unsaved changes</p> : savedAt ? <p className="constitution-save-time">Saved at {savedAt}</p> : null}
            </div>
          </div>
        </div>
        {viewMode === 'preview' ? (
          <div className="constitution-preview" aria-label="Constitution preview">
            {loadingConstitution ? <p>Loading constitution...</p> : constitutionText.trim() ? <MarkdownViewer content={constitutionText} /> : <p>Constitution unavailable. Check API access.</p>}
          </div>
        ) : (
          <textarea
            className="constitution-textarea"
            value={constitutionText}
            onChange={handleTextChange}
            disabled={loadingConstitution}
            placeholder={loadingConstitution ? 'Loading constitution...' : 'Constitution unavailable. Check API access.'}
            aria-label="Constitution text editor"
          />
        )}
      </div>
      {Toast}
    </section>
  );
}
