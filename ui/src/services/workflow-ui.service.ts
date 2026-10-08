import { useEffect, useMemo, useRef, useState } from 'react';

type RunStatus = 'idle' | 'created' | 'running' | 'paused' | 'completed' | 'failed' | 'aborted';
type WorkflowLogEntry = { event: string | null; stepId: string | null; type: string | null; status: string | null; timestamp: string | null };
type WorkflowArtifact = { name: string; path: string };
export type WorkflowClarification = { id: string; artifactPath: string; artifactName: string; question: string; prompt?: string };
type WorkflowDeliverables = { branchName: string | null; pullRequestUrl: string | null; artifacts: WorkflowArtifact[] };
type WorkflowStep = { id: string };
type WorkflowStatusPayload = {
  ok: boolean;
  runId?: unknown;
  workflowId?: unknown;
  status?: unknown;
  currentStepId?: unknown;
  gateMessage?: unknown;
  inputs?: { spec?: unknown };
  clarifications?: WorkflowClarification[];
  logs?: WorkflowLogEntry[];
  deliverables?: WorkflowDeliverables;
  error?: string;
};

type WorkflowUiOptions = {
  baseUrl: string;
  currentUserKid: string;
  workflowId: string;
  steps: readonly WorkflowStep[];
  stepAliases?: Readonly<Record<string, string>>;
  workflowRunToLoad: string | null;
  onStatusLoaded?: (result: WorkflowStatusPayload) => void;
  onError?: (error: Error) => void;
};

const TERMINAL_RUN_STATUSES = new Set<RunStatus>(['completed', 'failed', 'aborted']);
const EMPTY_DELIVERABLES: WorkflowDeliverables = { branchName: null, pullRequestUrl: null, artifacts: [] };

function formatDuration(milliseconds: number): string {
  const elapsedSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const hours = Math.floor(elapsedSeconds / 3600);
  const minutes = Math.floor((elapsedSeconds % 3600) / 60);
  const seconds = elapsedSeconds % 60;
  return [hours, minutes, seconds].map((value) => String(value).padStart(2, '0')).join(':');
}

function formatLogElapsedTime(entries: WorkflowLogEntry[]): string {
  const timestamps = entries.map((entry) => Date.parse(entry.timestamp || '')).filter(Number.isFinite);
  if (timestamps.length < 2) return '00:00:00';
  return formatDuration(Math.max(...timestamps) - Math.min(...timestamps));
}

function getRunStartTime(entries: WorkflowLogEntry[]): number | null {
  const timestamps = entries.map((entry) => Date.parse(entry.timestamp || '')).filter(Number.isFinite);
  return timestamps.length > 0 ? Math.min(...timestamps) : null;
}

function normalizeStatus(value: unknown): RunStatus {
  const status = String(value ?? '').trim().toLowerCase();
  return ['created', 'running', 'paused', 'completed', 'failed', 'aborted'].includes(status)
    ? status as RunStatus
    : 'idle';
}

function normalizePullRequestUrl(value: string | null): string | null {
  if (!value) return value;
  try {
    const url = new URL(value);
    const sourceRef = url.searchParams.get('sourceRef');
    if (!sourceRef) return value;
    const normalizedSourceRef = sourceRef.replace(/^(?:refs\/heads\/)+/i, '');
    if (normalizedSourceRef === sourceRef) return value;
    url.searchParams.set('sourceRef', normalizedSourceRef);
    return url.toString();
  } catch {
    return value;
  }
}

function getStatusFromMessage(message: string): RunStatus | null {
  try {
    const result = JSON.parse(message) as { status?: unknown };
    const status = normalizeStatus(result.status);
    return status === 'idle' ? null : status;
  } catch {
    return null;
  }
}

function getRunIdFromMessage(message: string): string | null {
  try {
    const result = JSON.parse(message) as { runId?: unknown; run_id?: unknown };
    const value = String(result.runId ?? result.run_id ?? '').trim();
    return value || null;
  } catch {
    return null;
  }
}

function getWorkflowStepIndex(stepId: string, steps: readonly WorkflowStep[], stepAliases: Readonly<Record<string, string>> = {}): number | null {
  const normalizedStepId = stepId.trim().toLowerCase();
  const visibleStepId = (stepAliases[normalizedStepId] || normalizedStepId).toLowerCase();
  const index = steps.findIndex((step) => step.id.toLowerCase() === visibleStepId);
  return index >= 0 ? index : null;
}

function getStepIndexFromMessage(message: string, steps: readonly WorkflowStep[], stepAliases: Readonly<Record<string, string>> = {}): number | null {
  try {
    const result = JSON.parse(message) as { currentStepId?: unknown; current_step_id?: unknown };
    const stepId = String(result.currentStepId ?? result.current_step_id ?? '').trim().toLowerCase();
    return getWorkflowStepIndex(stepId, steps, stepAliases);
  } catch {
    return null;
  }
}

