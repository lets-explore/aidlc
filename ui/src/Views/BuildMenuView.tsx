import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';

type FlowState = { label: string; status: 'completed' | 'pending' };
type FeatureRecord = { feature: string; fileName: string; path: string; createdAt: string; updatedAt: string };
type CommandStep = { id: string; type: 'command'; title: string; command: string; detail: string };
type GateStep = { id: string; type: 'gate'; title: string; message: string; detail: string; options: readonly ['approve', 'reject']; onReject: 'abort' };
type WorkflowStep = CommandStep | GateStep;
type RunStatus = 'idle' | 'running' | 'paused' | 'completed' | 'aborted';
type EventEntry = { id: string; label: string; message: string; time: string };

type BuildMenuViewProps = {
  storyNumber: string;
  storyInputError: string;
  activeStoryNumber: string;
  selectedFeature: FeatureRecord | null;
  specLoading: boolean;
  flowStates: FlowState[];
  setStoryNumber: (value: string) => void;
  onStartStoryForDevelopment: (event: FormEvent) => void;
};

const WORKFLOW: readonly WorkflowStep[] = [
  { id: 'specify', type: 'command', title: 'Specify', command: 'speckit.specify', detail: 'Turn the feature intent into a tested specification.' },
  { id: 'review-spec', type: 'gate', title: 'Review specification', message: 'Review the generated spec before planning.', detail: 'Human checkpoint', options: ['approve', 'reject'], onReject: 'abort' },
  { id: 'plan', type: 'command', title: 'Plan', command: 'speckit.plan', detail: 'Create the technical implementation plan.' },
  { id: 'review-plan', type: 'gate', title: 'Review plan', message: 'Review the plan before generating tasks.', detail: 'Human checkpoint', options: ['approve', 'reject'], onReject: 'abort' },
  { id: 'tasks', type: 'command', title: 'Tasks', command: 'speckit.tasks', detail: 'Break the plan into executable work items.' },
  { id: 'implement', type: 'command', title: 'Implement', command: 'speckit.implement', detail: 'Apply the approved tasks to the codebase.' }
];

const timeNow = () => new Date().toTimeString().slice(0, 8);

