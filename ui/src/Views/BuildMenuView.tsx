import { useEffect, useMemo, useRef, useState } from 'react';
import { useToastService } from '../services/toast.service';

type RunStatus = 'idle' | 'created' | 'running' | 'paused' | 'completed' | 'failed' | 'aborted';
type ConsoleEntry = { id: string; step: string; message: string; timestamp: string; level: 'info' | 'error' };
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
  workflowRunToLoad: string | null;
};

const FEATURE_WORKFLOW = [
  { id: 'git-feature-before-feature-specify', command: 'speckit.git.feature', title: 'Create Feature Branch', detail: 'Create the Git feature branch for the feature workflow.' },
  { id: 'git-commit-before-feature-specify', command: 'speckit.git.commit', title: 'Commit Before Specify', detail: 'Commit the repository state before specification.' },
  { id: 'azure-devops-sync-before-feature-specify', command: 'speckit.azure-devops.sync', title: 'Sync Azure DevOps', detail: 'Move the work item into the appropriate Azure DevOps state.' },
  { id: 'specify', command: 'speckit.specify', title: 'Business Design', detail: 'Turn the feature intent into a tested specification.' },
  { id: 'git-commit-after-feature-specify', command: 'speckit.git.commit', title: 'Commit Specification', detail: 'Commit the specification artifacts.' },
  { id: 'git-pr-generate-after-review-assess', command: 'speckit.pr.generate', title: 'Generate PR', detail: 'Generate pull request content from the specification artifacts.' },
  { id: 'review-spec', command: 'workflow.gate', title: 'Review Specification', detail: 'Review the generated spec before planning.' },
  { id: 'plan', command: 'speckit.plan', title: 'Technical Design', detail: 'Create the technical implementation plan.' },
  { id: 'git-commit-after-plan', command: 'speckit.git.commit', title: 'Commit Plan', detail: 'Commit the plan artifacts.' },
  { id: 'review-plan', command: 'workflow.gate', title: 'Review Plan', detail: 'Review the plan before generating tasks.' },
  { id: 'tasks', command: 'speckit.tasks', title: 'Tasks', detail: 'Break the plan into executable work items.' },
  { id: 'azure-devops-sync-after-tasks', command: 'speckit.azure-devops.sync', title: 'Sync Azure DevOps Tasks', detail: 'Create Azure DevOps tasks for each planned item.' },
  { id: 'implement', command: 'speckit.implement', title: 'Implement', detail: 'Apply the approved tasks to the codebase.' },
  { id: 'git-commit-after-implement', command: 'speckit.git.commit', title: 'Commit Implementation', detail: 'Commit the implementation artifacts.' },
  { id: 'azure-devops-task-closure', command: 'speckit.azure-devops.sync', title: 'Close Azure DevOps Tasks', detail: 'Close Azure DevOps tasks for each completed item.' }
] as const;

const REVIEW_GATE_STEP_IDS = new Set(['review-spec', 'review-plan']);

function getBuildWorkflowIcon(step: (typeof FEATURE_WORKFLOW)[number]) {
  const stepId = step.id.toLowerCase();
  const brainStepIds = new Set(['specify', 'plan', 'tasks', 'implement']);
  const reviewStepIds = new Set(['review-spec', 'review-plan']);
  const toolStepPrefixes = ['git-', 'azure-devops', 'pr-generate'];

  if (brainStepIds.has(stepId)) {
    return { glyph: '🧠', className: 'workflow-step-icon workflow-step-icon-brain', label: 'brain' };
  }

  if (reviewStepIds.has(stepId)) {
    return { glyph: '◍', className: 'workflow-step-icon workflow-step-icon-review', label: 'review' };
  }

  if (toolStepPrefixes.some((prefix) => stepId.startsWith(prefix))) {
    return { glyph: '🛠️', className: 'workflow-step-icon workflow-step-icon-tool', label: 'tool' };
  }

  return { glyph: '•', className: 'workflow-step-icon', label: 'step' };
}

const timeNow = () => new Date().toTimeString().slice(0, 8);

function formatLogTimestamp(timestamp: string | null): string {
  if (!timestamp) return '--:--:--';
  const date = new Date(timestamp);
  return Number.isNaN(date.getTime()) ? timestamp : date.toLocaleString();
}

function sortWorkflowLogEntries(entries: WorkflowLogEntry[]): WorkflowLogEntry[] {
  return [...entries].sort((left, right) => {
    const leftTimestamp = Date.parse(left.timestamp || '') || 0;
    const rightTimestamp = Date.parse(right.timestamp || '') || 0;
    return rightTimestamp - leftTimestamp;
  });
}