export function formatWorkflowLogTimestamp(timestamp: string | null): string {
  if (!timestamp) return '--:--:--';
  const date = new Date(timestamp);
  return Number.isNaN(date.getTime()) ? timestamp : date.toLocaleString();
}

export function sortWorkflowLogEntries(entries: WorkflowLogEntry[]): WorkflowLogEntry[] {
  return [...entries].sort((left, right) => {
    const leftTimestamp = Date.parse(left.timestamp || '') || 0;
    const rightTimestamp = Date.parse(right.timestamp || '') || 0;
    return rightTimestamp - leftTimestamp;
  });
}

export function getCompletedWorkflowStepIds(entries: WorkflowLogEntry[]): Set<string> {
  return new Set(entries
    .filter((entry) => String(entry.event ?? '').trim().toLowerCase() === 'step_completed' && String(entry.status ?? '').trim().toLowerCase() === 'completed')
    .map((entry) => String(entry.stepId ?? '').trim().toLowerCase())
    .filter(Boolean));
}

export function getWorkflowIcon(
  stepId: string,
  brainStepIds: ReadonlySet<string>,
  reviewStepIds: ReadonlySet<string>,
  toolStepPrefixes: readonly string[] = ['git-', 'azure-devops', 'pr-generate']
): { glyph: string; className: string; label: string } {
  const normalizedStepId = stepId.toLowerCase();
  if (brainStepIds.has(normalizedStepId)) {
    return { glyph: '✦', className: 'workflow-step-icon workflow-step-icon-brain', label: 'brain' };
  }

  if (reviewStepIds.has(normalizedStepId)) {
    return { glyph: '◍', className: 'workflow-step-icon workflow-step-icon-review', label: 'review' };
  }

  if (toolStepPrefixes.some((prefix) => normalizedStepId.startsWith(prefix))) {
    return { glyph: '◆', className: 'workflow-step-icon workflow-step-icon-tool', label: 'tool' };
  }

  return { glyph: '•', className: 'workflow-step-icon', label: 'step' };
}

