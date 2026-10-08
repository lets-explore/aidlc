import { FormEvent, Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useToastService } from '../services/toast.service';
import MarkdownViewer from '../components/MarkdownViewer';

type VibeViewProps = {
  baseUrl: string;
  currentUserKid: string;
  isActive: boolean;
};

type VibeHistoryEntry = {
  id: string;
  command: string;
  createdAt: string;
  status: 'completed' | 'failed';
  files: VibeGeneratedFile[];
};

type VibeGeneratedFile = {
  id: string;
  path: string;
  name: string;
  size: number;
};

type VibeMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  commandId?: string;
  files?: VibeGeneratedFile[];
};

type VibeHistoryResponse = {
  ok: boolean;
  commands?: VibeHistoryEntry[];
  error?: string;
};

type VibeCommandResponse = {
  ok: boolean;
  response?: string;
  command?: VibeHistoryEntry;
  error?: string;
};

const VIBE_PROMPT_TEMPLATES = [
  {
    id: 'feature',
    title: 'Build a feature',
    description: 'Design and implement a focused capability.',
    prompt: 'Implement this feature: [describe the outcome]. First inspect the relevant code and project conventions, then make the smallest complete change and run focused tests.'
  },
  {
    id: 'bug',
    title: 'Fix a bug',
    description: 'Trace the cause, fix it, and guard against regressions.',
    prompt: 'Investigate and fix this bug: [describe the behavior]. Trace the root cause, make a targeted fix, add a regression test where appropriate, and run focused tests.'
  },
  {
    id: 'review',
    title: 'Review code',
    description: 'Find correctness, security, or regression risks without editing.',
    prompt: 'Review [file, feature, or change] for correctness, security, and regressions. Do not modify files. Report actionable findings first, ordered by severity, with relevant file references.'
  },
  {
    id: 'tests',
    title: 'Add tests',
    description: 'Cover a behavior with focused, maintainable tests.',
    prompt: 'Add focused tests for [behavior]. Follow the existing test patterns, cover important edge cases, and run the narrowest relevant test command.'
  },
  {
    id: 'refactor',
    title: 'Refactor',
    description: 'Improve structure while preserving behavior and APIs.',
    prompt: 'Refactor [area] to improve clarity or reduce duplication. Preserve behavior and public APIs, keep the change scoped, and run focused tests.'
  },
  {
    id: 'explain',
    title: 'Explain a code path',
    description: 'Trace how a feature works through this repository.',
    prompt: 'Explain how [feature or flow] works in this repository. Trace the key entry points and data flow, and cite the relevant files. Do not modify files.'
  },
  {
    id: 'docs',
    title: 'Update documentation',
    description: 'Bring project docs in line with the implementation.',
    prompt: 'Update documentation for [feature or change] based on the current implementation. Follow the existing documentation style and avoid unrelated edits.'
  }
];

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatCommandTime(value: string): string {
  const timestamp = new Date(value);
  return Number.isNaN(timestamp.getTime()) ? value : timestamp.toLocaleString();
}

