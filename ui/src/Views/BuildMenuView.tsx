import { useEffect, useRef, useState } from 'react';
import { useToastService } from '../services/toast.service';
import MarkdownViewer from '../components/MarkdownViewer';
import WorkflowClarificationForm from '../components/WorkflowClarificationForm';
import { getCompletedWorkflowStepIds, formatWorkflowLogTimestamp, getWorkflowIcon, sortWorkflowLogEntries, useWorkflowUi } from '../services/workflow-ui.service';

const formatLogTimestamp = formatWorkflowLogTimestamp;

type ConsoleEntry = { id: string; step: string; message: string; timestamp: string; level: 'info' | 'error' };
type WorkflowArtifact = { name: string; path: string };
type WorkflowArtifactGroup = { title: string; artifacts: WorkflowArtifact[] };

const ARTIFACT_GROUP_TITLES = [
  'Business Design',
  'Technical Design',
  'Testing',
  'Implementation'
] as const;

function groupMarkdownArtifacts(artifacts: readonly WorkflowArtifact[]): WorkflowArtifactGroup[] {
  const groupedArtifacts = new Map<string, WorkflowArtifact[]>(ARTIFACT_GROUP_TITLES.map((title) => [title, []]));

  for (const artifact of artifacts) {
    const artifactPath = artifact.path.replace(/\\/g, '/');
    const fileName = artifactPath.split('/').pop()?.toLowerCase() || artifact.name.toLowerCase();

    const groupTitle = fileName === 'spec.md' || fileName === 'requirements.md'
      ? 'Business Design'
      : ['plan.md', 'research.md', 'data-model.md', 'tasks.md'].includes(fileName)
        ? 'Technical Design'
        : fileName === 'test-plan.md'
          ? 'Testing'
          : 'Implementation';
    groupedArtifacts.get(groupTitle)?.push(artifact);
  }

  return ARTIFACT_GROUP_TITLES.flatMap((title) => {
    const grouped = groupedArtifacts.get(title) ?? [];
    if (grouped.length === 0) return [];
    return [{
      title,
      artifacts: grouped.sort((left, right) => left.path.localeCompare(right.path, undefined, { numeric: true, sensitivity: 'base' }))
    }];
  });
}

type BuildMenuViewProps = {
  baseUrl: string;
  currentUserKid: string;
  storyNumber: string;
  storyInputError: string;
  activeStoryNumber: string;
  activeStoryPrompt: string;
  selectedFeature: { feature: string; fileName: string; path: string; createdAt: string; updatedAt: string } | null;
  specLoading: boolean;
  setStoryNumber: (value: string) => void;
  onStartStoryForDevelopment: (workItemNumber: string, prompt: string) => void;
  onWorkflowRunIdChange: (runId: string, status: string, storyNumber?: string) => void;
  workflowRunToLoad: string | null;
};