function getCompletedStageIds(entries: WorkflowLogEntry[]): Set<string> {
  return new Set(entries
    .filter((entry) => String(entry.event ?? '').trim().toLowerCase() === 'step_completed' && String(entry.status ?? '').trim().toLowerCase() === 'completed')
    .map((entry) => String(entry.stepId ?? '').trim().toLowerCase())
    .filter(Boolean));
}

function getWorkflowStatus(message: string): RunStatus | null {
  try {
    const result = JSON.parse(message) as { status?: unknown };
    const status = String(result.status ?? '').trim().toLowerCase();
    return ['created', 'running', 'paused', 'completed', 'failed', 'aborted'].includes(status)
      ? status as RunStatus
      : null;
  } catch {
    return null;
  }
}

function getWorkflowRunId(message: string): string | null {
  try {
    const result = JSON.parse(message) as { runId?: unknown };
    const value = String(result.runId ?? '').trim();
    return value || null;
  } catch {
    return null;
  }
}

function getWorkflowStepIndex(message: string): number | null {
  try {
    const result = JSON.parse(message) as { currentStepId?: unknown };
    const stepId = String(result.currentStepId ?? '').trim().toLowerCase();
    const index = FEATURE_WORKFLOW.findIndex((step) => step.id === stepId);
    return index >= 0 ? index : null;
  } catch {
    return null;
  }
}

function formatDuration(milliseconds: number): string {
  const elapsedSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const hours = Math.floor(elapsedSeconds / 3600);
  const minutes = Math.floor((elapsedSeconds % 3600) / 60);
  const seconds = elapsedSeconds % 60;
  return [hours, minutes, seconds].map((value) => String(value).padStart(2, '0')).join(':');
}

function formatLogElapsedTime(entries: WorkflowLogEntry[]): string {
  const timestamps = entries
    .map((entry) => Date.parse(entry.timestamp || ''))
    .filter((timestamp) => Number.isFinite(timestamp));
  if (timestamps.length < 2) return '00:00:00';
  return formatDuration(Math.max(...timestamps) - Math.min(...timestamps));
}

function getRunStartTime(entries: WorkflowLogEntry[]): number | null {
  const timestamps = entries
    .map((entry) => Date.parse(entry.timestamp || ''))
    .filter((timestamp) => Number.isFinite(timestamp));
  return timestamps.length > 0 ? Math.min(...timestamps) : null;
}

