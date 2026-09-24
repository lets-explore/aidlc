import { useEffect, useMemo, useRef, useState } from 'react';
import type { ActiveBugDetails } from './HomeView';
import { useToastService } from '../services/toast.service';

type BugState = 'pending' | 'running' | 'completed';
type RunStatus = 'idle' | 'created' | 'running' | 'paused' | 'completed' | 'failed' | 'aborted';
type ConsoleEntry = { id: string; step: string; message: string; timestamp: string; level: 'info' | 'error' };
type WorkflowLogEntry = { event: string | null; stepId: string | null; type: string | null; status: string | null; timestamp: string | null };
type WorkflowArtifact = { name: string; path: string };
type WorkflowDeliverables = { branchName: string | null; pullRequestUrl: string | null; artifacts: WorkflowArtifact[] };

type BugFixMenuViewProps = {
  baseUrl: string;
  currentUserKid: string;
  activeBug: ActiveBugDetails | null;
  onActiveBugChange: (details: ActiveBugDetails | null) => void;
  workflowRunToLoad: string | null;
};

const BUG_WORKFLOW = [
  { id: 'git-feature-before-bug-assess', command: 'speckit.git.feature', title: 'Create Bug Branch', detail: 'Create the Git feature branch for the bug workflow.' },
  { id: 'git-commit-before-bug-assess', command: 'speckit.git.commit', title: 'Commit Before Assessment', detail: 'Commit the repository state before assessment.' },
  { id: 'azure-devops-sync-after-review-assess', command: 'speckit.azure-devops.sync', title: 'Sync Azure DevOps', detail: 'Move the work item into the appropriate Azure DevOps state.' },  
  { id: 'assess', command: 'speckit.bug.assess', title: 'Root Cause Analysis', detail: 'Triage the report, locate the cause, and propose remediation.' },  
  { id: 'review-assess', command: 'workflow.gate', title: 'Review Assessment', detail: 'Review the assessment before applying the fix.' },
  { id: 'git-commit-after-bug-assess', command: 'speckit.git.commit', title: 'Commit Assessment', detail: 'Commit the assessment artifacts.' },
  { id: 'git-pr-generate-after-review-assess', command: 'speckit.pr.generate', title: 'Generate PR', detail: 'Generate pull request content from the specification artifacts.' },
  { id: 'fix', command: 'speckit.bug.fix', title: 'Fix', detail: 'Apply the assessed remediation and record the changes.' },
  { id: 'git-commit-after-bug-fix', command: 'speckit.git.commit', title: 'Commit Fix', detail: 'Commit the fix artifacts.' },  
  { id: 'test', command: 'speckit.bug.test', title: 'Test', detail: 'Reproduce the issue and verify the fix.' },
  { id: 'git-commit-after-bug-test', command: 'speckit.git.commit', title: 'Commit Test Results', detail: 'Commit the test results and final workflow artifacts.' }
] as const;

const REVIEW_GATE_STEP_IDS = new Set(['review-assess']);

function getBugWorkflowIcon(step: (typeof BUG_WORKFLOW)[number]) {
  const stepId = step.id.toLowerCase();
  const brainStepIds = new Set(['assess', 'fix', 'test']);
  const reviewStepIds = new Set(['review-assess']);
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
    const index = BUG_WORKFLOW.findIndex((step) => step.id === stepId);
    return index >= 0 ? index : null;
  } catch {
    return null;
  }
}