export default function VibeView({ baseUrl, currentUserKid, isActive }: VibeViewProps) {
  const [commands, setCommands] = useState<VibeHistoryEntry[]>([]);
  const [messages, setMessages] = useState<VibeMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [activeCommandPanel, setActiveCommandPanel] = useState<'history' | 'templates'>('history');
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [sending, setSending] = useState(false);
  const messageListRef = useRef<HTMLDivElement | null>(null);
  const commandInputRef = useRef<HTMLTextAreaElement | null>(null);
  const normalizedBaseUrl = useMemo(() => baseUrl.replace(/\/$/, ''), [baseUrl]);
  const { showErrorToast, Toast } = useToastService({ durationMs: 6000, className: 'security-toast' });

  const loadHistory = useCallback(async (): Promise<void> => {
    setLoadingHistory(true);
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/vibe/history`, {
        headers: { 'x-user-kid': currentUserKid || 'system-user' }
      });
      const payload = await response.json() as VibeHistoryResponse;
      if (!response.ok || !payload.ok) throw new Error(payload.error || `Request failed with status ${response.status}`);
      setCommands(Array.isArray(payload.commands) ? payload.commands : []);
    } catch (error) {
      showErrorToast(error instanceof Error ? error.message : String(error));
    } finally {
      setLoadingHistory(false);
    }
  }, [currentUserKid, normalizedBaseUrl, showErrorToast]);

  useEffect(() => {
    if (isActive) void loadHistory();
  }, [isActive, loadHistory]);

  useEffect(() => {
    messageListRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [messages, sending]);

  const sendCommand = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    const command = draft.trim();
    if (!command || sending) return;

    setDraft('');
    setSending(true);
    setMessages((previous) => [...previous, { id: `user-${Date.now()}`, role: 'user', content: command }]);
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/vibe/commands`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' },
        body: JSON.stringify({ command })
      });
      const payload = await response.json() as VibeCommandResponse;
      if (payload.command) setCommands((previous) => [...previous.filter((item) => item.id !== payload.command?.id), payload.command!]);
      if (!response.ok || !payload.ok) {
        const message = payload.error || `Request failed with status ${response.status}`;
        setMessages((previous) => [...previous, {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: `Command failed: ${message}`,
          commandId: payload.command?.id,
          files: payload.command?.files ?? []
        }]);
        showErrorToast(message);
        return;
      }
      setMessages((previous) => [...previous, {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: payload.response || 'Command completed.',
        commandId: payload.command?.id,
        files: payload.command?.files ?? []
      }]);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setMessages((previous) => [...previous, { id: `error-${Date.now()}`, role: 'assistant', content: `Command failed: ${message}` }]);
      showErrorToast(message);
      void loadHistory();
    } finally {
      setSending(false);
    }
  };

  const downloadFile = async (commandId: string, file: VibeGeneratedFile): Promise<void> => {
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/vibe/commands/${encodeURIComponent(commandId)}/files/${encodeURIComponent(file.id)}`, {
        headers: { 'x-user-kid': currentUserKid || 'system-user' }
      });
      if (!response.ok) {
        const payload = await response.json() as { error?: string };
        throw new Error(payload.error || `Download failed with status ${response.status}`);
      }
      const downloadUrl = URL.createObjectURL(await response.blob());
      const anchor = document.createElement('a');
      anchor.href = downloadUrl;
      anchor.download = file.name;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    } catch (error) {
      showErrorToast(error instanceof Error ? error.message : String(error));
    }
  };

  const displayMessages: VibeMessage[] = [];
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const message = messages[index];
    if (message.role === 'assistant' && index > 0 && messages[index - 1].role === 'user') {
      displayMessages.push(messages[index - 1], message);
      index -= 1;
    } else {
      displayMessages.push(message);
    }
  }

  return (
    <main className="vibe-view menu-panel">
      {Toast}
      <section className="vibe-chat-section" aria-label="Vibe chat">
        <header className="vibe-section-header">
          <div><span className="workflow-section-kicker">Vibe assistant</span><h2></h2></div>
          <span className="workflow-console-stream-state">{sending ? 'working' : 'ready'}</span>
        </header>
        <form className="vibe-composer" onSubmit={(event) => { void sendCommand(event); }}>
          <textarea ref={commandInputRef} value={draft} onChange={(event) => setDraft(event.target.value)} rows={3} maxLength={20000} placeholder="Catch the vibe: dream up a feature, chase a bug, or reshape this repo..." aria-label="Vibe command" disabled={sending} />
          <button type="submit" disabled={sending || !draft.trim()}>{sending ? 'Working...' : 'Send'}</button>
        </form>
        <div className="vibe-message-list" ref={messageListRef} role="log" aria-live="polite">
          {messages.length === 0 ? <p className="empty-text">Describe a change or ask for help in this repository.</p> : null}
          {displayMessages.map((message) => (
            <Fragment key={message.id}>
              <article className={`vibe-message vibe-message-${message.role}`}>
                <span className="vibe-message-role">{message.role === 'user' ? 'You' : 'Copilot'}</span>
                {message.role === 'assistant' ? <MarkdownViewer content={message.content} /> : <p>{message.content}</p>}
                {message.role === 'assistant' && message.commandId && message.files?.length ? (
                  <div className="vibe-generated-files" aria-label="Generated files">
                    {message.files.map((file) => (
                      <button type="button" className="vibe-generated-file" key={file.id} onClick={() => { void downloadFile(message.commandId!, file); }}>
                        <span>{file.name}</span><span>Download · {formatFileSize(file.size)}</span>
                      </button>
                    ))}
                  </div>
                ) : null}
              </article>
              {sending && message.role === 'user' && message.id === messages[messages.length - 1]?.id ? (
                <p className="vibe-working-indicator vibe-working-indicator-right" role="status">Vibe in motion: bringing your idea to life in this repository...</p>
              ) : null}
            </Fragment>
          ))}
        </div>
      </section>

      <aside className="vibe-history-section" aria-label="Commands">
        <header className="vibe-section-header">
          <div><span className="workflow-section-kicker">Vibe tools</span><h2>Commands</h2></div>
        </header>
        <div className="vibe-command-panel-controls">
          <div className="vibe-command-panel-toggle" role="group" aria-label="Command panels">
            <button type="button" className={activeCommandPanel === 'history' ? 'active' : ''} aria-pressed={activeCommandPanel === 'history'} onClick={() => setActiveCommandPanel('history')}>History</button>
            <button type="button" className={activeCommandPanel === 'templates' ? 'active' : ''} aria-pressed={activeCommandPanel === 'templates'} onClick={() => setActiveCommandPanel('templates')}>Prompt templates</button>
          </div>
          {activeCommandPanel === 'history' ? (
            <button type="button" className="vibe-history-refresh" onClick={() => { void loadHistory(); }} disabled={loadingHistory || sending} aria-label="Refresh Vibe history" title="Refresh history">↻</button>
          ) : null}
        </div>
        {activeCommandPanel === 'history' ? (
          <ol className="vibe-history-list" aria-live="polite">
            {commands.map((entry) => (
              <li className="vibe-history-entry" key={entry.id}>
                <button type="button" className="vibe-history-command" onClick={() => { setDraft(entry.command); commandInputRef.current?.focus(); }} title="Load this command into the editor">
                  <span className="vibe-history-entry-meta"><time dateTime={entry.createdAt}>{formatCommandTime(entry.createdAt)}</time><span className={`vibe-history-status vibe-history-status-${entry.status}`}>{entry.status}</span></span>
                  <span className="vibe-history-entry-command">{entry.command}</span>
                </button>
              </li>
            ))}
            {!loadingHistory && commands.length === 0 ? <li className="empty-text">No Vibe commands yet.</li> : null}
            {loadingHistory ? <li className="empty-text">Loading history...</li> : null}
          </ol>
        ) : (
          <div className="vibe-prompt-template-list" aria-label="Prompt templates">
            {VIBE_PROMPT_TEMPLATES.map((template) => (
              <button type="button" className="vibe-prompt-template" key={template.id} onClick={() => { setDraft(template.prompt); commandInputRef.current?.focus(); }}>
                <span className="vibe-prompt-template-heading">{template.title}</span>
                <span className="vibe-prompt-template-description">{template.description}</span>
                <span className="vibe-prompt-template-action">Use template</span>
              </button>
            ))}
          </div>
        )}
      </aside>
    </main>
  );
}