const FEATURE_WORKFLOW = [
  { id: 'fetch-work-item-details', command: 'speckit.azure-devops.fetch', title: 'Fetch Work Item Details', detail: 'Retrieve the Azure DevOps work item before specification when an ID is provided.' },
  { id: 'git-feature-before-feature-specify', command: 'speckit.git.feature', title: 'Create Feature Branch', detail: 'Create the Git feature branch for the feature workflow.' },
  { id: 'git-commit-before-feature-specify', command: 'speckit.git.commit', title: 'Commit Before Specify', detail: 'Commit the repository state before specification.' },
  { id: 'azure-devops-sync-before-feature-specify', command: 'speckit.azure-devops.sync', title: 'Sync Azure DevOps', detail: 'Move the work item into the appropriate Azure DevOps state.' },
  { id: 'specify', command: 'speckit.specify', title: 'Business Design', detail: 'Turn the feature intent into a tested specification.' },
  { id: 'clarify', command: 'speckit.clarify', title: 'Clarify', detail: 'Resolve ambiguities in the specification before planning.' },
  { id: 'review-spec', command: 'workflow.gate', title: 'Review Specification', detail: 'Review the generated spec before planning.' },
  { id: 'git-commit-after-feature-specify', command: 'speckit.git.commit', title: 'Commit Specification', detail: 'Commit the specification artifacts.' },
  { id: 'plan', command: 'speckit.plan', title: 'Technical Design', detail: 'Create the technical implementation plan.' },
  { id: 'checklist', command: 'speckit.checklist', title: 'Requirements Checklist', detail: 'Validate the specification requirements before task generation.' },
  { id: 'git-commit-after-plan', command: 'speckit.git.commit', title: 'Commit Plan', detail: 'Commit the plan artifacts.' },  
  { id: 'tasks', command: 'speckit.tasks', title: 'Tasks', detail: 'Break the plan into executable work items.' },
  { id: 'analyze', command: 'speckit.analyze', title: 'Analyze', detail: 'Check consistency across the spec, plan, and tasks.' },
  { id: 'collect-implementation-blockers', command: 'powershell', title: 'Collect Implementation Blockers', detail: 'Identify incomplete prerequisites before implementation.' },
  { id: 'review-gates', command: 'workflow.gate', title: 'Review Implementation Gates', detail: 'Review prerequisites that must be resolved before code implementation.' },
  { id: 're-review-plan-1', command: 'workflow.gate', title: 'Redesign - First Iteration', detail: 'Review the plan after the first requested revision.' },
  { id: 're-review-plan-2', command: 'workflow.gate', title: 'Redesign - Second Iteration', detail: 'Review the plan after the second requested revision (conditional).' },
  { id: 're-review-plan-3', command: 'workflow.gate', title: 'Redesign - Final Iteration', detail: 'Review the plan after the final allowed revision (conditional).' },
  { id: 'waive-unchecked-implementation-blockers', command: 'powershell', title: 'Waive Pending Blockers', detail: 'Waive unchecked prerequisite tasks and checklist items with a run-scoped audit note.' },
  { id: 'azure-devops-sync-after-tasks', command: 'speckit.azure-devops.sync', title: 'Sync Azure DevOps Tasks', detail: 'Create Azure DevOps tasks for each planned item.' },
  { id: 'implement', command: 'speckit.implement', title: 'Implement', detail: 'Apply the approved tasks to the codebase.' },
  { id: 'git-commit-after-implement', command: 'speckit.git.commit', title: 'Commit Implementation', detail: 'Commit the implementation artifacts.' },
  { id: 'converge', command: 'speckit.converge', title: 'Converge', detail: 'Verify implementation completeness against the artifacts.' },
  { id: 'test', command: 'speckit.spectest.plan', title: 'Test Plan', detail: 'Generate the test plan (and test cases) against the implemented spec.' },
  { id: 'git-commit-after-test', command: 'speckit.git.commit', title: 'Commit Test Plan', detail: 'Commit the testing artifacts.' },
  { id: 'review-before-pr-generate', command: 'workflow.gate', title: 'Review Before PR', detail: 'Review implementation and test results before generating the pull request.' },
  { id: 'git-pr-generate-after-review-assess', command: 'speckit.pr.generate', title: 'Generate PR', detail: 'Generate pull request content from the specification artifacts.' }
] as const;

const FEATURE_STEP_ID_ALIASES: Record<string, string> = {
  'fetch-work-item-details-run': 'fetch-work-item-details',
  'azure-devops-sync-before-feature-specify-run': 'azure-devops-sync-before-feature-specify',
  'azure-devops-sync-after-tasks-run': 'azure-devops-sync-after-tasks',
  'refine-if-needed': 'review-gates',
  'refine-if-needed-2': 're-review-plan-1',
  'refine-if-needed-3': 're-review-plan-2'
};

for (const iteration of [1, 2, 3]) {
  const reviewStepId = `re-review-plan-${iteration}`;
  for (const stepId of [
    `update-spec-${iteration}`,
    `re-plan-${iteration}`,
    `re-checklist-${iteration}`,
    `re-tasks-${iteration}`,
    `re-analyze-${iteration}`,
    `re-collect-implementation-blockers-${iteration}`
  ]) {
    FEATURE_STEP_ID_ALIASES[stepId] = reviewStepId;
  }
}

const REVIEW_GATE_STEP_IDS = new Set(['review-spec', 'review-gates', 're-review-plan-1', 're-review-plan-2', 're-review-plan-3', 'review-plan', 'review-before-pr-generate']);
const EDITABLE_PLAN_REVIEW_GATE_STEP_IDS = new Set(['review-gates', 're-review-plan-1', 're-review-plan-2']);

const timeNow = () => new Date().toTimeString().slice(0, 8);