export default function BuildMenuView({ baseUrl, currentUserKid, storyNumber, storyInputError, activeStoryNumber, selectedFeature, specLoading, setStoryNumber, onStartStoryForDevelopment, workflowRunToLoad }: BuildMenuViewProps) {
  const [specInput, setSpecInput] = useState('');
  const [runStatus, setRunStatus] = useState<RunStatus>('idle');
  const [runId, setRunId] = useState('');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [clockNow, setClockNow] = useState(() => Date.now());
  const [entries, setEntries] = useState<ConsoleEntry[]>([]);
  const [runLogEntries, setRunLogEntries] = useState<WorkflowLogEntry[]>([]);
  const [deliverables, setDeliverables] = useState<WorkflowDeliverables>({ branchName: null, pullRequestUrl: null, artifacts: [] });
  const [selectedArtifact, setSelectedArtifact] = useState<{ name: string; markdown: string } | null>(null);
  const [isArtifactExpanded, setIsArtifactExpanded] = useState(false);
  const consoleEndRef = useRef<HTMLDivElement | null>(null);
  const normalizedBaseUrl = useMemo(() => baseUrl.replace(/\/$/, ''), [baseUrl]);
  const { showErrorToast, Toast } = useToastService({ durationMs: 6000, className: 'security-toast' });

  const completedStageIds = getCompletedStageIds(runLogEntries);
  const completionPercentage = Math.round((completedStageIds.size / FEATURE_WORKFLOW.length) * 100);
  const runStartTime = getRunStartTime(runLogEntries);
  const elapsedTime = ['created', 'running'].includes(runStatus) && runStartTime !== null
    ? formatDuration(Math.max(0, clockNow - runStartTime))
    : formatLogElapsedTime(runLogEntries);

  useEffect(() => {
    if (activeStoryNumber && !workflowRunToLoad) {
      setSpecInput((previous) => previous.trim() || activeStoryNumber);
      setRunStatus('idle');
      setRunId('');
      setRunLogEntries([]);
      setDeliverables({ branchName: null, pullRequestUrl: null, artifacts: [] });
      setSelectedArtifact(null);
      setIsArtifactExpanded(false);
      setCurrentStepIndex(0);
      setEntries([{ id: `created-${Date.now()}`, step: 'Control', message: `Feature workflow started for ${activeStoryNumber}.`, timestamp: timeNow(), level: 'info' }]);
    }
  }, [activeStoryNumber, workflowRunToLoad]);

  useEffect(() => {
    if (!['created', 'running'].includes(runStatus) || runLogEntries.length === 0) return;
    const intervalId = window.setInterval(() => setClockNow(Date.now()), 1000);
    return () => window.clearInterval(intervalId);
  }, [runLogEntries.length, runStatus]);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [entries]);

  function addEntry(step: string, message: string, level: 'info' | 'error' = 'info'): void {
    setEntries((previous) => [...previous, { id: `${step}-${Date.now()}`, step, message, timestamp: timeNow(), level }]);
  }

  async function readStatus(id: string): Promise<void> {
    const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/status`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' },
      body: JSON.stringify({ runId: id, workflow_id: 'feature' })
    });
    const result = await response.json() as { ok: boolean; status?: unknown; currentStepId?: unknown; logs?: WorkflowLogEntry[]; deliverables?: WorkflowDeliverables; error?: string };
    if (!response.ok || !result.ok) throw new Error(result.error || `Request failed with status ${response.status}`);
    const status = String(result.status ?? '').toLowerCase() as RunStatus;
    setRunStatus(status);
    setRunLogEntries(Array.isArray(result.logs) ? result.logs : []);
    if (result.deliverables) setDeliverables(result.deliverables);
    const index = FEATURE_WORKFLOW.findIndex((step) => step.id === String(result.currentStepId ?? '').toLowerCase());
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
    if (!activeStoryNumber || runStatus !== 'idle' || workflowRunToLoad) return;
    const start = async () => {
      try {
        const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/start`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' },
          body: JSON.stringify({ workItemNumber: activeStoryNumber, prompt: specInput, workflow_id: 'feature' })
        });
        const result = await response.json() as { ok: boolean; message?: string; error?: string; details?: string };
        if (!response.ok || !result.ok) throw new Error(result.error || result.details || `Request failed with status ${response.status}`);
        addEntry('Control', result.message || 'speckit.specify started.');
        const id = getWorkflowRunId(result.message || '');
        if (id) setRunId(id);
        setRunStatus(getWorkflowStatus(result.message || '') || 'running');
        const step = getWorkflowStepIndex(result.message || '');
        if (step !== null) setCurrentStepIndex(step);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        addEntry('Control', message, 'error');
        showErrorToast(message);
        setRunStatus('failed');
      }
    };
    void start();
  }, [activeStoryNumber, workflowRunToLoad]);

  async function loadWorkflow(requestedRunId = runId): Promise<void> {
    const normalizedRunId = requestedRunId.trim();
    if (!normalizedRunId) return;
    addEntry('Control', `Loading workflow run ${normalizedRunId}.`);
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' },
        body: JSON.stringify({ runId: normalizedRunId, workflow_id: 'feature' })
      });
      const result = await response.json() as { ok: boolean; runId?: unknown; status?: unknown; currentStepId?: unknown; logs?: WorkflowLogEntry[]; deliverables?: WorkflowDeliverables; error?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || `Request failed with status ${response.status}`);
      const returnedStatus = String(result.status ?? '').trim().toLowerCase() as RunStatus;
      const returnedRunId = String(result.runId ?? normalizedRunId).trim();
      const returnedLogs = Array.isArray(result.logs) ? result.logs : [];
      const returnedStepIndex = FEATURE_WORKFLOW.findIndex((step) => step.id === String(result.currentStepId ?? '').trim().toLowerCase());
      setRunStatus(returnedStatus);
      setRunId(returnedRunId);
      setRunLogEntries(returnedLogs);
      if (returnedStepIndex >= 0) setCurrentStepIndex(returnedStepIndex);
      if (result.deliverables) setDeliverables(result.deliverables);
      addEntry('Control', `Loaded workflow run ${returnedRunId} (${returnedStatus}).`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setRunStatus('failed');
      addEntry('Control', message, 'error');
      showErrorToast(message);
    }
  }

  useEffect(() => {
    if (!workflowRunToLoad) return;
    setRunId(workflowRunToLoad);
    void loadWorkflow(workflowRunToLoad);
  }, [workflowRunToLoad]);

  async function resumeWorkflow(verdict: 'approve' | 'reject'): Promise<void> {
    const normalizedRunId = runId.trim();
    if (!normalizedRunId || runStatus !== 'paused') return;

    setRunStatus('running');
    addEntry('Control', `${verdict === 'approve' ? 'Approving' : 'Rejecting'} the paused workflow stage.`);
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/resume`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' },
        body: JSON.stringify({ runId: normalizedRunId, option: verdict, workflow_id: 'feature' })
      });
      const result = await response.json() as { ok: boolean; message?: string; error?: string; details?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || result.details || `Request failed with status ${response.status}`);
      const returnedStatus = getWorkflowStatus(result.message || '');
      const returnedStepIndex = getWorkflowStepIndex(result.message || '');
      if (returnedStatus) setRunStatus(returnedStatus);
      if (returnedStepIndex !== null) setCurrentStepIndex(returnedStepIndex);
      addEntry('Control', result.message || 'Workflow resumed.');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setRunStatus('paused');
      addEntry('Control', message, 'error');
      showErrorToast(message);
    }
  }

  async function openArtifact(item: WorkflowArtifact): Promise<void> {
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/artifact?path=${encodeURIComponent(item.path)}&workflow_id=feature`, {
        headers: { 'x-user-kid': currentUserKid || 'system-user' }
      });
      const result = await response.json() as { ok: boolean; name?: string; markdown?: string; error?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || 'Failed to load artifact.');
      setSelectedArtifact({ name: result.name || item.name, markdown: result.markdown || '' });
      setIsArtifactExpanded(false);
    } catch (error) {
      showErrorToast(error instanceof Error ? error.message : String(error));
    }
  }

  return (
    <main className="workflow-console bug-workflow-console">
      {Toast}
      <header className="workflow-console-header">
        <div className="workflow-run-meta"><span className={`workflow-status-pill workflow-status-${runStatus}`}>{runStatus}</span><span className="workflow-run-id">{activeStoryNumber ? `build · ${activeStoryNumber}` : 'no active build'}</span>{runId.trim() && runStatus !== 'idle' ? <span className="workflow-run-id">run · {runId.trim()}</span> : null}<span className="workflow-run-metric">Progress {completionPercentage}%</span><span className="workflow-run-metric">Elapsed {elapsedTime}</span></div>
      </header>
      {storyInputError ? <p className="error-text workflow-error">{storyInputError}</p> : null}
      <div className="workflow-workspace bug-workspace">
        <section className="workflow-left-panel">
          <section className="workflow-input-strip bug-workflow-inputs" aria-label="Build workflow inputs">
            <div><input value={storyNumber} onChange={(event) => setStoryNumber(event.target.value)} placeholder="FEATURE-204" aria-label="Feature number" /></div>
            <div className="bug-prompt-field"><textarea value={specInput} onChange={(event) => setSpecInput(event.target.value)} placeholder="Describe what you want to build." rows={2} /></div>
            <div className="bug-workflow-actions"><button type="button" onClick={onStartStoryForDevelopment} disabled={!storyNumber.trim()}>Start</button></div>
          </section>
          {selectedFeature || specLoading ? <p className="workflow-context-note workflow-context-note-inline">{selectedFeature ? `Selected spec · ${selectedFeature.feature}` : 'Loading project context...'}</p> : null}
          <div className="workflow-left-lower">
            <section className="workflow-steps-panel"><div className="workflow-panel-heading"><div><span className="workflow-section-kicker">Execution flow</span><h2>Build stages</h2></div><span className="workflow-progress-count">{completedStageIds.size} / {FEATURE_WORKFLOW.length} steps</span></div><div className="workflow-step-list">{FEATURE_WORKFLOW.map((step, index) => { const state = completedStageIds.has(step.id) ? 'completed' : 'pending'; const active = index === currentStepIndex && (runStatus === 'created' || runStatus === 'running' || runStatus === 'paused'); const showGateActions = active && runStatus === 'paused' && REVIEW_GATE_STEP_IDS.has(step.id); const stepIcon = getBuildWorkflowIcon(step); return <div className={`workflow-step-row ${state === 'completed' ? 'is-complete' : ''} ${active ? 'is-active' : ''}`} key={step.id}><div className="workflow-step-marker">{state === 'completed' ? '✓' : <span className={stepIcon.className} title={stepIcon.label} aria-label={stepIcon.label}>{stepIcon.glyph}</span>}</div><div className="workflow-step-copy"><h3>{step.title}</h3><p>{step.detail}</p></div><div className="workflow-step-state">{active ? runStatus : state === 'completed' ? 'done' : 'queued'}</div>{showGateActions ? <div className="workflow-paused-actions"><button type="button" className="workflow-step-action" onClick={() => { void resumeWorkflow('approve'); }}>Approve</button><button type="button" className="workflow-step-action workflow-reject-action" onClick={() => { void resumeWorkflow('reject'); }}>Reject</button></div> : null}</div>; })}</div></section>
            <aside className="workflow-inspector"><section className="workflow-inspector-card"><div className="workflow-panel-heading"><div><span className="workflow-section-kicker">Deliverables</span><h2>Run Artifacts</h2></div><span className="workflow-event-count">{deliverables.artifacts.length}</span></div><div className="workflow-event-list">{deliverables.branchName || deliverables.pullRequestUrl || deliverables.artifacts.length ? <><div className="workflow-event"><span className="workflow-event-dot" /><div><div className="workflow-event-meta"><strong>Git delivery</strong></div><p>Branch: {deliverables.branchName || 'Not available'}</p>{deliverables.pullRequestUrl ? <a href={deliverables.pullRequestUrl} target="_blank" rel="noreferrer">Open pull request</a> : <p>Pull request: Not available</p>}</div></div><div className="workflow-event"><span className="workflow-event-dot" /><div><div className="workflow-event-meta"><strong>Raw artifacts</strong></div>{deliverables.artifacts.length ? deliverables.artifacts.map((item) => <button type="button" className="workflow-step-action" key={item.path} onClick={() => { void openArtifact(item); }}>{item.name}</button>) : <p>No Markdown artifacts generated yet.</p>}</div></div></> : <p className="workflow-empty">Start a build to see artifacts.</p>}</div></section></aside>
          </div>
        </section>
        <section className="workflow-right-panel"><section className="workflow-restart-panel"><div className="workflow-restart-form"><input value={runId} onChange={(event) => setRunId(event.target.value)} placeholder="Run ID" aria-label="Workflow run ID" /><button type="button" onClick={() => { void loadWorkflow(); }} disabled={!runId.trim()}>Load workflow</button></div></section><section className="workflow-live-console" aria-label="Live build workflow console"><div className="workflow-console-toolbar"><div><span className="workflow-section-kicker">Live output</span><h2>Build console</h2></div><div className="workflow-console-stream-state"><span className={`workflow-console-pulse ${runStatus === 'running' ? 'is-streaming' : ''}`} />{runStatus === 'running' ? 'streaming' : runStatus === 'paused' ? 'held' : 'standby'}<span className="workflow-console-separator" />{runLogEntries.length} events</div></div><div className="workflow-console-screen" role="log" aria-live="polite">{runLogEntries.length ? sortWorkflowLogEntries(runLogEntries).map((entry, index) => <div className="workflow-log-line" key={`${entry.timestamp || 'unknown'}-${entry.event || 'event'}-${index}`}><span className="workflow-log-time">{formatLogTimestamp(entry.timestamp)}</span><span className="workflow-log-prefix">{entry.type || 'event'}</span><span className="workflow-log-message">event={entry.event || 'unknown'} step_id={entry.stepId || 'none'} type={entry.type || 'unknown'}</span></div>) : <div className="workflow-console-placeholder">Workflow log entries will appear here.</div>}<div ref={consoleEndRef} /></div></section></section>
      </div>
      {selectedArtifact ? <div className="adapt-response-modal-overlay" role="presentation" onClick={() => setSelectedArtifact(null)}><div className={`adapt-response-modal${isArtifactExpanded ? ' is-expanded' : ''}`} role="dialog" aria-modal="true" aria-label={selectedArtifact.name} onClick={(event) => event.stopPropagation()}><div className="adapt-response-modal-header"><h3>{selectedArtifact.name}</h3><div className="adapt-response-modal-actions"><button type="button" className="artifact-expand-button" onClick={() => setIsArtifactExpanded((expanded) => !expanded)} aria-label={isArtifactExpanded ? 'Restore artifact size' : 'Expand artifact'} title={isArtifactExpanded ? 'Restore artifact size' : 'Expand artifact'}>{isArtifactExpanded ? '↙' : '↗'}</button><button type="button" className="prompt-modal-close" onClick={() => setSelectedArtifact(null)} aria-label="Close artifact">x</button></div></div><div className="adapt-response-modal-content"><pre>{selectedArtifact.markdown}</pre></div></div></div> : null}
    </main>
  );
}