export default function BuildMenuView({ storyNumber, storyInputError, activeStoryNumber, selectedFeature, specLoading, flowStates, setStoryNumber, onStartStoryForDevelopment }: BuildMenuViewProps) {
  const [runStatus, setRunStatus] = useState<RunStatus>('idle');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedStepIds, setCompletedStepIds] = useState<string[]>([]);
  const [gateDecisions, setGateDecisions] = useState<Record<string, 'approve' | 'reject'>>({});
  const [specInput, setSpecInput] = useState('');
  const [events, setEvents] = useState<EventEntry[]>([]);
  const consoleEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!activeStoryNumber) {
      setRunStatus('idle'); setCurrentStepIndex(0); setCompletedStepIds([]); setGateDecisions({}); setEvents([]);
      return;
    }
    setSpecInput(activeStoryNumber); setRunStatus('running'); setCurrentStepIndex(0); setCompletedStepIds([]); setGateDecisions({});
    setEvents([{ id: 'created', label: 'Run created', message: `Workflow ready for ${activeStoryNumber}.`, time: timeNow() }]);
  }, [activeStoryNumber]);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [events]);

  const currentStep = WORKFLOW[currentStepIndex];
  const completedCount = completedStepIds.length;
  const persistedSteps = useMemo(() => new Set(flowStates.filter((state) => state.status === 'completed').map((state) => state.label.toLowerCase())), [flowStates]);
  const addEvent = (label: string, message: string) => setEvents((previous) => [...previous, { id: `${label}-${Date.now()}`, label, message, time: timeNow() }]);

  function runCommand(step: CommandStep): void {
    if (runStatus !== 'running' || step.id !== currentStep?.id) return;
    setCompletedStepIds((previous) => [...previous, step.id]); addEvent(step.title, `${step.command} completed for ${specInput || activeStoryNumber}.`);
    if (currentStepIndex === WORKFLOW.length - 1) setRunStatus('completed'); else setCurrentStepIndex((previous) => previous + 1);
  }

  function decideGate(decision: 'approve' | 'reject'): void {
    if (runStatus !== 'running' || currentStep?.type !== 'gate') return;
    setGateDecisions((previous) => ({ ...previous, [currentStep.id]: decision }));
    addEvent(currentStep.title, decision === 'approve' ? 'Approved. Workflow continues.' : 'Rejected. Workflow aborted by gate policy.');
    if (decision === 'reject') setRunStatus('aborted');
    else { setCompletedStepIds((previous) => [...previous, currentStep.id]); setCurrentStepIndex((previous) => previous + 1); }
  }

  function togglePause(): void {
    if (runStatus !== 'running' && runStatus !== 'paused') return;
    const nextStatus = runStatus === 'running' ? 'paused' : 'running'; setRunStatus(nextStatus);
    addEvent(nextStatus === 'paused' ? 'Run paused' : 'Run resumed', nextStatus === 'paused' ? 'Execution is held at the current step.' : 'Execution resumed from the current step.');
  }

  return (
    <main className="workflow-console">
      <header className="workflow-console-header">
        <div className="workflow-run-meta"><span className={`workflow-status-pill workflow-status-${runStatus}`}>{runStatus}</span><span className="workflow-run-id">{activeStoryNumber ? `run · ${activeStoryNumber}` : 'no active run'}</span>{activeStoryNumber && runStatus !== 'completed' && runStatus !== 'aborted' ? <button type="button" className="workflow-pause-button" onClick={togglePause}>{runStatus === 'paused' ? 'Resume run' : 'Pause run'}</button> : null}</div>
      </header>

      {storyInputError ? <p className="error-text workflow-error">{storyInputError}</p> : null}
      <div className="workflow-workspace">
        <section className="workflow-left-panel">
          <section className="workflow-input-strip" aria-label="Workflow inputs">
            <form onSubmit={onStartStoryForDevelopment} className="workflow-start-form">
                <input id="workflow-feature-number" value={storyNumber} onChange={(event) => setStoryNumber(event.target.value)} placeholder="FEATURE-204" />
                <input value={specInput} onChange={(event) => setSpecInput(event.target.value)} placeholder="Describe what you want to build (optional)" disabled={runStatus !== 'idle'} />
                <button type="submit">Start</button></form>            
          </section>
          {selectedFeature || specLoading ? <p className="workflow-context-note workflow-context-note-inline">{selectedFeature ? `Selected spec · ${selectedFeature.feature}` : 'Loading project context...'}</p> : null}
          <div className="workflow-left-lower">
            <section className="workflow-steps-panel"><div className="workflow-panel-heading"><div><span className="workflow-section-kicker">Execution Flow</span><h2>Run sequence</h2></div><span className="workflow-progress-count">{completedCount} / {WORKFLOW.length} steps</span></div><div className="workflow-step-list">
              {WORKFLOW.map((step, index) => { const completed = completedStepIds.includes(step.id) || (step.type === 'command' && persistedSteps.has(step.title.toLowerCase())); const active = index === currentStepIndex && runStatus !== 'completed' && runStatus !== 'aborted'; const decision = gateDecisions[step.id]; return <div key={step.id} className={`workflow-step-row ${completed ? 'is-complete' : ''} ${active ? 'is-active' : ''} ${decision === 'reject' ? 'is-aborted' : ''}`}><div className="workflow-step-marker">{completed ? '✓' : String(index + 1).padStart(2, '0')}</div><div className="workflow-step-copy"><div className="workflow-step-topline"><span className="workflow-step-kind">{step.type === 'gate' ? 'GATE' : 'COMMAND'}</span><span className="workflow-step-id">{step.id}</span></div><h3>{step.title}</h3><p>{step.type === 'gate' ? step.message : step.detail}</p></div><div className="workflow-step-state">{decision || (completed ? 'done' : active ? runStatus : 'queued')}</div>{active && runStatus === 'running' && step.type === 'command' ? <button type="button" className="workflow-step-action" onClick={() => runCommand(step)}>Run</button> : null}{active && runStatus === 'paused' ? <span className="workflow-held-label">held</span> : null}</div>; })}
            </div></section>
            <aside className="workflow-inspector"><section className="workflow-inspector-card workflow-decision-card"><span className="workflow-section-kicker">Current step</span>{currentStep && runStatus !== 'completed' && runStatus !== 'aborted' ? <><h2>{currentStep.title}</h2><p className="workflow-inspector-command">{currentStep.type === 'gate' ? currentStep.message : currentStep.command}</p>{currentStep.type === 'gate' ? <div className="workflow-decision-actions"><button type="button" className="workflow-approve-button" onClick={() => decideGate('approve')} disabled={runStatus !== 'running'}>Approve</button><button type="button" className="workflow-reject-button" onClick={() => decideGate('reject')} disabled={runStatus !== 'running'}>Reject and abort</button></div> : <p className="workflow-inspector-help">Run this command to advance the workflow. Its output becomes available to downstream steps.</p>}</> : <><h2>{completedCount === WORKFLOW.length ? 'Run complete' : 'Run aborted'}</h2><p className="workflow-inspector-help">{completedCount === WORKFLOW.length ? 'All declared workflow steps completed successfully.' : 'This run stopped at a rejected human checkpoint.'}</p></>}</section>
              <section className="workflow-inspector-card"><div className="workflow-panel-heading"><div><span className="workflow-section-kicker">Activity</span><h2>Run events</h2></div><span className="workflow-event-count">{events.length}</span></div><div className="workflow-event-list">{events.length ? [...events].reverse().map((event) => <div className="workflow-event" key={event.id}><span className="workflow-event-dot" /><div><div className="workflow-event-meta"><strong>{event.label}</strong><time>{event.time}</time></div><p>{event.message}</p></div></div>) : <p className="workflow-empty">Start a workflow to see execution events.</p>}</div></section>
            </aside>
          </div>
        </section>

        <section className="workflow-right-panel">
          <section className="workflow-live-console" aria-label="Live workflow console">
            <div className="workflow-console-toolbar">
              <div><span className="workflow-section-kicker">Live output</span><h2>Workflow console</h2></div>
              <div className="workflow-console-stream-state"><span className={`workflow-console-pulse ${runStatus === 'running' ? 'is-streaming' : ''}`} />{runStatus === 'running' ? 'streaming' : runStatus === 'paused' ? 'held' : 'standby'}<span className="workflow-console-separator" />{events.length} events</div>
            </div>
            <div className="workflow-console-screen" role="log" aria-live="polite">
              {events.length ? events.map((event) => <div className="workflow-log-line" key={event.id}><span className="workflow-log-time">{event.time}</span><span className="workflow-log-prefix">{event.label === 'Run paused' || event.label === 'Run resumed' ? 'CTRL' : event.label === 'Run created' ? 'INIT' : 'STEP'}</span><span className="workflow-log-message">{event.message}</span></div>) : <div className="workflow-console-placeholder">Console output will appear when a workflow run starts.</div>}
              <div ref={consoleEndRef} />
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}
