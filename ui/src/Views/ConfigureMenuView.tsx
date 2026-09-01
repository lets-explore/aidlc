import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useToastService } from '../services/toast.service';
import { useAvailableHeight } from '../hooks/useAvailableHeight';

type ConfigureMenuViewProps = {
  baseUrl: string;
  currentUserKid: string;
};

type ConfigurePayload = {
  tokenLimits: {
    sessionTokenLimit: number | null;
    workItemTokenLimit: number | null;
  };
  processSetup: {
    humanLoopEnabled: boolean;
    skipUserApproval: boolean;
  };
  agentPlatform: {
    agentPrompts: Record<string, string>;
  };
  lastUpdated: string;
};

type ConfigureResponse = {
  ok: boolean;
  configure: ConfigurePayload;
  error?: string;
};

type RepoAgentPromptItem = {
  agentName: string;
  prompt: string;
  fileName: string;
  relativePath: string;
};

type RepoAgentPromptResponse = {
  ok: boolean;
  prompts: RepoAgentPromptItem[];
  sourcePath: string | null;
  clonePath: string | null;
  savedRelativePath?: string;
  error?: string;
};

type TemplateRegistryItem = {
  name: string;
  badge: string;
  description: string;
  templateText: string;
  fileName?: string;
};

type TemplateRegistryResponse = {
  ok: boolean;
  templates: TemplateRegistryItem[];
  sourcePath: string | null;
  clonePath: string | null;
  error?: string;
};

