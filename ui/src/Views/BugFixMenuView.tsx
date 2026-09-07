import { useEffect, useMemo, useRef, useState } from 'react';
import type { ActiveBugDetails } from './HomeView';
import { useToastService } from '../services/toast.service';

type BugState = 'pending' | 'running' | 'completed';
type RunStatus = 'idle' | 'created' | 'running' | 'paused' | 'completed' | 'failed' | 'aborted';
type ConsoleEntry = { id: string; step: string; message: string; timestamp: string; level: 'info' | 'error' };
type WorkflowLogEntry = { event: string | null; stepId: string | null; type: string | null; timestamp: string | null };

type BugFixMenuViewProps = {
  baseUrl: string;
  currentUserKid: string;
  activeBug: ActiveBugDetails | null;
  onActiveBugChange: (details: ActiveBugDetails | null) => void;
};

const BUG_WORKFLOW = [
  { id: 'assess', title: 'Assess', detail: 'Triage the report, locate the cause, and propose remediation.' },
  { id: 'fix', title: 'Fix', detail: 'Apply the assessed remediation and record the changes.' },
  { id: 'test', title: 'Test', detail: 'Reproduce the issue and verify the fix.' }
] as const;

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

function createWorkflowId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return `bugfix-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export default function BugFixMenuView({ baseUrl, currentUserKid, activeBug, onActiveBugChange }: BugFixMenuViewProps) {
  const [workItemNumber, setWorkItemNumber] = useState(activeBug?.workItemNumber || '');
  const [prompt, setPrompt] = useState(activeBug?.prompt || '');
  const [stepStates, setStepStates] = useState<BugState[]>(['pending', 'pending', 'pending']);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [runStatus, setRunStatus] = useState<RunStatus>('idle');
  const [runId, setRunId] = useState('');
  const [entries, setEntries] = useState<ConsoleEntry[]>([]);
  const [runLogEntries, setRunLogEntries] = useState<WorkflowLogEntry[]>([]);
  const [workflowId] = useState(createWorkflowId);
  const consoleEndRef = useRef<HTMLDivElement | null>(null);
  const { showErrorToast, Toast } = useToastService({ durationMs: 6000, className: 'security-toast' });

  const canExecute = Boolean(workItemNumber.trim() || prompt.trim());
  const completedCount = stepStates.filter((state) => state === 'completed').length;
  const currentStep = BUG_WORKFLOW[currentStepIndex];
  const normalizedBaseUrl = useMemo(() => baseUrl.replace(/\/$/, ''), [baseUrl]);

  useEffect(() => {
    if (activeBug) {
      setWorkItemNumber(activeBug.workItemNumber);
      setPrompt(activeBug.prompt);
    }
  }, [activeBug]);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [entries]);

  useEffect(() => {
    const normalizedRunId = runId.trim();
    if (runStatus !== 'running' || !normalizedRunId) return;

    let disposed = false;
    const pollStatus = async (): Promise<void> => {
      try {
        const response = await fetch(`${normalizedBaseUrl}/api/bug-fix/status`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' },
          body: JSON.stringify({ runId: normalizedRunId })
        });
        const result = (await response.json()) as { ok: boolean; status?: unknown; logs?: WorkflowLogEntry[] };
        const status = String(result.status ?? '').trim().toLowerCase();
        if (!disposed && response.ok && result.ok && ['created', 'running', 'paused', 'completed', 'failed', 'aborted'].includes(status)) {
          const nextStatus = status as RunStatus;
          setRunStatus(nextStatus);
          setRunLogEntries(Array.isArray(result.logs) ? result.logs : []);
          if (activeBug && (nextStatus === 'running' || nextStatus === 'paused')) {
            onActiveBugChange({ ...activeBug, status: nextStatus });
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
  }, [activeBug, currentUserKid, normalizedBaseUrl, onActiveBugChange, runId, runStatus]);

  function updateBug(nextWorkItemNumber: string, nextPrompt: string): void {
    setWorkItemNumber(nextWorkItemNumber);
    setPrompt(nextPrompt);
    onActiveBugChange({ workItemNumber: nextWorkItemNumber, prompt: nextPrompt });
  }

  function addEntry(step: string, message: string, level: 'info' | 'error' = 'info'): void {
    setEntries((previous) => [...previous, { id: `${step}-${Date.now()}`, step, message, timestamp: timeNow(), level }]);
  }

  async function executeStep(stepIndex: number, allowStarting = false): Promise<void> {
    if (!canExecute || (runStatus !== 'running' && !(allowStarting && runStatus === 'idle')) || stepIndex !== currentStepIndex || !currentStep) return;
    const step = BUG_WORKFLOW[stepIndex];
    setStepStates((previous) => previous.map((state, index) => index === stepIndex ? 'running' : state));
    addEntry(step.title, `Starting speckit.bug.${step.id}.`);

    try {
      const response = await fetch(`${normalizedBaseUrl}/api/bug-fix/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' },
        body: JSON.stringify({ workItemNumber: workItemNumber.trim(), prompt: prompt.trim(), workflowId })
      });
      const result = (await response.json()) as { ok: boolean; message?: string; error?: string; details?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || result.details || `Request failed with status ${response.status}`);
      setStepStates((previous) => previous.map((state, index) => index === stepIndex ? 'completed' : state));
      addEntry(step.title, result.message || `speckit.bug.${step.id} completed.`);
      const returnedStatus = getWorkflowStatus(result.message || '');
      const returnedRunId = getWorkflowRunId(result.message || '');
      if (returnedRunId) setRunId(returnedRunId);
      const nextStatus = returnedStatus || (stepIndex === BUG_WORKFLOW.length - 1 ? 'completed' : 'running');
      setRunStatus(nextStatus);
      if (nextStatus === 'running' || nextStatus === 'paused') {
        onActiveBugChange({ workItemNumber, prompt, status: nextStatus });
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

  async function restartWorkflow(): Promise<void> {
    const normalizedRunId = runId.trim();
    if (!normalizedRunId || runStatus !== 'idle' || canExecute) return;
    setRunStatus('running');
    addEntry('Control', `Restarting workflow run ${normalizedRunId}.`);
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/bug-fix/restart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' },
        body: JSON.stringify({ runId: normalizedRunId })
      });
      const result = (await response.json()) as { ok: boolean; message?: string; error?: string; details?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || result.details || `Request failed with status ${response.status}`);
      const returnedStatus = getWorkflowStatus(result.message || '');
      if (returnedStatus) setRunStatus(returnedStatus);
      addEntry('Control', result.message || 'Workflow restart completed.');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setRunStatus('failed');
      addEntry('Control', message, 'error');
      showErrorToast(message);
    }
  }

  function togglePause(): void {
    if (runStatus !== 'running' && runStatus !== 'paused') return;
    const nextStatus = runStatus === 'running' ? 'paused' : 'running';
    setRunStatus(nextStatus);
    if (activeBug) onActiveBugChange({ ...activeBug, status: nextStatus });
    addEntry('Control', nextStatus === 'paused' ? 'Workflow paused at the current step.' : 'Workflow resumed from the current step.');
  }

  function startWorkflow(): void {
    if (!canExecute) return;
    setStepStates(['pending', 'pending', 'pending']);
    setCurrentStepIndex(0);
    setRunStatus('running');
    onActiveBugChange({ workItemNumber, prompt, status: 'running' });
    setEntries([{ id: `created-${Date.now()}`, step: 'Control', message: `Bug workflow started for ${workItemNumber.trim() || 'prompt-only report'}.`, timestamp: timeNow(), level: 'info' }]);
    void executeStep(0, true);
  }

  return (
    <main className="workflow-console bug-workflow-console">
      {Toast}
      <header className="workflow-console-header">        
        <div className="workflow-run-meta"><span className={`workflow-status-pill workflow-status-${runStatus}`}>{runStatus}</span><span className="workflow-run-id">{workItemNumber.trim() ? `bug · ${workItemNumber.trim()}` : 'no active bug'}</span>{runStatus === 'running' || runStatus === 'paused' ? <button type="button" className="workflow-pause-button" onClick={togglePause}>{runStatus === 'paused' ? 'Resume run' : 'Pause run'}</button> : null}</div>
      </header>
      <div className="workflow-workspace bug-workspace">
        <section className="workflow-left-panel">
          <section className="workflow-input-strip bug-workflow-inputs" aria-label="Bug workflow inputs">
            <div><input value={workItemNumber} onChange={(event) => updateBug(event.target.value, prompt)} placeholder="BUG-204" /></div>
            <div className="bug-prompt-field"><textarea value={prompt} onChange={(event) => updateBug(workItemNumber, event.target.value)} placeholder="Describe observed behavior and expected result." rows={2} /></div>
            <div className="bug-workflow-actions"><button type="button" onClick={startWorkflow} disabled={!canExecute}>{runStatus === 'running' ? 'Restart' : 'Start'}</button></div>
          </section>
          <div className="workflow-left-lower">
            <section className="workflow-steps-panel"><div className="workflow-panel-heading"><div><span className="workflow-section-kicker">Execution flow</span><h2>Bug stages</h2></div><span className="workflow-progress-count">{completedCount} / {BUG_WORKFLOW.length} steps</span></div><div className="workflow-step-list">{BUG_WORKFLOW.map((step, index) => { const state = stepStates[index]; const active = index === currentStepIndex && runStatus === 'running'; return <div className={`workflow-step-row ${state === 'completed' ? 'is-complete' : ''} ${active ? 'is-active' : ''}`} key={step.id}><div className="workflow-step-marker">{state === 'completed' ? '✓' : String(index + 1).padStart(2, '0')}</div><div className="workflow-step-copy"><div className="workflow-step-topline"><span className="workflow-step-kind">BUG STAGE</span><span className="workflow-step-id">speckit.bug.{step.id}</span></div><h3>{step.title}</h3><p>{step.detail}</p></div><div className="workflow-step-state">{state === 'running' ? 'running' : state === 'completed' ? 'done' : active ? 'ready' : 'queued'}</div>{active ? <button type="button" className="workflow-step-action" onClick={() => { void executeStep(index); }} disabled={!canExecute}>{state === 'running' ? 'Running' : 'Run'}</button> : null}</div>; })}</div></section>
            <aside className="workflow-inspector"><section className="workflow-inspector-card workflow-decision-card"><span className="workflow-section-kicker">Current step</span><h2>{runStatus === 'completed' ? 'Workflow complete' : currentStep?.title || 'Ready to start'}</h2><p className="workflow-inspector-command">{currentStep ? `speckit.bug.${currentStep.id}` : 'No active stage'}</p><p className="workflow-inspector-help">{runStatus === 'completed' ? 'Assessment, remediation, and verification are complete.' : currentStep?.detail || 'Enter a work item or bug report to begin triage.'}</p></section><section className="workflow-inspector-card"><div className="workflow-panel-heading"><div><span className="workflow-section-kicker">Activity</span><h2>Run events</h2></div><span className="workflow-event-count">{entries.length}</span></div><div className="workflow-event-list">{entries.length ? [...entries].reverse().map((entry) => <div className="workflow-event" key={entry.id}><span className="workflow-event-dot" /><div><div className="workflow-event-meta"><strong>{entry.step}</strong><time>{entry.timestamp}</time></div><p>{entry.message}</p></div></div>) : <p className="workflow-empty">Start a bug workflow to see events.</p>}</div></section></aside>
          </div>
        </section>
        <section className="workflow-right-panel"><section className="workflow-restart-panel"><span className="workflow-section-kicker">Resume workflow</span><div className="workflow-restart-form"><input value={runId} onChange={(event) => setRunId(event.target.value)} placeholder="Run ID" aria-label="Workflow run ID" /><button type="button" onClick={() => { void restartWorkflow(); }} disabled={!runId.trim() || runStatus !== 'idle' || canExecute}>Restart</button></div></section><section className="workflow-live-console" aria-label="Live bug workflow console"><div className="workflow-console-toolbar"><div><span className="workflow-section-kicker">Live output</span><h2>Bug console</h2></div><div className="workflow-console-stream-state"><span className={`workflow-console-pulse ${runStatus === 'running' ? 'is-streaming' : ''}`} />{runStatus === 'running' ? 'streaming' : runStatus === 'paused' ? 'held' : 'standby'}<span className="workflow-console-separator" />{runLogEntries.length} events</div></div><div className="workflow-console-screen" role="log" aria-live="polite">{runLogEntries.length ? sortWorkflowLogEntries(runLogEntries).map((entry, index) => <div className="workflow-log-line" key={`${entry.timestamp || 'unknown'}-${entry.event || 'event'}-${index}`}><span className="workflow-log-time">{formatLogTimestamp(entry.timestamp)}</span><span className="workflow-log-prefix">{entry.type || 'event'}</span><span className="workflow-log-message">event={entry.event || 'unknown'} step_id={entry.stepId || 'none'} type={entry.type || 'unknown'}</span></div>) : <div className="workflow-console-placeholder">Workflow log entries will appear here.</div>}<div ref={consoleEndRef} /></div></section></section>
      </div>
    </main>
  );
}
