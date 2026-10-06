import { useEffect, useRef, useState } from 'react';
import { useToastService } from '../services/toast.service';
import MarkdownViewer from '../components/MarkdownViewer';
import WorkflowClarificationForm from '../components/WorkflowClarificationForm';
import { groupMarkdownArtifacts } from '../services/workflow-artifacts.service';
import {
  formatWorkflowLogTimestamp,
  getCompletedWorkflowStepIds,
  getWorkflowIcon,
  sortWorkflowLogEntries,
  useWorkflowUi
} from '../services/workflow-ui.service';

type QuickBuildMenuViewProps = {
  baseUrl: string;
  currentUserKid: string;
  storyNumber: string;
  storyInputError: string;
  activeStoryNumber: string;
  activeStoryPrompt: string;
  setStoryNumber: (value: string) => void;
  onStartStoryForDevelopment: (workItemNumber: string, prompt: string) => void;
  onWorkflowRunIdChange: (runId: string, status: string, storyNumber?: string) => void;
  workflowRunToLoad: string | null;
};

type ConsoleEntry = { id: string; step: string; message: string; timestamp: string; level: 'info' | 'error' };

const QUICK_FEATURE_STEPS = [
  { id: 'fetch-work-item-details', command: 'speckit.azure-devops.fetch', title: 'Fetch Work Item', detail: 'Retrieve the work item when a number is provided.' },
  { id: 'git-feature-before-quick-specify', command: 'speckit.git.feature', title: 'Create Feature Branch', detail: 'Create a branch for this user story.' },
  { id: 'git-commit-before-quick-specify', command: 'speckit.git.commit', title: 'Commit Before Specify', detail: 'Checkpoint the repository before specification.' },
  { id: 'azure-devops-sync-before-quick-specify', command: 'speckit.azure-devops.sync', title: 'Sync Work Item', detail: 'Move the work item to In Progress when supplied.' },
  { id: 'specify', command: 'speckit.specify', title: 'Business Design', detail: 'Define the user story and its acceptance criteria.' },
  { id: 'clarify', command: 'speckit.clarify', title: 'Clarify', detail: 'Resolve ambiguities and open questions in the user story.' },
  { id: 'review-spec', command: 'workflow.gate', title: 'Review Specification', detail: 'Review the specification and resolve open clarification questions.' },
  { id: 'git-commit-after-feature-specify', command: 'speckit.git.commit', title: 'Commit Specification', detail: 'Checkpoint the approved specification.' },
  { id: 'plan', command: 'speckit.plan', title: 'Technical Design', detail: 'Create a concise design and implementation plan.' },
  { id: 'git-commit-after-plan', command: 'speckit.git.commit', title: 'Commit Plan', detail: 'Checkpoint the implementation plan.' },
  { id: 'tasks', command: 'speckit.tasks', title: 'Tasks', detail: 'Create the tasks required to implement this user story.' },
  { id: 'analyze', command: 'speckit.analyze', title: 'Analyze', detail: 'Check consistency across the specification, plan, and tasks.' },
  { id: 'collect-implementation-blockers', command: 'shell', title: 'Collect Implementation Blockers', detail: 'Summarize incomplete prerequisite tasks for review.' },
  { id: 'review-gates', command: 'workflow.gate', title: 'Review Planning Blockers', detail: 'Review incomplete prerequisites and approve, revise, or stop before implementation.' },
  { id: 'implement', command: 'speckit.implement', title: 'Implement', detail: 'Execute the generated user story tasks.' },
  { id: 'git-commit-after-quick-implement', command: 'speckit.git.commit', title: 'Commit Implementation', detail: 'Checkpoint implementation changes.' },
  { id: 'converge', command: 'speckit.converge', title: 'Converge', detail: 'Verify the implementation against the user story.' },
  { id: 'test', command: 'speckit.spectest.plan', title: 'Test Plan', detail: 'Plan tests for the implementation.' },
  { id: 'git-commit-after-test', command: 'speckit.git.commit', title: 'Commit Test Plan', detail: 'Checkpoint the test plan.' },
  { id: 'review-before-pr-generate', command: 'workflow.gate', title: 'Review Before Pull Request', detail: 'Review implementation, convergence results, and the test plan.' },
  { id: 'git-pr-generate-after-review-assess', command: 'speckit.pr.generate', title: 'Generate Pull Request', detail: 'Generate pull request content for the completed user story.' }
] as const;