function parseFeatureRunInputs(spec: unknown): { workItemNumber: string; prompt: string } | null {
  const value = String(spec ?? '');
  const workItemMatch = value.match(/(?:^|\|\s*)Work item:\s*([^|]*?)(?=\s*\|\s*Bug report:|$)/i);
  const promptMatch = value.match(/(?:^|\|\s*)Bug report:\s*([\s\S]*)$/i);
  if (!workItemMatch && !promptMatch) return null;

  const normalize = (input: string | undefined): string => {
    const normalized = input?.trim() ?? '';
    return /^not provided$/i.test(normalized) ? '' : normalized;
  };

  return {
    workItemNumber: normalize(workItemMatch?.[1]),
    prompt: normalize(promptMatch?.[1])
  };
}

const BUILD_BRAIN_STEP_IDS = new Set(['specify', 'clarify', 'plan', 'checklist', 'tasks', 'analyze', 'implement', 'converge']);
const BUILD_REVIEW_STEP_IDS = new Set(['review-spec', 'review-gates', 're-review-plan-1', 're-review-plan-2', 're-review-plan-3', 'review-plan', 'review-before-pr-generate']);

export default function BuildMenuView({ baseUrl, currentUserKid, storyNumber, storyInputError, activeStoryNumber, activeStoryPrompt, selectedFeature, specLoading, setStoryNumber, onStartStoryForDevelopment, onWorkflowRunIdChange, workflowRunToLoad }: BuildMenuViewProps) {
  const [specInput, setSpecInput] = useState('');
  const [planReviewFeedback, setPlanReviewFeedback] = useState('');
  const [entries, setEntries] = useState<ConsoleEntry[]>([]);
  const workflowConsoleRef = useRef<HTMLElement | null>(null);
  const consoleEndRef = useRef<HTMLDivElement | null>(null);
  const restoredRunInputsRef = useRef('');
  const { showErrorToast, Toast } = useToastService({ durationMs: 6000, className: 'security-toast' });
  const normalizedBaseUrl = baseUrl.replace(/\/$/, '');
  const {
    runStatus, isResumePending, setRunStatus, runId, setRunId, currentStepIndex, setCurrentStepIndex, gateMessage,
    runLogEntries, clarifications, clarificationAnswers, setClarificationAnswer,
    deliverables, selectedArtifact, setSelectedArtifact, isArtifactExpanded,
    setIsArtifactExpanded, elapsedTime, completionPercentage, completedStepCount,
    loadWorkflow, restartWorkflow, resumeWorkflow, openArtifact, resetWorkflow, getRunIdFromMessage,
    getStatusFromMessage, getStepIndexFromMessage
  } = useWorkflowUi({
    baseUrl,
    currentUserKid,
    workflowId: 'feature',
    steps: FEATURE_WORKFLOW,
    stepAliases: FEATURE_STEP_ID_ALIASES,
    workflowRunToLoad,
    onStatusLoaded: (result) => {
      const requestedRunId = String(workflowRunToLoad ?? '').trim();
      const returnedRunId = String(result.runId ?? '').trim();
      if (!requestedRunId || returnedRunId !== requestedRunId || restoredRunInputsRef.current === requestedRunId) return;
      restoredRunInputsRef.current = requestedRunId;
      const runInputs = parseFeatureRunInputs(result.inputs?.spec);
      if (!runInputs) return;
      setStoryNumber(runInputs.workItemNumber);
      setSpecInput(runInputs.prompt);
    },
    onError: (error) => showErrorToast(error.message)
  });

  const completedStageIds = getCompletedWorkflowStepIds(runLogEntries);
  const hasUnansweredClarifications = clarifications.some((question) => !clarificationAnswers[question.id]?.trim());
  const artifactGroups = groupMarkdownArtifacts(deliverables.artifacts);
  const markdownArtifactCount = artifactGroups.reduce((count, group) => count + group.artifacts.length, 0);
  const isPlanReviewGateActive = runStatus === 'paused' && !isResumePending && EDITABLE_PLAN_REVIEW_GATE_STEP_IDS.has(FEATURE_WORKFLOW[currentStepIndex]?.id ?? '');

  useEffect(() => {
    if ((activeStoryNumber || activeStoryPrompt) && !workflowRunToLoad) {
      setSpecInput((previous) => previous.trim() || activeStoryPrompt);
      resetWorkflow();
      setEntries([{ id: `created-${Date.now()}`, step: 'Control', message: `Feature workflow started for ${activeStoryNumber}.`, timestamp: timeNow(), level: 'info' }]);
    }
  }, [activeStoryNumber, activeStoryPrompt, workflowRunToLoad]);

  useEffect(() => {
    restoredRunInputsRef.current = '';
  }, [workflowRunToLoad]);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [entries]);

  useEffect(() => {
    if (!['created', 'running', 'paused'].includes(runStatus)) return;
    workflowConsoleRef.current
      ?.querySelector<HTMLElement>('.workflow-step-row.is-active')
      ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [currentStepIndex, runStatus]);

  function addEntry(step: string, message: string, level: 'info' | 'error' = 'info'): void {
    setEntries((previous) => [...previous, { id: `${step}-${Date.now()}`, step, message, timestamp: timeNow(), level }]);
  }

  useEffect(() => {
    if ((!activeStoryNumber && !activeStoryPrompt) || runStatus !== 'idle' || workflowRunToLoad) return;
    const start = async () => {
      try {
        const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/start`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' },
          body: JSON.stringify({ workItemNumber: activeStoryNumber, prompt: activeStoryPrompt || specInput, workflow_id: 'feature' })
        });
        const result = await response.json() as { ok: boolean; message?: string; error?: string; details?: string };
        if (!response.ok || !result.ok) throw new Error(result.error || result.details || `Request failed with status ${response.status}`);
        addEntry('Control', result.message || 'speckit.specify started.');
        const id = getRunIdFromMessage(result.message || '');
        if (id) {
          setRunId(id);
          onWorkflowRunIdChange(id, getStatusFromMessage(result.message || '') || 'running');
        }
        setRunStatus(getStatusFromMessage(result.message || '') || 'running');
        const step = getStepIndexFromMessage(result.message || '');
        if (step !== null) setCurrentStepIndex(step);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        addEntry('Control', message, 'error');
        showErrorToast(message);
        setRunStatus('failed');
      }
    };
    void start();
  }, [activeStoryNumber, activeStoryPrompt, workflowRunToLoad]);
  return (
    <main ref={workflowConsoleRef} className="workflow-console bug-workflow-console">
      {Toast}
      <header className="workflow-console-header">
        <div className="workflow-run-meta"><span className={`workflow-status-pill workflow-status-${runStatus}`}>{runStatus}</span><span className="workflow-run-id">{activeStoryNumber ? `build · ${activeStoryNumber}` : activeStoryPrompt ? 'prompt-only build' : 'no active build'}</span>{runId.trim() && runStatus !== 'idle' ? <span className="workflow-run-id">run · {runId.trim()}</span> : null}<span className="workflow-run-metric">Progress {completionPercentage}%</span><span className="workflow-run-metric">Elapsed {elapsedTime}</span>{runStatus === 'failed' && runId.trim() ? <button type="button" className="workflow-failed-run-button" onClick={() => { void restartWorkflow(); }}>Resume failed run</button> : null}</div>
      </header>
      {storyInputError ? <p className="error-text workflow-error">{storyInputError}</p> : null}
      <div className="workflow-workspace bug-workspace">
        <section className="workflow-left-panel">
          <section className="workflow-input-strip bug-workflow-inputs" aria-label="Build workflow inputs">
            <div><input value={storyNumber} onChange={(event) => setStoryNumber(event.target.value)} placeholder="FEATURE-204" aria-label="Feature number" /></div>
            <div className="bug-prompt-field"><textarea value={specInput} onChange={(event) => setSpecInput(event.target.value)} placeholder="Describe what you want to build." rows={2} /></div>
            <div className="bug-workflow-actions"><button type="button" onClick={() => onStartStoryForDevelopment(storyNumber, specInput)} disabled={!storyNumber.trim() && !specInput.trim()}>Start</button></div>
          </section>
          {selectedFeature || specLoading ? <p className="workflow-context-note workflow-context-note-inline">{selectedFeature ? `Selected spec · ${selectedFeature.feature}` : 'Loading project context...'}</p> : null}
          <div className="workflow-left-lower">
            <section className="workflow-steps-panel">
              <div className="workflow-panel-heading">
                <div><span className="workflow-section-kicker">Execution flow</span><h2>Build stages</h2></div>
                <span className="workflow-progress-count">{completedStepCount} / {FEATURE_WORKFLOW.length} steps</span>
              </div>
              <div className="workflow-step-list">
                {FEATURE_WORKFLOW.map((step, index) => {
                  const state = completedStageIds.has(step.id) ? 'completed' : 'pending';
                  const active = index === currentStepIndex && (runStatus === 'created' || runStatus === 'running' || runStatus === 'paused');
                  const showGateActions = active && runStatus === 'paused' && !isResumePending && REVIEW_GATE_STEP_IDS.has(step.id);
                  const stepIcon = getWorkflowIcon(step.id, BUILD_BRAIN_STEP_IDS, BUILD_REVIEW_STEP_IDS);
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
                  <span className="workflow-event-count">{markdownArtifactCount}</span>
                </div>
                <div className="workflow-event-list">
                  {deliverables.branchName || deliverables.pullRequestUrl || markdownArtifactCount ? (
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
                          {artifactGroups.length ? (
                            <div className="workflow-artifact-groups">
                              {artifactGroups.map((group) => (
                                <section className="workflow-artifact-group" key={group.title} aria-label={group.title}>
                                  <h3>{group.title}</h3>
                                  {group.artifacts.map((item) => (
                                    <a
                                      className="workflow-step-action"
                                      href={`${normalizedBaseUrl}/api/workflows/build/artifact?path=${encodeURIComponent(item.path)}&workflow_id=feature`}
                                      key={item.path}
                                      onClick={(event) => { event.preventDefault(); void openArtifact(item); }}
                                    >
                                      {item.name}
                                    </a>
                                  ))}
                                </section>
                              ))}
                            </div>
                          ) : <p>No Markdown artifacts generated yet.</p>}
                        </div>
                      </div>
                    </>
                  ) : <p className="workflow-empty">Start a build to see artifacts.</p>}
                </div>
                {runStatus === 'paused' ? <WorkflowClarificationForm questions={clarifications} answers={clarificationAnswers} onAnswerChange={setClarificationAnswer} /> : null}
                {isPlanReviewGateActive ? (
                  <section className="workflow-review-feedback" aria-label="Plan review feedback">
                    <label htmlFor="workflow-plan-review-feedback">Feedback for plan revision</label>
                    <textarea
                      id="workflow-plan-review-feedback"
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
        <section className="workflow-right-panel"><section className="workflow-restart-panel"><div className="workflow-restart-form"><input value={runId} onChange={(event) => setRunId(event.target.value)} placeholder="Run ID" aria-label="Workflow run ID" /><button type="button" onClick={() => { void loadWorkflow(); }} disabled={!runId.trim()}>Load workflow</button></div></section><section className="workflow-live-console" aria-label="Live build workflow console"><div className="workflow-console-toolbar"><div><span className="workflow-section-kicker">Live output</span><h2>Build console</h2></div><div className="workflow-console-stream-state"><span className={`workflow-console-pulse ${runStatus === 'running' ? 'is-streaming' : ''}`} />{runStatus === 'running' ? 'streaming' : runStatus === 'paused' ? 'held' : 'standby'}<span className="workflow-console-separator" />{runLogEntries.length} events</div></div><div className="workflow-console-screen" role="log" aria-live="polite">{runLogEntries.length ? sortWorkflowLogEntries(runLogEntries).map((entry, index) => <div className="workflow-log-line" key={`${entry.timestamp || 'unknown'}-${entry.event || 'event'}-${index}`}><span className="workflow-log-time">{formatLogTimestamp(entry.timestamp)}</span><span className="workflow-log-prefix">{entry.type || 'event'}</span><span className="workflow-log-message">event={entry.event || 'unknown'} step_id={entry.stepId || 'none'} type={entry.type || 'unknown'}</span></div>) : <div className="workflow-console-placeholder">Workflow log entries will appear here.</div>}<div ref={consoleEndRef} /></div></section></section>
      </div>
      {selectedArtifact ? <div className="adapt-response-modal-overlay" role="presentation" onClick={() => setSelectedArtifact(null)}><div className={`adapt-response-modal${isArtifactExpanded ? ' is-expanded' : ''}`} role="dialog" aria-modal="true" aria-label={selectedArtifact.name} onClick={(event) => event.stopPropagation()}><div className="adapt-response-modal-header"><h3>{selectedArtifact.name}</h3><div className="adapt-response-modal-actions"><button type="button" className="artifact-expand-button" onClick={() => setIsArtifactExpanded((expanded) => !expanded)} aria-label={isArtifactExpanded ? 'Restore artifact size' : 'Expand artifact'} title={isArtifactExpanded ? 'Restore artifact size' : 'Expand artifact'}>{isArtifactExpanded ? '↙' : '↗'}</button><button type="button" className="prompt-modal-close" onClick={() => setSelectedArtifact(null)} aria-label="Close artifact">x</button></div></div><div className="adapt-response-modal-content"><MarkdownViewer content={selectedArtifact.markdown} /></div></div></div> : null}
    </main>
  );
}
