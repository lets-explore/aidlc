import { useEffect, useMemo, useRef, useState } from 'react';
import { useToastService } from '../services/toast.service';

type RunStatus = 'idle' | 'created' | 'running' | 'paused' | 'completed' | 'failed' | 'aborted';
type WorkflowLogEntry = { event: string | null; stepId: string | null; type: string | null; status: string | null; timestamp: string | null };
type WorkflowArtifact = { name: string; path: string };
type WorkflowDeliverables = { branchName: string | null; pullRequestUrl: string | null; artifacts: WorkflowArtifact[] };

type BuildMenuViewProps = {
  baseUrl: string;
  currentUserKid: string;
  storyNumber: string;
  storyInputError: string;
  activeStoryNumber: string;
  selectedFeature: { feature: string; fileName: string; path: string; createdAt: string; updatedAt: string } | null;
  specLoading: boolean;
  setStoryNumber: (value: string) => void;
  onStartStoryForDevelopment: () => void;
};

const STAGES = [
  { id: 'specify', type: 'command', title: 'Specify', command: 'speckit.specify', detail: 'Turn the feature intent into a tested specification.' },
  { id: 'review-spec', type: 'gate', title: 'Review specification', message: 'Review the generated spec before planning.', detail: 'Human checkpoint', options: ['approve', 'reject'], onReject: 'abort' },
  { id: 'plan', type: 'command', title: 'Plan', command: 'speckit.plan', detail: 'Create the technical implementation plan.' },
  { id: 'review-plan', type: 'gate', title: 'Review plan', message: 'Review the plan before generating tasks.', detail: 'Human checkpoint', options: ['approve', 'reject'], onReject: 'abort' },
  { id: 'tasks', type: 'command', title: 'Tasks', command: 'speckit.tasks', detail: 'Break the plan into executable work items.' },
  { id: 'implement', type: 'command', title: 'Implement', command: 'speckit.implement', detail: 'Apply the approved tasks to the codebase.' }
] as const;

function parseStatus(message: string): RunStatus | null {
  try {
    const value = String((JSON.parse(message) as { status?: unknown }).status ?? '').toLowerCase();
    return ['created', 'running', 'paused', 'completed', 'failed', 'aborted'].includes(value) ? value as RunStatus : null;
  } catch { return null; }
}

function parseRunId(message: string): string {
  try { return String((JSON.parse(message) as { runId?: unknown }).runId ?? '').trim(); } catch { return ''; }
}

function parseStep(message: string): number {
  try {
    const id = String((JSON.parse(message) as { currentStepId?: unknown }).currentStepId ?? '').toLowerCase();
    return STAGES.findIndex((stage) => stage.id === id);
  } catch { return -1; }
}

function completedStages(logs: WorkflowLogEntry[]): Set<string> {
  return new Set(logs.filter((entry) => entry.event === 'step_completed' && entry.status === 'completed').map((entry) => entry.stepId || '').filter((id) => STAGES.some((stage) => stage.id === id)));
}

function formatTimestamp(value: string | null): string {
  if (!value) return '--:--:--';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
}

