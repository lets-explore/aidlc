import { useState } from 'react';
import { useToastService } from '../services/toast.service';

type BugFixState = 'pending' | 'running' | 'completed';

type ConsoleEntry = {
  message: string;
  timestamp: string;
};

type BugFixMenuViewProps = {
  baseUrl: string;
  currentUserKid: string;
  activeBug: {
    workItemNumber: string;
    prompt: string;
  } | null;
  onActiveBugChange: (details: { workItemNumber: string; prompt: string } | null) => void;
};

const BUG_FIX_STEPS = ['Assess', 'Fix', 'Test'] as const;

function formatTimestamp(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function createWorkflowId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  return `bugfix-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export default function BugFixMenuView({ baseUrl, currentUserKid, activeBug, onActiveBugChange }: BugFixMenuViewProps) {
  const [workItemNumber, setWorkItemNumber] = useState(activeBug?.workItemNumber || '');
  const [prompt, setPrompt] = useState(activeBug?.prompt || '');
  const [stepStates, setStepStates] = useState<BugFixState[]>(['pending', 'pending', 'pending']);
  const [consoleEntries, setConsoleEntries] = useState<Record<string, ConsoleEntry[]>>({});
  const [executingStep, setExecutingStep] = useState<number | null>(null);
  const [workflowId] = useState(createWorkflowId);
  const { showErrorToast, Toast } = useToastService({ durationMs: 6000, className: 'security-toast' });

  const firstPendingStep = stepStates.findIndex((state) => state === 'pending');
  const canExecute = workItemNumber.trim().length > 0 || prompt.trim().length > 0;

  function updateWorkItemNumber(value: string): void {
    setWorkItemNumber(value);
    onActiveBugChange({ workItemNumber: value, prompt });
  }

  function updatePrompt(value: string): void {
    setPrompt(value);
    onActiveBugChange({ workItemNumber, prompt: value });
  }

  async function executeStep(stepIndex: number): Promise<void> {
    if (!canExecute || stepIndex !== firstPendingStep) {
      return;
    }

    const stepName = BUG_FIX_STEPS[stepIndex];
    setExecutingStep(stepIndex);
    setStepStates((currentStates) => currentStates.map((state, index) => index === stepIndex ? 'running' : state));

    try {
      const response = await fetch(`${baseUrl.replace(/\/$/, '')}/api/bug-fix/${stepName.toLowerCase()}/execute`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-kid': currentUserKid || 'system-user'
        },
        body: JSON.stringify({
          workItemNumber: workItemNumber.trim(),
          prompt: prompt.trim(),
          workflowId
        })
      });
      const result = (await response.json()) as { ok: boolean; message?: string; error?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.error || `Request failed with status ${response.status}`);
      }

      const timestamp = formatTimestamp();
      setStepStates((currentStates) => currentStates.map((state, index) => index === stepIndex ? 'completed' : state));
      setConsoleEntries((currentEntries) => ({
        ...currentEntries,
        [stepName]: [
          ...(currentEntries[stepName] || []),
          { message: `[${timestamp}] ${result.message || `${stepName} completed.`}`, timestamp }
        ]
      }));
    } catch (error) {
      const timestamp = formatTimestamp();
      const message = error instanceof Error ? error.message : String(error);
      setStepStates((currentStates) => currentStates.map((state, index) => index === stepIndex ? 'pending' : state));
      setConsoleEntries((currentEntries) => ({
        ...currentEntries,
        [stepName]: [
          ...(currentEntries[stepName] || []),
          { message: `[${timestamp}] ${message}`, timestamp }
        ]
      }));
      showErrorToast(message);
    } finally {
      setExecutingStep(null);
    }
  }

  return (
    <div className="bug-fix-view-stack">
      {Toast}
      <section className="panel bug-fix-input-panel">
        <div className="bug-fix-panel-heading">
          <div>
            <p className="bug-fix-kicker">Bug Fix - Describe the issue to investigate</p>
          </div>
          <div className="bug-fix-input-actions">
            <button
              type="button"
              onClick={() => { void executeStep(firstPendingStep); }}
              disabled={!canExecute || firstPendingStep === -1 || executingStep !== null}
            >
              {executingStep !== null ? 'Running...' : 'Execute Workflow'}
            </button>
          </div>
        </div>
        <div className="bug-fix-input-grid">
          <label>
            Work Item #
            <input
              value={workItemNumber}
              onChange={(event) => updateWorkItemNumber(event.target.value)}
              placeholder="Ex: BUG-204"
            />
          </label>
          <label>
            User Prompt
            <textarea
              value={prompt}
              onChange={(event) => updatePrompt(event.target.value)}
              placeholder="Describe the observed behavior, expected result, and any useful context."
              rows={4}
            />
          </label>
        </div>
      </section>

      <section className="panel bug-fix-flow-panel">
        <div className="bug-fix-panel-heading">
          <div>
            <p className="bug-fix-kicker">Execution Flow</p>
          </div>
          <span className="bug-fix-progress-label">{stepStates.filter((state) => state === 'completed').length}/3 complete</span>
        </div>
        <div className="bug-fix-flow-list">
          {BUG_FIX_STEPS.map((step, index) => {
            const state = stepStates[index];
            const isReady = index === firstPendingStep && canExecute;
            return (
              <div className={`bug-fix-flow-step bug-fix-flow-${state}`} key={step}>
                <span className="bug-fix-flow-node">{state === 'completed' ? '✓' : index + 1}</span>
                <div className="bug-fix-flow-copy">
                  <h3>{step}</h3>
                  <p>{state === 'completed' ? 'Executed' : state === 'running' ? 'Running' : isReady ? 'Ready to execute' : 'Waiting'}</p>
                </div>
                <button type="button" onClick={() => { void executeStep(index); }} disabled={!isReady || executingStep !== null}>
                  {state === 'completed' ? 'Complete' : executingStep === index ? 'Running...' : 'Execute'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <section className="panel bug-fix-console-panel">
        <div className="bug-fix-panel-heading">
          <div>
            <p className="bug-fix-kicker">Execution Console</p>
          </div>
          <span className="bug-fix-console-live">● Live</span>
        </div>
        <div className="bug-fix-console">
          {BUG_FIX_STEPS.map((step) => (
            <div className="bug-fix-console-state" key={step}>
              <div className="bug-fix-console-state-heading">
                <span>{step}</span>
                <span>{consoleEntries[step]?.length ? 'Output available' : 'Awaiting execution'}</span>
              </div>
              {consoleEntries[step]?.length ? (
                consoleEntries[step].map((entry) => <p key={entry.timestamp}>{entry.message}</p>)
              ) : (
                <p className="bug-fix-console-muted">No output yet.</p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