function getBugDetailsFromSpec(spec: unknown): { workItemNumber: string; prompt: string } {
  const text = String(spec ?? '').trim();
  const workItemNumber = text.match(/(?:^|\|\s*)Work item:\s*([^|]+)/i)?.[1]?.trim() || '';
  const prompt = text.match(/(?:^|\|\s*)Bug report:\s*(.+)$/i)?.[1]?.trim() || '';
  return { workItemNumber, prompt };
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

export default function BugFixMenuView({ baseUrl, currentUserKid, activeBug, onActiveBugChange, workflowRunToLoad }: BugFixMenuViewProps) {
  const [workItemNumber, setWorkItemNumber] = useState(activeBug?.workItemNumber || '');
  const [prompt, setPrompt] = useState(activeBug?.prompt || '');
  const [stepStates, setStepStates] = useState<BugState[]>(() => BUG_WORKFLOW.map(() => 'pending'));
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [runStatus, setRunStatus] = useState<RunStatus>('idle');
  const [runId, setRunId] = useState('');
  const [clockNow, setClockNow] = useState(() => Date.now());
  const [entries, setEntries] = useState<ConsoleEntry[]>([]);
  const [runLogEntries, setRunLogEntries] = useState<WorkflowLogEntry[]>([]);
  const [deliverables, setDeliverables] = useState<WorkflowDeliverables>({ branchName: null, pullRequestUrl: null, artifacts: [] });
  const [selectedArtifact, setSelectedArtifact] = useState<{ name: string; markdown: string } | null>(null);
  const [isArtifactExpanded, setIsArtifactExpanded] = useState(false);
  const consoleEndRef = useRef<HTMLDivElement | null>(null);
  const activeBugRef = useRef<ActiveBugDetails | null>(activeBug);
  const { showErrorToast, Toast } = useToastService({ durationMs: 6000, className: 'security-toast' });

  const canExecute = Boolean(workItemNumber.trim() || prompt.trim());
  const completedStageIds = getCompletedStageIds(runLogEntries);
  const completedCount = completedStageIds.size || stepStates.filter((state) => state === 'completed').length;
  const completionPercentage = Math.round((completedCount / BUG_WORKFLOW.length) * 100);
  const runStartTime = getRunStartTime(runLogEntries);
  const elapsedTime = ['created', 'running'].includes(runStatus) && runStartTime !== null
    ? formatDuration(Math.max(0, clockNow - runStartTime))
    : formatLogElapsedTime(runLogEntries);
  const currentStep = BUG_WORKFLOW[currentStepIndex];
  const normalizedBaseUrl = useMemo(() => baseUrl.replace(/\/$/, ''), [baseUrl]);

  useEffect(() => {
    activeBugRef.current = activeBug;
    if (activeBug) {
      setWorkItemNumber(activeBug.workItemNumber);
      setPrompt(activeBug.prompt);
      if (activeBug.runId) setRunId(activeBug.runId);
      if (activeBug.status) setRunStatus(activeBug.status);
    }
  }, [activeBug]);

  useEffect(() => {
    if (!['created', 'running'].includes(runStatus) || runLogEntries.length === 0) return;
    const intervalId = window.setInterval(() => setClockNow(Date.now()), 1000);
    return () => window.clearInterval(intervalId);
  }, [runLogEntries.length, runStatus]);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [entries]);

  useEffect(() => {
    const normalizedRunId = runId.trim();
    if (!['created', 'running', 'paused'].includes(runStatus) || !normalizedRunId) return;

    let disposed = false;
    const pollStatus = async (): Promise<void> => {
      try {
        const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/status`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' },
          body: JSON.stringify({ runId: normalizedRunId, workflow_id: 'bug' })
        });
        const result = (await response.json()) as { ok: boolean; runId?: unknown; status?: unknown; inputs?: { spec?: unknown }; currentStepId?: unknown; logs?: WorkflowLogEntry[]; deliverables?: WorkflowDeliverables };
        const status = String(result.status ?? '').trim().toLowerCase();
        if (!disposed && response.ok && result.ok && ['created', 'running', 'paused', 'completed', 'failed', 'aborted'].includes(status)) {
          const nextStatus = status as RunStatus;
          const currentStepId = String(result.currentStepId ?? '').trim().toLowerCase();
          const nextStepIndex = BUG_WORKFLOW.findIndex((step) => step.id === currentStepId);
          const nextRunId = String(result.runId ?? normalizedRunId).trim();
          const nextBugDetails = getBugDetailsFromSpec(result.inputs?.spec);
          setRunStatus(nextStatus);
          if (nextRunId) setRunId(nextRunId);
          if (nextBugDetails.workItemNumber) setWorkItemNumber(nextBugDetails.workItemNumber);
          if (nextBugDetails.prompt) setPrompt(nextBugDetails.prompt);
          if (nextStepIndex >= 0) setCurrentStepIndex(nextStepIndex);
          setRunLogEntries(Array.isArray(result.logs) ? result.logs : []);
          if (result.deliverables) setDeliverables(result.deliverables);
          if (nextStatus === 'running' || nextStatus === 'paused') {
            onActiveBugChange({
              workItemNumber: nextBugDetails.workItemNumber || activeBugRef.current?.workItemNumber || workItemNumber,
              prompt: nextBugDetails.prompt || activeBugRef.current?.prompt || prompt,
              runId: nextRunId,
              status: nextStatus
            });
          }
        }
      } catch {
        // Retain the displayed state while a polling request is temporarily unavailable.
      }
    };

    void pollStatus();
    const intervalId = window.setInterval(() => { void pollStatus(); }, 5000);
    return () => {
      disposed = true;
      window.clearInterval(intervalId);
    };
  }, [currentUserKid, normalizedBaseUrl, onActiveBugChange, runId, runStatus]);

  function updateBug(nextWorkItemNumber: string, nextPrompt: string): void {
    setWorkItemNumber(nextWorkItemNumber);
    setPrompt(nextPrompt);
    onActiveBugChange({ workItemNumber: nextWorkItemNumber, prompt: nextPrompt });
  }

  function addEntry(step: string, message: string, level: 'info' | 'error' = 'info'): void {
    setEntries((previous) => [...previous, { id: `${step}-${Date.now()}`, step, message, timestamp: timeNow(), level }]);
  }

  async function openArtifact(artifact: WorkflowArtifact): Promise<void> {
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/artifact?path=${encodeURIComponent(artifact.path)}&workflow_id=bug`, {
        headers: { 'x-user-kid': currentUserKid || 'system-user' }
      });
      const result = (await response.json()) as { ok: boolean; name?: string; markdown?: string; error?: string };
      if (!response.ok || !result.ok || !result.markdown) throw new Error(result.error || `Request failed with status ${response.status}`);
      setSelectedArtifact({ name: result.name || artifact.name, markdown: result.markdown });
      setIsArtifactExpanded(false);
    } catch (error) {
      showErrorToast(error instanceof Error ? error.message : String(error));
    }
  }

  async function executeStep(stepIndex: number, allowStarting = false): Promise<void> {
    if (!canExecute || (runStatus !== 'running' && !(allowStarting && runStatus === 'idle')) || stepIndex !== currentStepIndex || !currentStep) return;
    const step = BUG_WORKFLOW[stepIndex];
    setStepStates((previous) => previous.map((state, index) => index === stepIndex ? 'running' : state));
    addEntry(step.title, `Starting ${step.command}.`);

    try {
      const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' },
        body: JSON.stringify({ workItemNumber: workItemNumber.trim(), prompt: prompt.trim(), workflow_id: 'bug' })
      });
      const result = (await response.json()) as { ok: boolean; message?: string; error?: string; details?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || result.details || `Request failed with status ${response.status}`);
      setStepStates((previous) => previous.map((state, index) => index === stepIndex ? 'completed' : state));
      addEntry(step.title, result.message || `${step.command} completed.`);
      const returnedStatus = getWorkflowStatus(result.message || '');
      const returnedRunId = getWorkflowRunId(result.message || '');
      const returnedStepIndex = getWorkflowStepIndex(result.message || '');
      if (returnedRunId) setRunId(returnedRunId);
      if (returnedStepIndex !== null) setCurrentStepIndex(returnedStepIndex);
      const nextStatus = returnedStatus || (stepIndex === BUG_WORKFLOW.length - 1 ? 'completed' : 'running');
      setRunStatus(nextStatus);
      if (nextStatus === 'running' || nextStatus === 'paused') {
        onActiveBugChange({ workItemNumber, prompt, runId: returnedRunId || undefined, status: nextStatus });
      }
      if (!returnedStatus && stepIndex < BUG_WORKFLOW.length - 1) {
        setCurrentStepIndex((previous) => previous + 1);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setStepStates((previous) => previous.map((state, index) => index === stepIndex ? 'pending' : state));
      addEntry(step.title, message, 'error');
      showErrorToast(message);
    }
  }

  async function loadWorkflow(requestedRunId = runId): Promise<void> {
    const normalizedRunId = requestedRunId.trim();
    if (!normalizedRunId) return;
    addEntry('Control', `Loading workflow run ${normalizedRunId}.`);
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' },
        body: JSON.stringify({ runId: normalizedRunId, workflow_id: 'bug' })
      });
      const result = (await response.json()) as { ok: boolean; runId?: unknown; status?: unknown; inputs?: { spec?: unknown }; currentStepId?: unknown; logs?: WorkflowLogEntry[]; deliverables?: WorkflowDeliverables; error?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || `Request failed with status ${response.status}`);
      const returnedStatus = String(result.status ?? '').trim().toLowerCase() as RunStatus;
      const returnedRunId = String(result.runId ?? normalizedRunId).trim();
      const returnedLogs = Array.isArray(result.logs) ? result.logs : [];
      const nextBugDetails = getBugDetailsFromSpec(result.inputs?.spec);
      const returnedStepIndex = BUG_WORKFLOW.findIndex((step) => step.id === String(result.currentStepId ?? '').trim().toLowerCase());
      const returnedCompletedIds = getCompletedStageIds(returnedLogs);
      setRunStatus(returnedStatus);
      setRunId(returnedRunId);
      setRunLogEntries(returnedLogs);
      setStepStates(BUG_WORKFLOW.map((step) => returnedCompletedIds.has(step.id) ? 'completed' : 'pending'));
      if (returnedStepIndex >= 0) setCurrentStepIndex(returnedStepIndex);
      if (nextBugDetails.workItemNumber) setWorkItemNumber(nextBugDetails.workItemNumber);
      if (nextBugDetails.prompt) setPrompt(nextBugDetails.prompt);
      if (result.deliverables) setDeliverables(result.deliverables);
      if (returnedStatus === 'running' || returnedStatus === 'paused') {
        onActiveBugChange({
          workItemNumber: nextBugDetails.workItemNumber || workItemNumber,
          prompt: nextBugDetails.prompt || prompt,
          runId: returnedRunId,
          status: returnedStatus
        });
      }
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
        body: JSON.stringify({ runId: normalizedRunId, option: verdict, workflow_id: 'bug' })
      });
      const result = (await response.json()) as { ok: boolean; message?: string; error?: string; details?: string };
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

  function startWorkflow(): void {
    if (!canExecute || runStatus === 'running' || runStatus === 'paused') return;
    setStepStates(BUG_WORKFLOW.map(() => 'pending'));
    setCurrentStepIndex(0);
    setRunStatus('running');
    setRunId('');
    setClockNow(Date.now());
    setRunLogEntries([]);
    setDeliverables({ branchName: null, pullRequestUrl: null, artifacts: [] });
    setSelectedArtifact(null);
    setIsArtifactExpanded(false);
    onActiveBugChange({ workItemNumber, prompt, status: 'running' });
    setEntries([{ id: `created-${Date.now()}`, step: 'Control', message: `Bug workflow started for ${workItemNumber.trim() || 'prompt-only report'}.`, timestamp: timeNow(), level: 'info' }]);
    void executeStep(0, true);
  }

  return (
    <main className="workflow-console bug-workflow-console">
      {Toast}
      <header className="workflow-console-header">        
        <div className="workflow-run-meta"><span className={`workflow-status-pill workflow-status-${runStatus}`}>{runStatus}</span><span className="workflow-run-id">{workItemNumber.trim() ? `bug · ${workItemNumber.trim()}` : runId.trim() && (runStatus === 'running' || runStatus === 'paused') ? 'active bug run' : 'no active bug'}</span>{runId.trim() && runStatus !== 'idle' ? <span className="workflow-run-id">run · {runId.trim()}</span> : null}<span className="workflow-run-metric">Progress {completionPercentage}%</span><span className="workflow-run-metric">Elapsed {elapsedTime}</span></div>
      </header>
      <div className="workflow-workspace bug-workspace">
        <section className="workflow-left-panel">
          <section className="workflow-input-strip bug-workflow-inputs" aria-label="Bug workflow inputs">
            <div><input value={workItemNumber} onChange={(event) => updateBug(event.target.value, prompt)} placeholder="BUG-204" aria-label="Work item number" /></div>
            <div className="bug-prompt-field"><textarea value={prompt} onChange={(event) => updateBug(workItemNumber, event.target.value)} placeholder="Describe observed behavior and expected result." rows={2} /></div>
            <div className="bug-workflow-actions"><button type="button" onClick={startWorkflow} disabled={!canExecute || runStatus === 'running' || runStatus === 'paused'}>{runStatus === 'running' ? 'Restart' : 'Start'}</button></div>
          </section>
          <div className="workflow-left-lower">
            <section className="workflow-steps-panel"><div className="workflow-panel-heading"><div><span className="workflow-section-kicker">Execution flow</span><h2>Bug stages</h2></div><span className="workflow-progress-count">{completedCount} / {BUG_WORKFLOW.length} steps</span></div><div className="workflow-step-list">{BUG_WORKFLOW.map((step, index) => { const state = completedStageIds.has(step.id) ? 'completed' : stepStates[index]; const active = index === currentStepIndex && (runStatus === 'created' || runStatus === 'running' || runStatus === 'paused'); const showGateActions = active && runStatus === 'paused' && REVIEW_GATE_STEP_IDS.has(step.id); const stepIcon = getBugWorkflowIcon(step); return <div className={`workflow-step-row ${state === 'completed' ? 'is-complete' : ''} ${active ? 'is-active' : ''}`} key={step.id}><div className="workflow-step-marker">{state === 'completed' ? '✓' : <span className={stepIcon.className} title={stepIcon.label} aria-label={stepIcon.label}>{stepIcon.glyph}</span>}</div><div className="workflow-step-copy"><h3>{step.title}</h3><p>{step.detail}</p></div><div className="workflow-step-state">{active ? runStatus : state === 'completed' ? 'done' : 'queued'}</div>{showGateActions ? <div className="workflow-paused-actions"><button type="button" className="workflow-step-action" onClick={() => { void resumeWorkflow('approve'); }}>Approve</button><button type="button" className="workflow-step-action workflow-reject-action" onClick={() => { void resumeWorkflow('reject'); }}>Reject</button></div> : null}</div>; })}</div></section>
            <aside className="workflow-inspector"><section className="workflow-inspector-card"><div className="workflow-panel-heading"><div><span className="workflow-section-kicker">Deliverables</span><h2>Run Artifacts</h2></div><span className="workflow-event-count">{deliverables.artifacts.length}</span></div><div className="workflow-event-list">{deliverables.branchName || deliverables.pullRequestUrl || deliverables.artifacts.length ? <><div className="workflow-event"><span className="workflow-event-dot" /><div><div className="workflow-event-meta"><strong>Git delivery</strong></div><p>Branch: {deliverables.branchName || 'Not available'}</p>{deliverables.pullRequestUrl ? <a href={deliverables.pullRequestUrl} target="_blank" rel="noreferrer">Open pull request</a> : <p>Pull request: Not available</p>}</div></div><div className="workflow-event"><span className="workflow-event-dot" /><div><div className="workflow-event-meta"><strong>Raw artifacts</strong></div>{deliverables.artifacts.length ? deliverables.artifacts.map((artifact) => <button type="button" className="workflow-step-action" key={artifact.path} onClick={() => { void openArtifact(artifact); }}>{artifact.name}</button>) : <p>No Markdown artifacts generated yet.</p>}</div></div></> : <p className="workflow-empty">Start a bug workflow to see artifacts.</p>}</div></section></aside>
          </div>
        </section>
        <section className="workflow-right-panel"><section className="workflow-restart-panel"><div className="workflow-restart-form"><input value={runId} onChange={(event) => setRunId(event.target.value)} placeholder="Run ID" aria-label="Workflow run ID" /><button type="button" onClick={() => { void loadWorkflow(); }} disabled={!runId.trim()}>Load workflow</button></div></section><section className="workflow-live-console" aria-label="Live bug workflow console"><div className="workflow-console-toolbar"><div><span className="workflow-section-kicker">Live output</span><h2>Bug console</h2></div><div className="workflow-console-stream-state"><span className={`workflow-console-pulse ${runStatus === 'running' ? 'is-streaming' : ''}`} />{runStatus === 'running' ? 'streaming' : runStatus === 'paused' ? 'held' : 'standby'}<span className="workflow-console-separator" />{runLogEntries.length} events</div></div><div className="workflow-console-screen" role="log" aria-live="polite">{runLogEntries.length ? sortWorkflowLogEntries(runLogEntries).map((entry, index) => <div className="workflow-log-line" key={`${entry.timestamp || 'unknown'}-${entry.event || 'event'}-${index}`}><span className="workflow-log-time">{formatLogTimestamp(entry.timestamp)}</span><span className="workflow-log-prefix">{entry.type || 'event'}</span><span className="workflow-log-message">event={entry.event || 'unknown'} step_id={entry.stepId || 'none'} type={entry.type || 'unknown'}</span></div>) : <div className="workflow-console-placeholder">Workflow log entries will appear here.</div>}<div ref={consoleEndRef} /></div></section></section>
      </div>
      {selectedArtifact ? <div className="adapt-response-modal-overlay" role="presentation" onClick={() => setSelectedArtifact(null)}><div className={`adapt-response-modal${isArtifactExpanded ? ' is-expanded' : ''}`} role="dialog" aria-modal="true" aria-label={selectedArtifact.name} onClick={(event) => event.stopPropagation()}><div className="adapt-response-modal-header"><h3>{selectedArtifact.name}</h3><div className="adapt-response-modal-actions"><button type="button" className="artifact-expand-button" onClick={() => setIsArtifactExpanded((expanded) => !expanded)} aria-label={isArtifactExpanded ? 'Restore artifact size' : 'Expand artifact'} title={isArtifactExpanded ? 'Restore artifact size' : 'Expand artifact'}>{isArtifactExpanded ? '↙' : '↗'}</button><button type="button" className="prompt-modal-close" onClick={() => setSelectedArtifact(null)} aria-label="Close artifact">x</button></div></div><div className="adapt-response-modal-content"><pre>{selectedArtifact.markdown}</pre></div></div></div> : null}
    </main>
  );
}