export function useWorkflowUi({ baseUrl, currentUserKid, workflowId, steps, stepAliases, workflowRunToLoad, onStatusLoaded, onError }: WorkflowUiOptions) {
  const [runStatus, setRunStatus] = useState<RunStatus>('idle');
  const [runId, setRunId] = useState('');
  const [resumePendingRunId, setResumePendingRunId] = useState('');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [gateMessage, setGateMessage] = useState('');
  const [clockNow, setClockNow] = useState(() => Date.now());
  const [runLogEntries, setRunLogEntries] = useState<WorkflowLogEntry[]>([]);
  const [clarifications, setClarifications] = useState<WorkflowClarification[]>([]);
  const [clarificationAnswers, setClarificationAnswers] = useState<Record<string, string>>({});
  const [deliverables, setDeliverables] = useState<WorkflowDeliverables>(EMPTY_DELIVERABLES);
  const [selectedArtifact, setSelectedArtifact] = useState<{ name: string; markdown: string } | null>(null);
  const [isArtifactExpanded, setIsArtifactExpanded] = useState(false);
  const normalizedBaseUrl = useMemo(() => baseUrl.replace(/\/$/, ''), [baseUrl]);
  const onStatusLoadedRef = useRef(onStatusLoaded);
  const onErrorRef = useRef(onError);
  const resumePendingRef = useRef<{ runId: string; stepId: string } | null>(null);
  const statusRefreshEpochRef = useRef(0);
  onStatusLoadedRef.current = onStatusLoaded;
  onErrorRef.current = onError;

  const runStartTime = getRunStartTime(runLogEntries);
  const elapsedTime = ['created', 'running'].includes(runStatus) && runStartTime !== null
    ? formatDuration(Math.max(0, clockNow - runStartTime))
    : formatLogElapsedTime(runLogEntries);

  async function refreshStatus(id: string): Promise<void> {
    const requestEpoch = statusRefreshEpochRef.current;
    const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/status`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' },
      body: JSON.stringify({ runId: id, workflow_id: workflowId })
    });
    const result = await response.json() as WorkflowStatusPayload;
    if (!response.ok || !result.ok) throw new Error(result.error || `Request failed with status ${response.status}`);
    if (requestEpoch !== statusRefreshEpochRef.current) return;
    const returnedWorkflowId = String(result.workflowId ?? '').trim().toLowerCase();
    if (returnedWorkflowId && returnedWorkflowId !== workflowId.toLowerCase()) {
      throw new Error(`This view can only load '${workflowId}' workflows; run '${id}' belongs to '${returnedWorkflowId}'.`);
    }
    const status = normalizeStatus(result.status);
    const index = getWorkflowStepIndex(String(result.currentStepId ?? ''), steps, stepAliases);
    const pendingResume = resumePendingRef.current;
    if (pendingResume?.runId === id) {
      const stillAtPausedGate = status === 'paused'
        && (index === null || steps[index].id === pendingResume.stepId);
      if (stillAtPausedGate) return;
      statusRefreshEpochRef.current += 1;
      resumePendingRef.current = null;
      setResumePendingRunId('');
    }
    setRunStatus(status);
    setGateMessage(typeof result.gateMessage === 'string' ? result.gateMessage : '');
    setRunLogEntries(Array.isArray(result.logs) ? result.logs : []);
    const nextClarifications = Array.isArray(result.clarifications) ? result.clarifications : [];
    setClarifications(nextClarifications);
    const clarificationIds = new Set(nextClarifications.map((question) => question.id));
    setClarificationAnswers((previous) => Object.fromEntries(
      Object.entries(previous).filter(([questionId]) => clarificationIds.has(questionId))
    ));
    if (result.deliverables) {
      setDeliverables({
        ...result.deliverables,
        pullRequestUrl: normalizePullRequestUrl(result.deliverables.pullRequestUrl)
      });
    }
    if (index !== null) setCurrentStepIndex(index);
    onStatusLoadedRef.current?.(result);
  }

  async function loadWorkflow(requestedRunId = runId): Promise<void> {
    const normalizedRunId = requestedRunId.trim();
    if (!normalizedRunId) return;
    statusRefreshEpochRef.current += 1;
    if (resumePendingRef.current && resumePendingRef.current.runId !== normalizedRunId) {
      resumePendingRef.current = null;
      setResumePendingRunId('');
    }
    try {
      await refreshStatus(normalizedRunId);
    } catch (error) {
      onErrorRef.current?.(error instanceof Error ? error : new Error(String(error)));
    }
  }

  async function resumeWorkflow(verdict: 'approve' | 'edit' | 'reject', reviewFeedback = ''): Promise<void> {
    const normalizedRunId = runId.trim();
    if (!normalizedRunId || runStatus !== 'paused' || resumePendingRef.current?.runId === normalizedRunId) return;
    const normalizedFeedback = reviewFeedback.trim();
    if (verdict === 'edit' && !normalizedFeedback) {
      onErrorRef.current?.(new Error('Enter feedback before requesting plan changes.'));
      return;
    }
    if (normalizedFeedback.length > 20000) {
      onErrorRef.current?.(new Error('Plan review feedback must be 20,000 characters or fewer.'));
      return;
    }
    const answers = clarifications
      .map((question) => ({ questionId: question.id, answer: clarificationAnswers[question.id] || '' }))
      .filter((item) => item.answer.trim());
    if (verdict === 'approve' && clarifications.some((question) => !clarificationAnswers[question.id]?.trim())) {
      onErrorRef.current?.(new Error('Answer every open clarification question before approving this review.'));
      return;
    }
    const submittedStepId = steps[currentStepIndex]?.id || '';
    statusRefreshEpochRef.current += 1;
    resumePendingRef.current = { runId: normalizedRunId, stepId: submittedStepId };
    setResumePendingRunId(normalizedRunId);
    setRunStatus('running');
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/resume`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' },
        body: JSON.stringify({
          runId: normalizedRunId,
          option: verdict,
          workflow_id: workflowId,
          clarificationAnswers: answers,
          ...(verdict === 'edit' ? { reviewFeedback: normalizedFeedback } : {})
        })
      });
      const result = await response.json() as { ok: boolean; message?: string; error?: string; details?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || result.details || `Request failed with status ${response.status}`);
      const status = getStatusFromMessage(result.message || '');
      const index = getStepIndexFromMessage(result.message || '', steps);
      const advancedToAnotherStep = index !== null && steps[index]?.id !== submittedStepId;
      if (status && (status !== 'paused' || advancedToAnotherStep)) {
        statusRefreshEpochRef.current += 1;
        setRunStatus(status);
        resumePendingRef.current = null;
        setResumePendingRunId('');
      }
      if (index !== null) setCurrentStepIndex(index);
    } catch (error) {
      statusRefreshEpochRef.current += 1;
      resumePendingRef.current = null;
      setResumePendingRunId('');
      setRunStatus('paused');
      onErrorRef.current?.(error instanceof Error ? error : new Error(String(error)));
    }
  }

  async function restartWorkflow(): Promise<void> {
    const normalizedRunId = runId.trim();
    if (!normalizedRunId || runStatus !== 'failed') return;
    setRunStatus('running');
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/restart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' },
        body: JSON.stringify({ runId: normalizedRunId, workflow_id: workflowId })
      });
      const result = await response.json() as { ok: boolean; message?: string; error?: string; details?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || result.details || `Request failed with status ${response.status}`);
      const status = getStatusFromMessage(result.message || '');
      const index = getStepIndexFromMessage(result.message || '', steps);
      if (status) setRunStatus(status);
      if (index !== null) setCurrentStepIndex(index);
    } catch (error) {
      setRunStatus('failed');
      onErrorRef.current?.(error instanceof Error ? error : new Error(String(error)));
    }
  }

  async function openArtifact(artifact: WorkflowArtifact): Promise<void> {
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/artifact?path=${encodeURIComponent(artifact.path)}&workflow_id=${workflowId}&run_id=${encodeURIComponent(runId)}`, {
        headers: { 'x-user-kid': currentUserKid || 'system-user' }
      });
      const result = await response.json() as { ok: boolean; name?: string; markdown?: string; error?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || 'Failed to load artifact.');
      setSelectedArtifact({ name: result.name || artifact.name, markdown: result.markdown || '' });
      setIsArtifactExpanded(false);
    } catch (error) {
      onErrorRef.current?.(error instanceof Error ? error : new Error(String(error)));
    }
  }

  function resetWorkflow(): void {
    statusRefreshEpochRef.current += 1;
    resumePendingRef.current = null;
    setResumePendingRunId('');
    setRunStatus('idle');
    setRunId('');
    setCurrentStepIndex(0);
    setGateMessage('');
    setClockNow(Date.now());
    setRunLogEntries([]);
    setDeliverables(EMPTY_DELIVERABLES);
    setSelectedArtifact(null);
    setIsArtifactExpanded(false);
  }

  useEffect(() => {
    if (!['created', 'running'].includes(runStatus) || runLogEntries.length === 0) return;
    const intervalId = window.setInterval(() => setClockNow(Date.now()), 1000);
    return () => window.clearInterval(intervalId);
  }, [runLogEntries.length, runStatus]);

  useEffect(() => {
    const isActive = ['created', 'running', 'paused'].includes(runStatus);
    const isTerminal = TERMINAL_RUN_STATUSES.has(runStatus);
    if (!runId || (!isActive && !isTerminal)) return;
    let disposed = false;
    const poll = async () => {
      try {
        if (!disposed) await refreshStatus(runId);
      } catch {
        // Retain the displayed state while a polling request is temporarily unavailable.
      }
    };
    const initialPoll = window.setTimeout(() => { void poll(); }, isTerminal ? 1000 : 0);
    if (isTerminal) return () => { disposed = true; window.clearTimeout(initialPoll); };
    const intervalId = window.setInterval(() => { void poll(); }, 5000);
    return () => { disposed = true; window.clearTimeout(initialPoll); window.clearInterval(intervalId); };
  }, [runId, runStatus, normalizedBaseUrl, currentUserKid, workflowId]);

  useEffect(() => {
    if (!workflowRunToLoad) return;
    setRunId(workflowRunToLoad);
    void loadWorkflow(workflowRunToLoad);
  }, [workflowRunToLoad]);

  const sortedLogEntries = sortWorkflowLogEntries(runLogEntries);
  const completedStepIds = getCompletedWorkflowStepIds(runLogEntries);
  const completedStepCount = steps.filter((step) => completedStepIds.has(step.id.toLowerCase())).length;
  const completionPercentage = steps.length > 0
    ? Math.min(100, Math.round((completedStepCount / steps.length) * 100))
    : 0;

  return {
    runStatus,
    isResumePending: resumePendingRunId === runId && Boolean(runId),
    setRunStatus,
    runId,
    setRunId,
    currentStepIndex,
    setCurrentStepIndex,
    gateMessage,
    clockNow,
    setClockNow,
    runLogEntries,
    setRunLogEntries,
    clarifications,
    clarificationAnswers,
    setClarificationAnswer: (questionId: string, answer: string) => {
      setClarificationAnswers((previous) => ({ ...previous, [questionId]: answer }));
    },
    deliverables,
    selectedArtifact,
    setSelectedArtifact,
    isArtifactExpanded,
    setIsArtifactExpanded,
    elapsedTime,
    completionPercentage,
    completedStepCount,
    sortedLogEntries,
    refreshStatus,
    loadWorkflow,
    restartWorkflow,
    resumeWorkflow,
    openArtifact,
    resetWorkflow,
    getRunIdFromMessage,
    getStatusFromMessage,
    getStepIndexFromMessage: (message: string) => getStepIndexFromMessage(message, steps, stepAliases)
  };
}

export type { RunStatus, WorkflowArtifact, WorkflowDeliverables, WorkflowLogEntry, WorkflowStatusPayload };
export { TERMINAL_RUN_STATUSES };
