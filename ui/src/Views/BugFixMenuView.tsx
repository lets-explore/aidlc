import { useEffect, useMemo, useRef, useState } from 'react';
import type { ActiveBugDetails } from './HomeView';
import { useToastService } from '../services/toast.service';
import MarkdownViewer from '../components/MarkdownViewer';
import WorkflowClarificationForm from '../components/WorkflowClarificationForm';
import { getCompletedWorkflowStepIds, formatWorkflowLogTimestamp, getWorkflowIcon, sortWorkflowLogEntries, useWorkflowUi } from '../services/workflow-ui.service';

const formatLogTimestamp = formatWorkflowLogTimestamp;

type BugState = 'pending' | 'running' | 'completed';
type ConsoleEntry = { id: string; step: string; message: string; timestamp: string; level: 'info' | 'error' };

type BugFixMenuViewProps = {
  baseUrl: string;
  currentUserKid: string;
  activeBug: ActiveBugDetails | null;
  onActiveBugChange: (details: ActiveBugDetails | null) => void;
  workflowRunToLoad: string | null;
};

const BUG_WORKFLOW = [
  { id: 'git-feature-before-bug-assess', command: 'speckit.git.feature', title: 'Create Bug Branch', detail: 'Create the Git branch for the bug workflow.' },
  { id: 'git-commit-before-bug-assess', command: 'speckit.git.commit', title: 'Commit Before Assessment', detail: 'Commit the repository state before assessment.' },
  { id: 'azure-devops-sync-after-review-assess', command: 'speckit.azure-devops.sync', title: 'Sync Azure DevOps', detail: 'Move the work item into the appropriate Azure DevOps state.' },  
  { id: 'assess', command: 'speckit.bug.assess', title: 'Root Cause Analysis', detail: 'Triage the report, locate the cause, and propose remediation.' },  
  { id: 'review-assess', command: 'workflow.gate', title: 'Review Assessment', detail: 'Review the assessment before applying the fix.' },
  { id: 'git-commit-after-bug-assess', command: 'speckit.git.commit', title: 'Commit Assessment', detail: 'Commit the assessment artifacts.' },
  { id: 'fix', command: 'speckit.bug.fix', title: 'Fix', detail: 'Apply the assessed remediation and record the changes.' },
  { id: 'git-commit-after-bug-fix', command: 'speckit.git.commit', title: 'Commit Fix', detail: 'Commit the fix artifacts.' },  
  { id: 'test', command: 'speckit.bug.test', title: 'Test', detail: 'Reproduce the issue and verify the fix.' },
  { id: 'git-commit-after-bug-test', command: 'speckit.git.commit', title: 'Commit Test Results', detail: 'Commit the test results and final workflow artifacts.' },
  { id: 'git-pr-generate-after-bug-test', command: 'speckit.pr.generate', title: 'Generate PR', detail: 'Generate the pull request from the completed bug artifacts.' }
] as const;

const REVIEW_GATE_STEP_IDS = new Set(['review-assess']);

const timeNow = () => new Date().toTimeString().slice(0, 8);

const BUG_BRAIN_STEP_IDS = new Set(['assess', 'fix', 'test']);
const BUG_REVIEW_STEP_IDS = new Set(['review-assess']);

function getBugDetailsFromSpec(spec: unknown): { workItemNumber: string; prompt: string } {
  const text = String(spec ?? '').trim();
  const workItemNumber = text.match(/(?:^|\|\s*)Work item:\s*([^|]+)/i)?.[1]?.trim() || '';
  const prompt = text.match(/(?:^|\|\s*)Bug report:\s*(.+)$/i)?.[1]?.trim() || '';
  return { workItemNumber, prompt };
}

