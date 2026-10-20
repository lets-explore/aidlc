import { ChangeEvent, ClipboardEvent, FormEvent, Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
  screenshotNames?: string[];
};

type VibeScreenshot = {
  id: string;
  name: string;
  mimeType: string;
  data: string;
  size: number;
};

type VibeHistoryResponse = {
  ok: boolean;
  commands?: VibeHistoryEntry[];
  error?: string;
};

type VibeAgent = {
  id: string;
  name: string;
};

type VibeAgentsResponse = {
  ok: boolean;
  agents?: VibeAgent[];
  error?: string;
};

type VibeCommandResponse = {
  ok: boolean;
  response?: string;
  command?: VibeHistoryEntry;
  error?: string;
};

const MAX_SCREENSHOTS = 4;
const MAX_SCREENSHOT_BYTES = 2 * 1024 * 1024;
const MAX_SCREENSHOT_TOTAL_BYTES = 6 * 1024 * 1024;
const MAX_SCREENSHOT_DIMENSION = 1600;

async function prepareScreenshot(file: File): Promise<Omit<VibeScreenshot, 'id'>> {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    throw new Error(`${file.name || 'This file'} is not a supported image. Use JPEG, PNG, or WebP.`);
  }

  const bitmap = await createImageBitmap(file);
  try {
    let scale = Math.min(1, MAX_SCREENSHOT_DIMENSION / Math.max(bitmap.width, bitmap.height));
    let blob: Blob | null = null;
    for (let attempt = 0; attempt < 6; attempt += 1) {
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Could not prepare the screenshot image.');
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', Math.max(0.5, 0.82 - attempt * 0.06)));
      if (blob && blob.size <= MAX_SCREENSHOT_BYTES) break;
      scale *= 0.8;
    }
    if (!blob || blob.size > MAX_SCREENSHOT_BYTES) {
      throw new Error(`${file.name || 'Screenshot'} could not be compressed below 2 MB.`);
    }

    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('Could not read screenshot data.'));
      reader.onerror = () => reject(new Error('Could not read screenshot data.'));
      reader.readAsDataURL(blob);
    });
    const baseName = (file.name || 'screenshot').replace(/\.[^.]+$/, '').replace(/[^A-Za-z0-9._-]+/g, '-').slice(0, 80) || 'screenshot';
    return {
      name: `${baseName}.jpg`,
      mimeType: 'image/jpeg',
      data: dataUrl.slice(dataUrl.indexOf(',') + 1),
      size: blob.size
    };
  } finally {
    bitmap.close();
  }
}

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
  const [agents, setAgents] = useState<VibeAgent[]>([]);
  const [selectedAgentId, setSelectedAgentId] = useState('');
  const [screenshots, setScreenshots] = useState<VibeScreenshot[]>([]);
  const [activeCommandPanel, setActiveCommandPanel] = useState<'history' | 'templates'>('history');
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [sending, setSending] = useState(false);
  const messageListRef = useRef<HTMLDivElement | null>(null);
  const commandInputRef = useRef<HTMLTextAreaElement | null>(null);
  const screenshotInputRef = useRef<HTMLInputElement | null>(null);
  const normalizedBaseUrl = useMemo(() => baseUrl.replace(/\/$/, ''), [baseUrl]);
  const { showErrorToast, Toast } = useToastService({ durationMs: 6000, className: 'security-toast' });

  const loadHistory = useCallback(async (): Promise<void> => {
    setLoadingHistory(true);
    try {
      const headers = { 'x-user-kid': currentUserKid || 'system-user' };
      const historyResponse = await fetch(`${normalizedBaseUrl}/api/vibe/history`, { headers });
      const historyPayload = await historyResponse.json() as VibeHistoryResponse;
      if (!historyResponse.ok || !historyPayload.ok) {
        throw new Error(historyPayload.error || `Request failed with status ${historyResponse.status}`);
      }
      setCommands(Array.isArray(historyPayload.commands) ? historyPayload.commands : []);
      try {
        const agentsResponse = await fetch(`${normalizedBaseUrl}/api/vibe/agents`, { headers });
        const agentsPayload = await agentsResponse.json() as VibeAgentsResponse;
        if (!agentsResponse.ok || !agentsPayload.ok) {
          throw new Error(agentsPayload.error || `Request failed with status ${agentsResponse.status}`);
        }
        const availableAgents = Array.isArray(agentsPayload.agents) ? agentsPayload.agents : [];
        setAgents(availableAgents);
        setSelectedAgentId((currentAgentId) => availableAgents.some((agent) => agent.id === currentAgentId) ? currentAgentId : '');
      } catch (error) {
        setAgents([]);
        setSelectedAgentId('');
        showErrorToast(error instanceof Error ? error.message : String(error));
      }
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

  const addScreenshotFiles = async (files: File[]): Promise<void> => {
    const availableSlots = MAX_SCREENSHOTS - screenshots.length;
    if (availableSlots <= 0) {
      showErrorToast(`Attach no more than ${MAX_SCREENSHOTS} screenshots per prompt.`);
      return;
    }

    const additions: VibeScreenshot[] = [];
    let totalBytes = screenshots.reduce((total, screenshot) => total + screenshot.size, 0);
    for (const file of files.slice(0, availableSlots)) {
      try {
        const screenshot = await prepareScreenshot(file);
        if (totalBytes + screenshot.size > MAX_SCREENSHOT_TOTAL_BYTES) {
          throw new Error('Screenshots must total 6 MB or less per prompt.');
        }
        additions.push({ ...screenshot, id: `screenshot-${Date.now()}-${Math.random().toString(36).slice(2, 8)}` });
        totalBytes += screenshot.size;
      } catch (error) {
        showErrorToast(error instanceof Error ? error.message : String(error));
      }
    }
    if (additions.length) setScreenshots((previous) => [...previous, ...additions].slice(0, MAX_SCREENSHOTS));
    if (files.length > availableSlots) showErrorToast(`Attach no more than ${MAX_SCREENSHOTS} screenshots per prompt.`);
  };

  const handleScreenshotInput = async (event: ChangeEvent<HTMLInputElement>): Promise<void> => {
    const input = event.currentTarget;
    await addScreenshotFiles(Array.from(input.files ?? []));
    input.value = '';
  };

  const handlePromptPaste = (event: ClipboardEvent<HTMLTextAreaElement>): void => {
    const images = Array.from(event.clipboardData.items)
      .filter((item) => item.type.startsWith('image/'))
      .map((item) => item.getAsFile())
      .filter((file): file is File => Boolean(file));
    if (!images.length) return;
    event.preventDefault();
    void addScreenshotFiles(images);
  };

  const captureScreenshot = async (): Promise<void> => {
    if (!navigator.mediaDevices?.getDisplayMedia) {
      showErrorToast('Screen capture is not available in this browser. Attach an image file instead.');
      return;
    }

    let stream: MediaStream | undefined;
    const video = document.createElement('video');
    try {
      stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
      video.srcObject = stream;
      video.muted = true;
      await video.play();
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
      if (!video.videoWidth || !video.videoHeight) throw new Error('The selected screen did not provide an image.');

      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Could not capture the selected screen.');
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.9));
      if (!blob) throw new Error('Could not encode the selected screen.');
      await addScreenshotFiles([new File([blob], `screen-${new Date().toISOString().replace(/[:.]/g, '-')}.jpg`, { type: 'image/jpeg' })]);
    } catch (error) {
      showErrorToast(error instanceof Error ? error.message : String(error));
    } finally {
      stream?.getTracks().forEach((track) => track.stop());
      video.srcObject = null;
    }
  };

  const sendCommand = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    const screenshotsToSend = screenshots;
    const command = draft.trim() || (screenshotsToSend.length ? 'Please inspect the attached screenshot(s) and help me understand or address what they show.' : '');
    if (!command || sending) return;

    setDraft('');
    setScreenshots([]);
    setSending(true);
    setMessages((previous) => [...previous, {
      id: `user-${Date.now()}`,
      role: 'user',
      content: command,
      screenshotNames: screenshotsToSend.map((screenshot) => screenshot.name)
    }]);
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/vibe/commands`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' },
        body: JSON.stringify({
          command,
          agentId: selectedAgentId || undefined,
          screenshots: screenshotsToSend.map(({ name, mimeType, data }) => ({ displayName: name, mimeType, data }))
        })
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
          <textarea ref={commandInputRef} value={draft} onChange={(event) => setDraft(event.target.value)} onPaste={handlePromptPaste} rows={3} maxLength={20000} placeholder="Catch the vibe: describe a change or attach a screenshot..." aria-label="Vibe command" disabled={sending} />
          {screenshots.length ? (
            <div className="vibe-screenshot-list" aria-label="Screenshots attached to this prompt">
              {screenshots.map((screenshot) => (
                <div className="vibe-screenshot-preview" key={screenshot.id}>
                  <img src={`data:${screenshot.mimeType};base64,${screenshot.data}`} alt={screenshot.name} />
                  <div><span>{screenshot.name}</span><span>{formatFileSize(screenshot.size)}</span></div>
                  <button type="button" onClick={() => setScreenshots((previous) => previous.filter((item) => item.id !== screenshot.id))} aria-label={`Remove ${screenshot.name}`}>Remove</button>
                </div>
              ))}
            </div>
          ) : null}
          <div className="vibe-composer-toolbar">
            <div className="vibe-composer-actions">
              <label className="vibe-agent-picker">
                <span>Agent</span>
                <select value={selectedAgentId} onChange={(event) => setSelectedAgentId(event.target.value)} disabled={sending || loadingHistory} aria-label="Choose an agent">
                  <option value="">Default</option>
                  {agents.map((agent) => <option key={agent.id} value={agent.id}>{agent.name}</option>)}
                </select>
              </label>
              <input ref={screenshotInputRef} className="vibe-screenshot-input" type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(event) => { void handleScreenshotInput(event); }} aria-label="Choose screenshots" />
              <button type="button" onClick={() => screenshotInputRef.current?.click()} disabled={sending || screenshots.length >= MAX_SCREENSHOTS}>Attach image</button>
              <button type="button" onClick={() => { void captureScreenshot(); }} disabled={sending || screenshots.length >= MAX_SCREENSHOTS}>Capture screen</button>
              <span className="vibe-screenshot-limit">{screenshots.length}/{MAX_SCREENSHOTS}</span>
            </div>
            <button type="submit" disabled={sending || (!draft.trim() && screenshots.length === 0)}>{sending ? 'Working...' : 'Send'}</button>
          </div>
        </form>
        <div className="vibe-message-list" ref={messageListRef} role="log" aria-live="polite">
          {messages.length === 0 ? <p className="empty-text">Describe a change or ask for help in this repository.</p> : null}
          {displayMessages.map((message) => (
            <Fragment key={message.id}>
              <article className={`vibe-message vibe-message-${message.role}`}>
                <span className="vibe-message-role">{message.role === 'user' ? 'You' : 'Copilot'}</span>
                {message.role === 'assistant' ? <MarkdownViewer content={message.content} /> : <p>{message.content}</p>}
                {message.role === 'user' && message.screenshotNames?.length ? (
                  <div className="vibe-message-screenshots" aria-label="Screenshots sent with this prompt">
                    {message.screenshotNames.map((name, index) => <span key={`${name}-${index}`}>Screenshot: {name}</span>)}
                  </div>
                ) : null}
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