const STEP_ALIASES: Record<string, string> = {
  'fetch-work-item-details-run': 'fetch-work-item-details',
  'azure-devops-sync-before-quick-specify-run': 'azure-devops-sync-before-quick-specify'
};

const TOOL_STEP_IDS = new Set([
  'fetch-work-item-details',
  'git-feature-before-quick-specify',
  'git-commit-before-quick-specify',
  'azure-devops-sync-before-quick-specify',
  'git-commit-after-feature-specify',
  'git-commit-after-plan',
  'collect-implementation-blockers',
  'git-commit-after-quick-implement',
  'git-commit-after-test',
  'git-pr-generate-after-review-assess'
]);
const BRAIN_STEP_IDS = new Set(['specify', 'clarify', 'plan', 'tasks', 'analyze', 'implement', 'converge', 'test']);
const REVIEW_STEP_IDS = new Set(['review-spec', 'review-gates', 'review-before-pr-generate']);
const REVIEW_GATE_STEP_IDS = new Set(['review-spec', 'review-gates', 'review-before-pr-generate']);
const EDITABLE_PLAN_REVIEW_GATE_STEP_IDS = new Set(['review-gates']);

function parseFeatureRunInputs(spec: unknown): { workItemNumber: string; prompt: string } | null {
  const value = String(spec ?? '');
  const workItem = value.match(/(?:^|\|\s*)Work item:\s*([^|]*)/i);
  const prompt = value.match(/(?:^|\|\s*)(?:User story|Feature request|Bug report):\s*([\s\S]*)$/i);
  if (!workItem && !prompt) return null;
  const normalize = (item: string | undefined): string => {
    const result = item?.trim() ?? '';
    return /^not provided$/i.test(result) ? '' : result;
  };
  return { workItemNumber: normalize(workItem?.[1]), prompt: normalize(prompt?.[1]) };
}

const timeNow = () => new Date().toTimeString().slice(0, 8);