export default function BuildMenuView({ baseUrl, currentUserKid, storyNumber, storyInputError, activeStoryNumber, selectedFeature, specLoading, setStoryNumber, onStartStoryForDevelopment }: BuildMenuViewProps) {
  const [specInput, setSpecInput] = useState('');
  const [runStatus, setRunStatus] = useState<RunStatus>('idle');
  const [runId, setRunId] = useState('');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [logs, setLogs] = useState<WorkflowLogEntry[]>([]);
  const [deliverables, setDeliverables] = useState<WorkflowDeliverables>({ branchName: null, pullRequestUrl: null, artifacts: [] });
  const [artifact, setArtifact] = useState<{ name: string; markdown: string } | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const normalizedBaseUrl = useMemo(() => baseUrl.replace(/\/$/, ''), [baseUrl]);
  const { showErrorToast, Toast } = useToastService({ durationMs: 6000, className: 'security-toast' });
  const completed = completedStages(logs);

  useEffect(() => {
    if (activeStoryNumber) {
      setSpecInput((previous) => previous.trim() || activeStoryNumber);
      setRunStatus('idle');
      setRunId('');
      setLogs([]);
      setCurrentStepIndex(0);
    }
  }, [activeStoryNumber]);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [logs]);

  async function readStatus(id: string): Promise<void> {
    const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/status`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' }, body: JSON.stringify({ runId: id, workflow_id: 'speckit' }) });
    const result = await response.json() as { ok: boolean; status?: unknown; currentStepId?: unknown; logs?: WorkflowLogEntry[]; deliverables?: WorkflowDeliverables; error?: string };
    if (!response.ok || !result.ok) throw new Error(result.error || `Request failed with status ${response.status}`);
    const status = String(result.status ?? '').toLowerCase() as RunStatus;
    setRunStatus(status);
    setLogs(Array.isArray(result.logs) ? result.logs : []);
    if (result.deliverables) setDeliverables(result.deliverables);
    const index = STAGES.findIndex((stage) => stage.id === String(result.currentStepId ?? '').toLowerCase());
    if (index >= 0) setCurrentStepIndex(index);
  }

  useEffect(() => {
    if (!runId || (runStatus !== 'running' && runStatus !== 'paused')) return;
    let disposed = false;
    const poll = async () => { try { if (!disposed) await readStatus(runId); } catch { /* retain the last displayed state */ } };
    void poll();
    const interval = window.setInterval(() => { void poll(); }, 5000);
    return () => { disposed = true; window.clearInterval(interval); };
  }, [runId, runStatus, normalizedBaseUrl, currentUserKid]);

  useEffect(() => {
    if (!activeStoryNumber || runStatus !== 'idle') return;
    const start = async () => {
      try {
        const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/start`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' }, body: JSON.stringify({ workItemNumber: activeStoryNumber, prompt: specInput, workflow_id: 'speckit' }) });
        const result = await response.json() as { ok: boolean; message?: string; error?: string; details?: string };
        if (!response.ok || !result.ok) throw new Error(result.error || result.details || `Request failed with status ${response.status}`);
        const id = parseRunId(result.message || '');
        if (id) setRunId(id);
        setRunStatus(parseStatus(result.message || '') || 'running');
        const step = parseStep(result.message || '');
        if (step >= 0) setCurrentStepIndex(step);
      } catch (error) { showErrorToast(error instanceof Error ? error.message : String(error)); setRunStatus('failed'); }
    };
    void start();
  }, [activeStoryNumber]);

  async function resume(verdict: 'approve' | 'reject'): Promise<void> {
    if (!runId || runStatus !== 'paused') return;
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/resume`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' }, body: JSON.stringify({ runId, option: verdict, workflow_id: 'speckit' }) });
      const result = await response.json() as { ok: boolean; message?: string; error?: string; details?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || result.details || `Request failed with status ${response.status}`);
      setRunStatus(parseStatus(result.message || '') || 'running');
      const step = parseStep(result.message || '');
      if (step >= 0) setCurrentStepIndex(step);
    } catch (error) { showErrorToast(error instanceof Error ? error.message : String(error)); }
  }

  async function restartWorkflow(): Promise<void> {
    if (!runId || (runStatus !== 'idle' && runStatus !== 'paused')) return;
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/restart`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' }, body: JSON.stringify({ runId, workflow_id: 'speckit' }) });
      const result = await response.json() as { ok: boolean; message?: string; error?: string; details?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || result.details || `Request failed with status ${response.status}`);
      setRunStatus(parseStatus(result.message || '') || 'running');
      const step = parseStep(result.message || '');
      if (step >= 0) setCurrentStepIndex(step);
    } catch (error) { showErrorToast(error instanceof Error ? error.message : String(error)); }
  }

  async function openArtifact(item: WorkflowArtifact): Promise<void> {
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/artifact?path=${encodeURIComponent(item.path)}&workflow_id=speckit`, { headers: { 'x-user-kid': currentUserKid || 'system-user' } });
      const result = await response.json() as { ok: boolean; name?: string; markdown?: string; error?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || 'Failed to load artifact.');
      setArtifact({ name: result.name || item.name, markdown: result.markdown || '' });
    } catch (error) { showErrorToast(error instanceof Error ? error.message : String(error)); }
  }

  return <main className="workflow-console bug-workflow-console">{Toast}<header className="workflow-console-header"><div className="workflow-run-meta"><span className={`workflow-status-pill workflow-status-${runStatus}`}>{runStatus}</span><span className="workflow-run-id">{activeStoryNumber ? `build · ${activeStoryNumber}` : 'no active build'}</span>{runId && runStatus !== 'idle' ? <span className="workflow-run-id">run · {runId}</span> : null}</div></header>{storyInputError ? <p className="error-text workflow-error">{storyInputError}</p> : null}<div className="workflow-workspace bug-workspace"><section className="workflow-left-panel"><section className="workflow-input-strip bug-workflow-inputs"><div><input value={storyNumber} onChange={(event) => setStoryNumber(event.target.value)} placeholder="FEATURE-204" /></div><div><textarea value={specInput} onChange={(event) => setSpecInput(event.target.value)} placeholder="Describe what you want to build." rows={2} /></div><div className="bug-workflow-actions"><button type="button" onClick={onStartStoryForDevelopment} disabled={!storyNumber.trim()}>Start</button></div></section>{selectedFeature || specLoading ? <p className="workflow-context-note workflow-context-note-inline">{selectedFeature ? `Selected spec · ${selectedFeature.feature}` : 'Loading project context...'}</p> : null}<div className="workflow-left-lower"><section className="workflow-steps-panel"><div className="workflow-panel-heading"><div><span className="workflow-section-kicker">Execution flow</span><h2>Build stages</h2></div><span className="workflow-progress-count">{completed.size} / {STAGES.length} steps</span></div><div className="workflow-step-list">{STAGES.map((stage, index) => { const isComplete = completed.has(stage.id); const active = index === currentStepIndex && (runStatus === 'running' || runStatus === 'paused'); return <div className={`workflow-step-row ${isComplete ? 'is-complete' : ''} ${active ? 'is-active' : ''}`} key={stage.id}><div className="workflow-step-marker">{isComplete ? '✓' : String(index + 1).padStart(2, '0')}</div><div className="workflow-step-copy"><div className="workflow-step-topline"><span className="workflow-step-kind">BUILD STAGE</span></div><h3>{stage.title}</h3><p>{stage.detail}</p></div><div className="workflow-step-state">{active ? runStatus : isComplete ? 'done' : 'queued'}</div>{active && runStatus === 'paused' ? <div className="workflow-paused-actions"><button type="button" className="workflow-step-action" onClick={() => { void resume('approve'); }}>Approve</button><button type="button" className="workflow-step-action workflow-reject-action" onClick={() => { void resume('reject'); }}>Reject</button></div> : null}</div>; })}</div></section><aside className="workflow-inspector"><section className="workflow-inspector-card"><div className="workflow-panel-heading"><div><span className="workflow-section-kicker">Deliverables</span><h2>Run Artifacts</h2></div><span className="workflow-event-count">{deliverables.artifacts.length}</span></div><div className="workflow-event-list">{deliverables.branchName || deliverables.pullRequestUrl || deliverables.artifacts.length ? <><div className="workflow-event"><span className="workflow-event-dot" /><div><div className="workflow-event-meta"><strong>Git delivery</strong></div><p>Branch: {deliverables.branchName || 'Not available'}</p>{deliverables.pullRequestUrl ? <a href={deliverables.pullRequestUrl} target="_blank" rel="noreferrer">Open pull request</a> : <p>Pull request: Not available</p>}</div></div><div className="workflow-event"><span className="workflow-event-dot" /><div><div className="workflow-event-meta"><strong>Raw artifacts</strong></div>{deliverables.artifacts.length ? deliverables.artifacts.map((item) => <button type="button" className="workflow-step-action" key={item.path} onClick={() => { void openArtifact(item); }}>{item.name}</button>) : <p>No Markdown artifacts generated yet.</p>}</div></div></> : <p className="workflow-empty">Start a build to see artifacts.</p>}</div></section></aside></div></section><section className="workflow-right-panel"><section className="workflow-restart-panel"><div className="workflow-restart-form"><input value={runId} onChange={(event) => setRunId(event.target.value)} placeholder="Run ID" aria-label="Workflow run ID" /><button type="button" onClick={() => { void restartWorkflow(); }} disabled={!runId || (runStatus !== 'idle' && runStatus !== 'paused')}>Resume workflow</button></div></section><section className="workflow-live-console"><div className="workflow-console-toolbar"><div><span className="workflow-section-kicker">Live output</span><h2>Build console</h2></div><div className="workflow-console-stream-state"><span className={`workflow-console-pulse ${runStatus === 'running' ? 'is-streaming' : ''}`} />{runStatus === 'running' ? 'streaming' : runStatus === 'paused' ? 'held' : 'standby'}<span className="workflow-console-separator" />{logs.length} events</div></div><div className="workflow-console-screen" role="log" aria-live="polite">{logs.length ? [...logs].sort((left, right) => (Date.parse(right.timestamp || '') || 0) - (Date.parse(left.timestamp || '') || 0)).map((entry, index) => <div className="workflow-log-line" key={`${entry.timestamp}-${index}`}><span className="workflow-log-time">{formatTimestamp(entry.timestamp)}</span><span className="workflow-log-prefix">{entry.type || 'event'}</span><span className="workflow-log-message">event={entry.event || 'unknown'} step_id={entry.stepId || 'none'} type={entry.type || 'unknown'}</span></div>) : <div className="workflow-console-placeholder">Build workflow output will appear here.</div>}<div ref={endRef} /></div></section></section></div>{artifact ? <div className="adapt-response-modal-overlay" role="presentation" onClick={() => setArtifact(null)}><div className="adapt-response-modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}><div className="adapt-response-modal-header"><h3>{artifact.name}</h3><button type="button" className="prompt-modal-close" onClick={() => setArtifact(null)} aria-label="Close artifact">x</button></div><div className="adapt-response-modal-content"><pre>{artifact.markdown}</pre></div></div></div> : null}</main>;
}