export default function BugFixMenuView({ baseUrl, currentUserKid, activeBug, onActiveBugChange, workflowRunToLoad }: BugFixMenuViewProps) {
  const [workItemNumber, setWorkItemNumber] = useState(activeBug?.workItemNumber || '');
  const [prompt, setPrompt] = useState(activeBug?.prompt || '');
  const [stepStates, setStepStates] = useState<BugState[]>(() => BUG_WORKFLOW.map(() => 'pending'));
  const [entries, setEntries] = useState<ConsoleEntry[]>([]);
  const workflowConsoleRef = useRef<HTMLElement | null>(null);
  const consoleEndRef = useRef<HTMLDivElement | null>(null);
  const activeBugRef = useRef<ActiveBugDetails | null>(activeBug);
  const { showErrorToast, Toast } = useToastService({ durationMs: 6000, className: 'security-toast' });
  const normalizedBaseUrl = useMemo(() => baseUrl.replace(/\/$/, ''), [baseUrl]);
  const {
    runStatus, isResumePending, setRunStatus, runId, setRunId, currentStepIndex, setCurrentStepIndex,
    runLogEntries, clarifications, clarificationAnswers, setClarificationAnswer,
    deliverables, selectedArtifact, setSelectedArtifact, isArtifactExpanded,
    setIsArtifactExpanded, elapsedTime, completionPercentage,
    loadWorkflow, restartWorkflow, resumeWorkflow, openArtifact, resetWorkflow, getRunIdFromMessage,
    getStatusFromMessage, getStepIndexFromMessage
  } = useWorkflowUi({
    baseUrl,
    currentUserKid,
    workflowId: 'bug',
    steps: BUG_WORKFLOW,
    workflowRunToLoad,
    onStatusLoaded: (result) => {
      const details = getBugDetailsFromSpec(result.inputs?.spec);
      const nextRunId = String(result.runId ?? '').trim();
      if (details.workItemNumber) setWorkItemNumber(details.workItemNumber);
      if (details.prompt) setPrompt(details.prompt);
      if (nextRunId) setRunId(nextRunId);
      if (Array.isArray(result.logs)) {
        const completedIds = getCompletedWorkflowStepIds(result.logs);
        setStepStates(BUG_WORKFLOW.map((step) => completedIds.has(step.id) ? 'completed' : 'pending'));
      }
      onActiveBugChange({
        workItemNumber: details.workItemNumber || activeBugRef.current?.workItemNumber || workItemNumber,
        prompt: details.prompt || activeBugRef.current?.prompt || prompt,
        runId: nextRunId || activeBugRef.current?.runId,
        status: String(result.status ?? '').trim().toLowerCase() as ActiveBugDetails['status']
      });
    },
    onError: (error) => showErrorToast(error.message)
  });

  const canExecute = Boolean(workItemNumber.trim() || prompt.trim());
  const completedStageIds = getCompletedWorkflowStepIds(runLogEntries);
  const hasUnansweredClarifications = clarifications.some((question) => !clarificationAnswers[question.id]?.trim());
  const completedCount = completedStageIds.size || stepStates.filter((state) => state === 'completed').length;
  const currentStep = BUG_WORKFLOW[currentStepIndex];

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
    consoleEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [entries]);

  useEffect(() => {
    if (!['created', 'running', 'paused'].includes(runStatus)) return;
    workflowConsoleRef.current
      ?.querySelector<HTMLElement>('.workflow-step-row.is-active')
      ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [currentStepIndex, runStatus]);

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
      const returnedStatus = getStatusFromMessage(result.message || '');
      const returnedRunId = getRunIdFromMessage(result.message || '');
      const returnedStepIndex = getStepIndexFromMessage(result.message || '');
      if (returnedRunId) setRunId(returnedRunId);
      if (returnedStepIndex !== null) setCurrentStepIndex(returnedStepIndex);
      const nextStatus = returnedStatus || (stepIndex === BUG_WORKFLOW.length - 1 ? 'completed' : 'running');
      setRunStatus(nextStatus);
      onActiveBugChange({ workItemNumber, prompt, runId: returnedRunId || undefined, status: nextStatus });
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

  function startWorkflow(): void {
    if (!canExecute || runStatus === 'running' || runStatus === 'paused') return;
    setStepStates(BUG_WORKFLOW.map(() => 'pending'));
    resetWorkflow();
    onActiveBugChange({ workItemNumber, prompt, status: 'running' });
    setEntries([{ id: `created-${Date.now()}`, step: 'Control', message: `Bug workflow started for ${workItemNumber.trim() || 'prompt-only report'}.`, timestamp: timeNow(), level: 'info' }]);
    void executeStep(0, true);
  }

  return (
    <main ref={workflowConsoleRef} className="workflow-console bug-workflow-console">
      {Toast}
      <header className="workflow-console-header">        
        <div className="workflow-run-meta"><span className={`workflow-status-pill workflow-status-${runStatus}`}>{runStatus}</span><span className="workflow-run-id">{workItemNumber.trim() ? `bug · ${workItemNumber.trim()}` : runId.trim() && (runStatus === 'running' || runStatus === 'paused') ? 'active bug run' : 'no active bug'}</span>{runId.trim() && runStatus !== 'idle' ? <span className="workflow-run-id">run · {runId.trim()}</span> : null}<span className="workflow-run-metric">Progress {completionPercentage}%</span><span className="workflow-run-metric">Elapsed {elapsedTime}</span>{runStatus === 'failed' && runId.trim() ? <button type="button" className="workflow-failed-run-button" onClick={() => { void restartWorkflow(); }}>Resume failed run</button> : null}</div>
      </header>
      <div className="workflow-workspace bug-workspace">
        <section className="workflow-left-panel">
          <section className="workflow-input-strip bug-workflow-inputs" aria-label="Bug workflow inputs">
            <div><input value={workItemNumber} onChange={(event) => updateBug(event.target.value, prompt)} placeholder="BUG-204" aria-label="Work item number" /></div>
            <div className="bug-prompt-field"><textarea value={prompt} onChange={(event) => updateBug(workItemNumber, event.target.value)} placeholder="Describe observed behavior and expected result." rows={2} /></div>
            <div className="bug-workflow-actions"><button type="button" onClick={startWorkflow} disabled={!canExecute || runStatus === 'running' || runStatus === 'paused'}>{runStatus === 'running' ? 'Restart' : 'Start'}</button></div>
          </section>
          <div className="workflow-left-lower">
            <section className="workflow-steps-panel">
              <div className="workflow-panel-heading">
                <div><span className="workflow-section-kicker">Execution flow</span><h2>Bug stages</h2></div>
                <span className="workflow-progress-count">{completedCount} / {BUG_WORKFLOW.length} steps</span>
              </div>
              <div className="workflow-step-list">
                {BUG_WORKFLOW.map((step, index) => {
                  const state = completedStageIds.has(step.id) ? 'completed' : stepStates[index];
                  const active = index === currentStepIndex && (runStatus === 'created' || runStatus === 'running' || runStatus === 'paused');
                  const showGateActions = active && runStatus === 'paused' && !isResumePending && REVIEW_GATE_STEP_IDS.has(step.id);
                  const stepIcon = getWorkflowIcon(step.id, BUG_BRAIN_STEP_IDS, BUG_REVIEW_STEP_IDS);
                  return (
                    <div className={`workflow-step-row ${state === 'completed' ? 'is-complete' : ''} ${active ? 'is-active' : ''}`} key={step.id}>
                      <div className="workflow-step-marker">{state === 'completed' ? '✓' : <span className={stepIcon.className} title={stepIcon.label} aria-label={stepIcon.label}>{stepIcon.glyph}</span>}</div>
                      <div className="workflow-step-copy"><h3>{step.title}</h3><p>{step.detail}</p></div>
                      <div className="workflow-step-state">{active ? runStatus : state === 'completed' ? 'done' : 'queued'}</div>
                      {showGateActions ? (
                        <div className="workflow-paused-actions">
                          <button type="button" className="workflow-step-button" onClick={() => { void resumeWorkflow('approve'); }} disabled={hasUnansweredClarifications}>Approve</button>
                          <button type="button" className="workflow-step-button workflow-reject-action" onClick={() => { void resumeWorkflow('reject'); }}>Reject</button>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>
            <aside className="workflow-inspector">
              <section className="workflow-inspector-card workflow-deliverables-card">
                <div className="workflow-panel-heading">
                  <div><span className="workflow-section-kicker">Deliverables</span><h2>Run Artifacts</h2></div>
                  <span className="workflow-event-count">{deliverables.artifacts.length}</span>
                </div>
                <div className="workflow-event-list">
                  {deliverables.branchName || deliverables.pullRequestUrl || deliverables.artifacts.length ? (
                    <>
                      <div className="workflow-event">
                        <span className="workflow-event-dot" />
                        <div className="workflow-git-event-content">
                          <div className="workflow-event-meta"><strong></strong></div>
                          <p className="workflow-git-event-branch">Branch: {deliverables.branchName || 'Not available'}</p>
                          {deliverables.pullRequestUrl ? <a href={deliverables.pullRequestUrl} target="_blank" rel="noreferrer">  Pull request</a> : <p>  Pull request: Not available</p>}
                        </div>
                      </div>
                      <div className="workflow-event">
                        <span className="workflow-event-dot" />
                        <div>
                          <div className="workflow-event-meta"><strong></strong></div>
                          {deliverables.artifacts.length ? deliverables.artifacts.map((artifact) => (
                            <a
                              className="workflow-step-action"
                              key={artifact.path}
                              href={`${baseUrl.replace(/\/$/, '')}/api/workflows/build/artifact?path=${encodeURIComponent(artifact.path)}&workflow_id=bug&run_id=${encodeURIComponent(runId)}`}
                              onClick={(event) => { event.preventDefault(); void openArtifact(artifact); }}
                            >
                              {artifact.name}
                            </a>
                          )) : <p>No Markdown artifacts generated yet.</p>}
                        </div>
                      </div>
                    </>
                  ) : <p className="workflow-empty">Start a bug workflow to see artifacts.</p>}
                </div>
                {runStatus === 'paused' ? <WorkflowClarificationForm questions={clarifications} answers={clarificationAnswers} onAnswerChange={setClarificationAnswer} /> : null}
              </section>
            </aside>
          </div>
        </section>
        <section className="workflow-right-panel"><section className="workflow-restart-panel"><div className="workflow-restart-form"><input value={runId} onChange={(event) => setRunId(event.target.value)} placeholder="Run ID" aria-label="Workflow run ID" /><button type="button" onClick={() => { void loadWorkflow(); }} disabled={!runId.trim()}>Load workflow</button></div></section><section className="workflow-live-console" aria-label="Live bug workflow console"><div className="workflow-console-toolbar"><div><span className="workflow-section-kicker">Live output</span><h2>Bug Audit Trail</h2></div><div className="workflow-console-stream-state"><span className={`workflow-console-pulse ${runStatus === 'running' ? 'is-streaming' : ''}`} />{runStatus === 'running' ? 'streaming' : runStatus === 'paused' ? 'held' : 'standby'}<span className="workflow-console-separator" />{runLogEntries.length} events</div></div><div className="workflow-console-screen" role="log" aria-live="polite">{runLogEntries.length ? sortWorkflowLogEntries(runLogEntries).map((entry, index) => <div className="workflow-log-line" key={`${entry.timestamp || 'unknown'}-${entry.event || 'event'}-${index}`}><span className="workflow-log-time">{formatLogTimestamp(entry.timestamp)}</span><span className="workflow-log-prefix">{entry.type || 'event'}</span><span className="workflow-log-message">event={entry.event || 'unknown'} step_id={entry.stepId || 'none'} type={entry.type || 'unknown'}</span></div>) : <div className="workflow-console-placeholder">Workflow log entries will appear here.</div>}<div ref={consoleEndRef} /></div></section></section>
      </div>
      {selectedArtifact ? <div className="adapt-response-modal-overlay" role="presentation" onClick={() => setSelectedArtifact(null)}><div className={`adapt-response-modal${isArtifactExpanded ? ' is-expanded' : ''}`} role="dialog" aria-modal="true" aria-label={selectedArtifact.name} onClick={(event) => event.stopPropagation()}><div className="adapt-response-modal-header"><h3>{selectedArtifact.name}</h3><div className="adapt-response-modal-actions"><button type="button" className="artifact-expand-button" onClick={() => setIsArtifactExpanded((expanded) => !expanded)} aria-label={isArtifactExpanded ? 'Restore artifact size' : 'Expand artifact'} title={isArtifactExpanded ? 'Restore artifact size' : 'Expand artifact'}>{isArtifactExpanded ? '↙' : '↗'}</button><button type="button" className="prompt-modal-close" onClick={() => setSelectedArtifact(null)} aria-label="Close artifact">x</button></div></div><div className="adapt-response-modal-content"><MarkdownViewer content={selectedArtifact.markdown} /></div></div></div> : null}
    </main>
  );
}