export default function QuickBuildMenuView({
  baseUrl,
  currentUserKid,
  storyNumber,
  storyInputError,
  activeStoryNumber,
  activeStoryPrompt,
  setStoryNumber,
  onStartStoryForDevelopment,
  onWorkflowRunIdChange,
  workflowRunToLoad
}: QuickBuildMenuViewProps) {
  const [specInput, setSpecInput] = useState('');
  const [planReviewFeedback, setPlanReviewFeedback] = useState('');
  const [entries, setEntries] = useState<ConsoleEntry[]>([]);
  const restoredRunInputsRef = useRef('');
  const { showErrorToast, Toast } = useToastService({ durationMs: 6000, className: 'security-toast' });
  const normalizedBaseUrl = baseUrl.replace(/\/$/, '');
  const {
    runStatus,
    isResumePending,
    runId,
    setRunId,
    currentStepIndex,
    runLogEntries,
    gateMessage,
    clarifications,
    clarificationAnswers,
    setClarificationAnswer,
    elapsedTime,
    completionPercentage,
    deliverables,
    selectedArtifact,
    setSelectedArtifact,
    isArtifactExpanded,
    setIsArtifactExpanded,
    loadWorkflow,
    resumeWorkflow,
    openArtifact,
    getRunIdFromMessage,
    getStatusFromMessage
  } = useWorkflowUi({
    baseUrl,
    currentUserKid,
    workflowId: 'quick-feature',
    steps: QUICK_FEATURE_STEPS,
    stepAliases: STEP_ALIASES,
    workflowRunToLoad,
    onStatusLoaded: (result) => {
      const requestedRunId = String(workflowRunToLoad ?? '').trim();
      const returnedRunId = String(result.runId ?? '').trim();
      if (!requestedRunId || requestedRunId !== returnedRunId || restoredRunInputsRef.current === requestedRunId) return;
      restoredRunInputsRef.current = requestedRunId;
      const inputs = parseFeatureRunInputs(result.inputs?.spec);
      if (!inputs) return;
      setStoryNumber(inputs.workItemNumber);
      setSpecInput(inputs.prompt);
    },
    onError: (error) => showErrorToast(error.message)
  });

  const completedStepIds = getCompletedWorkflowStepIds(runLogEntries);
  const artifactGroups = groupMarkdownArtifacts(deliverables.artifacts);
  const groupedArtifactCount = artifactGroups.reduce((count, group) => count + group.artifacts.length, 0);
  const hasUnansweredClarifications = clarifications.some((question) => !clarificationAnswers[question.id]?.trim());
  const isPlanReviewGateActive = runStatus === 'paused'
    && !isResumePending
    && EDITABLE_PLAN_REVIEW_GATE_STEP_IDS.has(QUICK_FEATURE_STEPS[currentStepIndex]?.id ?? '');

  useEffect(() => {
    restoredRunInputsRef.current = '';
  }, [workflowRunToLoad]);

  useEffect(() => {
    if ((!activeStoryNumber && !activeStoryPrompt) || runStatus !== 'idle' || workflowRunToLoad) return;
    const start = async () => {
      try {
        const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/start`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' },
          body: JSON.stringify({ workItemNumber: activeStoryNumber, prompt: activeStoryPrompt || specInput, workflow_id: 'quick-feature' })
        });
        const result = await response.json() as { ok: boolean; message?: string; error?: string; details?: string };
        if (!response.ok || !result.ok) throw new Error(result.error || result.details || `Request failed with status ${response.status}`);
        const message = result.message || 'User story workflow started.';
        setEntries([{ id: `created-${Date.now()}`, step: 'Control', message, timestamp: timeNow(), level: 'info' }]);
        const startedRunId = getRunIdFromMessage(message);
        const status = getStatusFromMessage(message) || 'running';
        if (startedRunId) {
          setRunId(startedRunId);
          onWorkflowRunIdChange(startedRunId, status, activeStoryNumber);
        }
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        setEntries([{ id: `error-${Date.now()}`, step: 'Control', message, timestamp: timeNow(), level: 'error' }]);
        showErrorToast(message);
      }
    };
    void start();
  }, [activeStoryNumber, activeStoryPrompt, workflowRunToLoad]);

  return (
    <main className="workflow-console bug-workflow-console">
      {Toast}
      <header className="workflow-console-header">
        <div className="workflow-run-meta">
          <span className={`workflow-status-pill workflow-status-${runStatus}`}>{runStatus}</span>
          <span className="workflow-run-id">{activeStoryNumber ? `user story · ${activeStoryNumber}` : activeStoryPrompt ? 'user story · prompt-only' : 'no active user story'}</span>
          {runId ? <span className="workflow-run-id">run · {runId}</span> : null}
          <span className="workflow-run-metric">Progress {completionPercentage}%</span>
          <span className="workflow-run-metric">Elapsed {elapsedTime}</span>
        </div>
      </header>
      {storyInputError ? <p className="error-text workflow-error">{storyInputError}</p> : null}
      <div className="workflow-workspace bug-workspace">
        <section className="workflow-left-panel">
          <section className="workflow-input-strip bug-workflow-inputs" aria-label="User story inputs">
            <div><input value={storyNumber} onChange={(event) => setStoryNumber(event.target.value)} placeholder="Work item number" aria-label="Work item number" /></div>
            <div className="bug-prompt-field"><textarea value={specInput || activeStoryPrompt} onChange={(event) => setSpecInput(event.target.value)} placeholder="Describe the user story and its acceptance criteria." rows={2} aria-label="User story description" /></div>
            <div className="bug-workflow-actions"><button type="button" onClick={() => onStartStoryForDevelopment(storyNumber, specInput || activeStoryPrompt)} disabled={!storyNumber.trim() && !(specInput || activeStoryPrompt).trim()}>Start</button></div>
          </section>
          <div className="workflow-left-lower">
            <section className="workflow-steps-panel">
              <div className="workflow-panel-heading">
                <div><span className="workflow-section-kicker">Short SDD flow</span><h2>User Story stages</h2></div>
                <span className="workflow-progress-count">{completedStepIds.size} / {QUICK_FEATURE_STEPS.length} steps</span>
              </div>
              <div className="workflow-step-list">
                {QUICK_FEATURE_STEPS.map((step, index) => {
                  const completed = completedStepIds.has(step.id);
                  const active = index === currentStepIndex && ['created', 'running', 'paused'].includes(runStatus);
                  const showGateActions = active && runStatus === 'paused' && !isResumePending && REVIEW_GATE_STEP_IDS.has(step.id);
                  const icon = getWorkflowIcon(step.id, BRAIN_STEP_IDS, REVIEW_STEP_IDS);
                  return (
                    <div className={`workflow-step-row ${completed ? 'is-complete' : ''} ${active ? 'is-active' : ''}`} key={step.id}>
                      <div className="workflow-step-marker">{completed ? '✓' : <span className={icon.className} title={icon.label} aria-label={icon.label}>{TOOL_STEP_IDS.has(step.id) ? '◆' : icon.glyph}</span>}</div>
                      <div className="workflow-step-copy"><h3>{step.title}</h3><p>{step.detail}</p></div>
                      <div className="workflow-step-state">{active ? runStatus : completed ? 'done' : 'queued'}</div>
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
                  <span className="workflow-event-count">{groupedArtifactCount}</span>
                </div>
                <div className="workflow-event-list">
                  {deliverables.branchName || deliverables.pullRequestUrl || groupedArtifactCount ? (
                    <>
                      <div className="workflow-event">
                        <span className="workflow-event-dot" />
                        <div className="workflow-git-event-content">
                          <div className="workflow-event-meta"><strong></strong></div>
                          <p className="workflow-git-event-branch">Branch: {deliverables.branchName || 'Not available'}</p>
                          {deliverables.pullRequestUrl ? <a href={deliverables.pullRequestUrl} target="_blank" rel="noreferrer">Pull request</a> : <p>Pull request: Not available</p>}
                        </div>
                      </div>
                      <div className="workflow-event">
                        <span className="workflow-event-dot" />
                        <div>
                          <div className="workflow-event-meta"><strong></strong></div>
                          {artifactGroups.length ? (
                            <div className="workflow-artifact-groups">
                              {artifactGroups.map((group) => (
                                <section className="workflow-artifact-group" key={group.title} aria-label={group.title}>
                                  <h3>{group.title}</h3>
                                  {group.artifacts.map((artifact) => (
                                    <a
                                      className="workflow-step-action"
                                      key={artifact.path}
                                      href={`${normalizedBaseUrl}/api/workflows/build/artifact?path=${encodeURIComponent(artifact.path)}&workflow_id=quick-feature&run_id=${encodeURIComponent(runId)}`}
                                      onClick={(event) => { event.preventDefault(); void openArtifact(artifact); }}
                                    >
                                      {artifact.name}
                                    </a>
                                  ))}
                                </section>
                              ))}
                            </div>
                          ) : <p>No Markdown artifacts generated yet.</p>}
                        </div>
                      </div>
                    </>
                  ) : <p className="workflow-empty">Start a user story to see artifacts.</p>}
                </div>
                {runStatus === 'paused' ? <WorkflowClarificationForm questions={clarifications} answers={clarificationAnswers} onAnswerChange={setClarificationAnswer} /> : null}
                {isPlanReviewGateActive ? (
                  <section className="workflow-review-feedback" aria-label="Planning review feedback">
                    <label htmlFor="user-story-plan-review-feedback">Feedback for specification or plan revision</label>
                    <textarea
                      id="user-story-plan-review-feedback"
                      value={planReviewFeedback}
                      onChange={(event) => setPlanReviewFeedback(event.target.value)}
                      maxLength={20000}
                      rows={4}
                      placeholder="Describe the changes needed in the specification or plan."
                    />
                    <button
                      type="button"
                      className="workflow-step-button"
                      onClick={() => { void resumeWorkflow('edit', planReviewFeedback); }}
                      disabled={!planReviewFeedback.trim() || hasUnansweredClarifications}
                    >
                      Request changes
                    </button>
                  </section>
                ) : null}
                {runStatus === 'paused' && gateMessage ? <pre className="workflow-gate-message">{gateMessage}</pre> : null}
              </section>
            </aside>
          </div>
        </section>
        <section className="workflow-right-panel">
          <section className="workflow-restart-panel">
            <div className="workflow-restart-form">
              <input value={runId} onChange={(event) => setRunId(event.target.value)} placeholder="Run ID" aria-label="User story workflow run ID" />
              <button type="button" onClick={() => { void loadWorkflow(); }} disabled={!runId.trim()}>Load workflow</button>
            </div>
          </section>
          <section className="workflow-live-console" aria-label="User story console">
            <div className="workflow-console-toolbar"><div><span className="workflow-section-kicker">Live output</span><h2>User Story Audit Trail</h2></div><div className="workflow-console-stream-state">{runStatus}</div></div>
            <div className="workflow-console-screen" role="log" aria-live="polite">
              {runLogEntries.length ? sortWorkflowLogEntries(runLogEntries).map((entry, index) => (
                <div className="workflow-log-line" key={`${entry.timestamp || 'unknown'}-${entry.event || 'event'}-${index}`}>
                  <span className="workflow-log-time">{formatWorkflowLogTimestamp(entry.timestamp)}</span>
                  <span className="workflow-log-prefix">{entry.type || 'event'}</span>
                  <span className="workflow-log-message">event={entry.event || 'unknown'} step_id={entry.stepId || 'none'} status={entry.status || 'unknown'}</span>
                </div>
              )) : entries.length ? entries.map((entry) => (
                <div className={`workflow-log-line ${entry.level === 'error' ? 'is-error' : ''}`} key={entry.id}>
                  <span className="workflow-log-time">{entry.timestamp}</span><span className="workflow-log-prefix">{entry.step}</span><span className="workflow-log-message">{entry.message}</span>
                </div>
              )) : <div className="workflow-console-placeholder">Start a user story to see workflow events.</div>}
            </div>
          </section>
        </section>
      </div>
      {selectedArtifact ? <div className="adapt-response-modal-overlay" role="presentation" onClick={() => setSelectedArtifact(null)}><div className={`adapt-response-modal${isArtifactExpanded ? ' is-expanded' : ''}`} role="dialog" aria-modal="true" aria-label={selectedArtifact.name} onClick={(event) => event.stopPropagation()}><div className="adapt-response-modal-header"><h3>{selectedArtifact.name}</h3><div className="adapt-response-modal-actions"><button type="button" className="artifact-expand-button" onClick={() => setIsArtifactExpanded((expanded) => !expanded)} aria-label={isArtifactExpanded ? 'Restore artifact size' : 'Expand artifact'} title={isArtifactExpanded ? 'Restore artifact size' : 'Expand artifact'}>{isArtifactExpanded ? '↙' : '↗'}</button><button type="button" className="prompt-modal-close" onClick={() => setSelectedArtifact(null)} aria-label="Close artifact">x</button></div></div><div className="adapt-response-modal-content"><MarkdownViewer content={selectedArtifact.markdown} /></div></div></div> : null}
    </main>
  );
}