export default function ConfigureMenuView({ baseUrl, currentUserKid }: ConfigureMenuViewProps) {
  const [sessionTokenLimit, setSessionTokenLimit] = useState('');
  const [workItemTokenLimit, setWorkItemTokenLimit] = useState('');
  const [resourceLimitsSaved, setResourceLimitsSaved] = useState(false);
  const [processSetupSaved, setProcessSetupSaved] = useState(false);
  const [humanLoopEnabled, setHumanLoopEnabled] = useState(true);
  const [skipUserApproval, setSkipUserApproval] = useState(false);
  const viewRef = useRef<HTMLElement | null>(null);
  const availableHeight = useAvailableHeight(viewRef, 16);

  const [editingAgentName, setEditingAgentName] = useState<string | null>(null);
  const [agentPrompts, setAgentPrompts] = useState<Record<string, string>>({});
  const [editingPromptText, setEditingPromptText] = useState('');
  const [promptHasChanges, setPromptHasChanges] = useState(false);
  const [editingTemplateName, setEditingTemplateName] = useState<string | null>(null);
  const [editingTemplateText, setEditingTemplateText] = useState('');
  const [templateHasChanges, setTemplateHasChanges] = useState(false);
  const [loadingConfigure, setLoadingConfigure] = useState(false);
  const [savingConfigure, setSavingConfigure] = useState(false);
  const { showErrorToast, Toast } = useToastService({ durationMs: 5000, className: 'security-toast' });

  const normalizedBaseUrl = useMemo(() => baseUrl.replace(/\/$/, ''), [baseUrl]);

  const [templateRegistry, setTemplateRegistry] = useState<TemplateRegistryItem[]>([]);

  const templateMap = useMemo(
    () => Object.fromEntries(templateRegistry.map((template) => [template.name, template])),
    [templateRegistry]
  );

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

  const loadConfigure = useCallback(async (): Promise<void> => {
    setLoadingConfigure(true);

    try {
      const result = await request<ConfigureResponse>('/api/configure');
      setSessionTokenLimit(
        result.configure.tokenLimits.sessionTokenLimit === null
          ? ''
          : String(result.configure.tokenLimits.sessionTokenLimit)
      );
      setWorkItemTokenLimit(
        result.configure.tokenLimits.workItemTokenLimit === null
          ? ''
          : String(result.configure.tokenLimits.workItemTokenLimit)
      );
      setHumanLoopEnabled(result.configure.processSetup.humanLoopEnabled);
      setSkipUserApproval(result.configure.processSetup.skipUserApproval);

      setResourceLimitsSaved(false);
      setProcessSetupSaved(false);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
    } finally {
      setLoadingConfigure(false);
    }
  }, [request, showErrorToast]);

  const loadTemplateRegistry = useCallback(async (): Promise<void> => {
    try {
      const result = await request<TemplateRegistryResponse>('/api/configure/templates');
      setTemplateRegistry(Array.isArray(result.templates) ? result.templates : []);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
      setTemplateRegistry([]);
    }
  }, [request, showErrorToast]);

  function normalizePromptMapKey(agentName: string): string {
    const stripped = agentName
      .replace(/\bspeckit.\b/gi, '')
      .replace(/\b.agent\b/gi, '')
      .replace(/[_\s]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '')
      .trim()
      .toLowerCase();

    return stripped || agentName.trim().toLowerCase();
  }

  const loadRepoAgentPrompts = useCallback(async (): Promise<void> => {
    try {
      const result = await request<RepoAgentPromptResponse>('/api/configure/agent-prompts/repo');
      const promptMap = Object.fromEntries(
        (Array.isArray(result.prompts) ? result.prompts : []).map((item) => [normalizePromptMapKey(item.agentName), item.prompt])
      );
      setAgentPrompts(promptMap);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
      setAgentPrompts({});
    }
  }, [request, showErrorToast]);

  useEffect(() => {
    void loadConfigure();
    void loadRepoAgentPrompts();
    void loadTemplateRegistry();
  }, [loadConfigure, loadRepoAgentPrompts, loadTemplateRegistry]);

  async function saveResourceLimits(): Promise<void> {
    const sessionValue = Number.parseInt(sessionTokenLimit, 10);
    const workItemValue = Number.parseInt(workItemTokenLimit, 10);

    if (!Number.isInteger(sessionValue) || sessionValue < 0 || !Number.isInteger(workItemValue) || workItemValue < 0) {
      showErrorToast('Token limits must be non-negative whole numbers.');
      return;
    }

    setSavingConfigure(true);

    try {
      await request('/api/configure/token-limits', {
        method: 'PUT',
        body: JSON.stringify({
          sessionTokenLimit: sessionValue,
          workItemTokenLimit: workItemValue
        })
      });
      setResourceLimitsSaved(true);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
      setResourceLimitsSaved(false);
    } finally {
      setSavingConfigure(false);
    }
  }

  async function saveProcessSetup(): Promise<void> {
    setSavingConfigure(true);

    try {
      await request('/api/configure/process-setup', {
        method: 'PUT',
        body: JSON.stringify({
          humanLoopEnabled,
          skipUserApproval
        })
      });
      setProcessSetupSaved(true);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
      setProcessSetupSaved(false);
    } finally {
      setSavingConfigure(false);
    }
  }

  function handleOpenPromptEditor(agentName: string): void {
    setEditingAgentName(agentName);
    setEditingPromptText(agentPrompts[agentName] || '');
    setPromptHasChanges(false);
  }

  async function handleSavePrompt(): Promise<void> {
    if (editingAgentName) {
      const prompt = editingPromptText.trim();
      if (!prompt) {
        return;
      }

      setSavingConfigure(true);

      try {
        const result = await request<RepoAgentPromptResponse>('/api/configure/agent-prompts/repo', {
          method: 'PUT',
          body: JSON.stringify({
            agentName: editingAgentName,
            prompt
          })
        });

        const promptMap = Object.fromEntries(
          (Array.isArray(result.prompts) ? result.prompts : []).map((item) => [normalizePromptMapKey(item.agentName), item.prompt])
        );
        setAgentPrompts(promptMap);
        setPromptHasChanges(false);
        setEditingAgentName(null);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        showErrorToast(message);
      } finally {
        setSavingConfigure(false);
      }
    }
  }

  function handleCancelPrompt(): void {
    if (promptHasChanges) {
      const confirmed = window.confirm(
        'You have unsaved changes. Are you sure you want to discard them?'
      );
      if (!confirmed) return;
    }
    setEditingAgentName(null);
    setEditingPromptText('');
    setPromptHasChanges(false);
  }

  function handlePromptTextChange(newText: string): void {
    setEditingPromptText(newText);
    setPromptHasChanges(true);
  }

  function handleOpenTemplateEditor(templateName: string): void {
    const template = templateMap[templateName];
    if (!template) {
      return;
    }

    setEditingTemplateName(templateName);
    setEditingTemplateText(template.templateText);
    setTemplateHasChanges(false);
  }

  function handleTemplateTextChange(newText: string): void {
    setEditingTemplateText(newText);
    setTemplateHasChanges(true);
  }

  function handleCancelTemplate(): void {
    if (templateHasChanges) {
      const confirmed = window.confirm(
        'You have unsaved changes. Are you sure you want to discard them?'
      );
      if (!confirmed) return;
    }

    setEditingTemplateName(null);
    setEditingTemplateText('');
    setTemplateHasChanges(false);
  }

  function handleSaveTemplate(): void {
    if (!editingTemplateName) {
      return;
    }

    const templateText = editingTemplateText.trim();
    if (!templateText) {
      showErrorToast('Template content cannot be empty.');
      return;
    }

    setTemplateRegistry((current) =>
      current.map((template) => (
        template.name === editingTemplateName
          ? { ...template, templateText }
          : template
      ))
    );

    setTemplateHasChanges(false);
    setEditingTemplateName(null);
    setEditingTemplateText('');
  }

  return (
    <section
      ref={viewRef}
      className="panel menu-panel configure-view"
      style={availableHeight !== undefined ? { height: `${availableHeight}px` } : undefined}
    >
      <div className="menu-view-grid configure-layout-grid">
        <div className="configure-left-stack">
          <div className="menu-view-card configure-section-card">
            <div className="configure-section-header">
              <h3>Token Limits</h3>
              <span className="configure-chip configure-chip-muted">Optional</span>
            </div>

            <div className="configure-input-grid">
              <div className="configure-token-limit-row">
                <label htmlFor="configure-session-limit">Token Limit per Session</label>
                <input
                  id="configure-session-limit"
                  type="number"
                  min="0"
                  value={sessionTokenLimit}
                  onChange={(event) => {
                    setSessionTokenLimit(event.target.value);
                    setResourceLimitsSaved(false);
                  }}
                  placeholder="1000000"
                />
              </div>

              <div className="configure-token-limit-row">
                <label htmlFor="configure-work-item-limit">Token Limit per Work Item</label>
                <input
                  id="configure-work-item-limit"
                  type="number"
                  min="0"
                  value={workItemTokenLimit}
                  onChange={(event) => {
                    setWorkItemTokenLimit(event.target.value);
                    setResourceLimitsSaved(false);
                  }}
                  placeholder="20000"
                />
              </div>

              <div className="configure-save-row">
                <button
                  type="button"
                  onClick={() => {
                    void saveResourceLimits();
                  }}
                  disabled={!sessionTokenLimit.trim() || !workItemTokenLimit.trim() || savingConfigure || loadingConfigure}
                >
                  Save Resource Limits
                </button>
                {resourceLimitsSaved ? <span className="configure-save-note">Saved</span> : null}
              </div>
            </div>
          </div>

          <div className="menu-view-card configure-section-card">
            <div className="configure-section-header">
              <h3>Process Setup</h3>
              <span className="configure-chip configure-chip-muted">Optional</span>
            </div>

            <div className="configure-input-grid">
              <div className="configure-process-row" role="group" aria-label="Human in the Loop control">
                <label htmlFor="configure-human-loop-toggle">Human in the Loop</label>
                <button
                  id="configure-human-loop-toggle"
                  type="button"
                  className={humanLoopEnabled ? 'configure-process-toggle-on' : 'configure-process-toggle-off'}
                  aria-pressed={humanLoopEnabled}
                  onClick={() => {
                    setHumanLoopEnabled((current) => !current);
                    setProcessSetupSaved(false);
                  }}
                >
                  {humanLoopEnabled ? 'On' : 'Off'}
                </button>
              </div>

              <div className="configure-save-row">
                <button
                  type="button"
                  onClick={() => {
                    void saveProcessSetup();
                  }}
                  disabled={savingConfigure || loadingConfigure}
                >
                  Save Process Setup
                </button>
                {processSetupSaved ? <span className="configure-save-note">Saved</span> : null}
              </div>
            </div>
          </div>

          <div className="menu-view-card configure-section-card">
            <div className="configure-section-header">
              <h3>Template Registry</h3>
              <span className="configure-chip configure-chip-muted">Reference</span>
            </div>

            <div className="configure-input-grid">
              <p className="configure-agent-helper">
                Available templates used by onboarding, specification, planning, and task decomposition flows.
              </p>

              <div className="configure-template-list" role="list" aria-label="Template registry">
                {templateRegistry.length === 0 ? (
                  <p className="configure-no-agents">
                    No templates found in clone repo path at .specify/templates.
                  </p>
                ) : (
                  templateRegistry.map((template) => (
                    <div key={template.name} className="configure-template-row" role="listitem">
                      <div className="configure-template-row-head">
                        <div className="configure-template-row-head-left">
                          <button
                            type="button"
                            className="configure-template-edit-button"
                            onClick={() => handleOpenTemplateEditor(template.name)}
                            aria-label={`Edit template ${template.name}`}
                          >
                            Edit
                          </button>
                          <span className="configure-template-name">{template.name}</span>
                        </div>
                        <span className="configure-chip">{template.badge}</span>
                      </div>
                      <p className="configure-template-description">{template.description}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="configure-right-stack">
          <div className="menu-view-card configure-section-card">
            <div className="configure-section-header">
              <h3>Agent Skill Registry</h3>
              <span className="configure-chip configure-chip-muted">Optional</span>
            </div>

            <div className="configure-input-grid">
              {Object.keys(agentPrompts).length === 0 ? (
                <p className="configure-no-agents">No agents found in the cloned repository to configure prompts for.</p>
              ) : (
                <div className="configure-prompt-list">
                  {Object.keys(agentPrompts).map((agentName) => (
                    <div key={agentName} className="configure-prompt-row">
                      <span className="configure-prompt-agent-name">{agentName}</span>
                      <button
                        type="button"
                        className="configure-prompt-edit-link"
                        onClick={() => handleOpenPromptEditor(agentName)}
                        aria-label={`Edit prompt for ${agentName}`}
                      >
                        Edit
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {editingTemplateName && (
          <div className="configure-prompt-modal-overlay" onClick={handleCancelTemplate}>
            <div className="configure-prompt-modal configure-template-modal" onClick={(event) => event.stopPropagation()}>
              <div className="configure-prompt-modal-header">
                <h3>{editingTemplateName} Template</h3>
                <button
                  type="button"
                  className="configure-prompt-modal-close"
                  onClick={handleCancelTemplate}
                  aria-label="Close template editor"
                >
                  ✕
                </button>
              </div>

              <textarea
                className="configure-prompt-modal-textarea"
                value={editingTemplateText}
                onChange={(event) => handleTemplateTextChange(event.target.value)}
                aria-label="Template text editor"
              />

              <div className="configure-prompt-modal-actions">
                <button
                  type="button"
                  className="configure-prompt-modal-button configure-prompt-modal-button-save"
                  onClick={handleSaveTemplate}
                  disabled={!templateHasChanges || !editingTemplateText.trim()}
                  aria-label="Save template"
                >
                  Save
                </button>
                <button
                  type="button"
                  className="configure-prompt-modal-button configure-prompt-modal-button-cancel"
                  onClick={handleCancelTemplate}
                  aria-label="Cancel and discard template changes"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {editingAgentName && (
          <div className="configure-prompt-modal-overlay" onClick={() => handleCancelPrompt()}>
            <div className="configure-prompt-modal" onClick={(e) => e.stopPropagation()}>
              <div className="configure-prompt-modal-header">
                <h3>{editingAgentName} - Prompt</h3>
                <button
                  type="button"
                  className="configure-prompt-modal-close"
                  onClick={() => handleCancelPrompt()}
                  aria-label="Close prompt editor"
                >
                  ✕
                </button>
              </div>

              <textarea
                className="configure-prompt-modal-textarea"
                value={editingPromptText}
                onChange={(e) => handlePromptTextChange(e.target.value)}
                aria-label="Prompt text editor"
              />

              <div className="configure-prompt-modal-actions">
                <button
                  type="button"
                  className="configure-prompt-modal-button configure-prompt-modal-button-save"
                  onClick={() => {
                    void handleSavePrompt();
                  }}
                  disabled={!promptHasChanges || !editingPromptText.trim() || savingConfigure || loadingConfigure}
                  aria-label="Save prompt"
                >
                  Save
                </button>
                <button
                  type="button"
                  className="configure-prompt-modal-button configure-prompt-modal-button-cancel"
                  onClick={handleCancelPrompt}
                  aria-label="Cancel and discard changes"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      {Toast}
    </section>
  );
}
