import { useCallback, useEffect, useRef, useState } from 'react';
import { useAvailableHeight } from '../hooks/useAvailableHeight';

type HistoryMenuViewProps = {
  baseUrl: string;
  currentUserKid: string;
  onWorkflowKilled: (runId: string, workflowId: string) => void;
  onWorkflowLoaded: (run: Pick<WorkflowRunDetails, 'runId' | 'workflowId' | 'status' | 'inputs'>) => void;
};
type WorkflowHistoryCount = { ok: boolean; totalCount: number; statusCounts: Record<string, number>; error?: string };
type RecentWorkflowRun = { runId: string; status: string; workflowId: string; startDate: string | null; lastUpdatedOn: string | null; inputs?: { spec?: string | null } };
type RecentWorkflowRunsResponse = { ok: boolean; limit: number; runs: RecentWorkflowRun[]; error?: string };
type WorkflowLogEntry = { event: string | null; stepId: string | null; type: string | null; status: string | null; timestamp: string | null };
type WorkflowRunDetails = { ok: boolean; runId: string; workflowId: string; status: string; inputs?: { spec?: string | null }; startDate: string | null; lastUpdatedOn: string | null; currentStepId: string | null; error: string | null; errorMessage?: string; logs?: WorkflowLogEntry[] };

function formatTimestamp(value: string | null): string {
  if (!value) return 'Unknown';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
}

function sortLogsDescending(logs: WorkflowLogEntry[]): WorkflowLogEntry[] {
  return [...logs].sort((left, right) => (Date.parse(right.timestamp || '') || 0) - (Date.parse(left.timestamp || '') || 0));
}

function statusClass(status: string): string {
  return status === 'completed' ? 'history-event-status-completed' : status === 'failed' || status === 'aborted' ? 'history-event-status-failed' : 'history-event-status-pending';
}

function isStoryWorkflow(workflowId: string): boolean {
  return ['feature', 'quick-feature', 'user-story'].includes(workflowId.trim().toLowerCase());
}

function getWorkflowDisplayName(workflowId: string): string {
  return ['quick-feature', 'user-story'].includes(workflowId.trim().toLowerCase()) ? 'User Story' : workflowId;
}

export default function HistoryMenuView({ baseUrl, currentUserKid, onWorkflowKilled, onWorkflowLoaded }: HistoryMenuViewProps) {
  const [summary, setSummary] = useState<WorkflowHistoryCount | null>(null);
  const [recentRuns, setRecentRuns] = useState<RecentWorkflowRun[]>([]);
  const [runId, setRunId] = useState('');
  const [selectedRun, setSelectedRun] = useState<WorkflowRunDetails | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(true);
  const [loadingRun, setLoadingRun] = useState(false);
  const [killingRun, setKillingRun] = useState(false);
  const [error, setError] = useState('');
  const viewRef = useRef<HTMLElement | null>(null);
  const availableHeight = useAvailableHeight(viewRef, 16);
  const normalizedBaseUrl = baseUrl.replace(/\/$/, '');

  const request = useCallback(async <T,>(path: string): Promise<T> => {
    const response = await fetch(`${normalizedBaseUrl}${path}`, { headers: { 'x-user-kid': currentUserKid || 'system-user' } });
    const payload = (await response.json()) as T & { error?: string };
    if (!response.ok) throw new Error(payload.error || `Request failed with status ${response.status}`);
    return payload;
  }, [currentUserKid, normalizedBaseUrl]);

  const loadSummary = useCallback(async (): Promise<void> => {
    setLoadingSummary(true); setError('');
    try {
      const [count, recent] = await Promise.all([
        request<WorkflowHistoryCount>('/api/workflows/history/count'),
        request<RecentWorkflowRunsResponse>('/api/workflows/history/recent?limit=20')
      ]);
      setSummary(count);
      setRecentRuns(recent.runs || []);
    }
    catch (loadError) { setError(loadError instanceof Error ? loadError.message : String(loadError)); }
    finally { setLoadingSummary(false); }
  }, [request]);

  useEffect(() => { void loadSummary(); }, [loadSummary]);

  async function loadRun(): Promise<void> {
    const normalizedRunId = runId.trim();
    if (!normalizedRunId) return;
    setLoadingRun(true); setError('');
    try {
      const run = await request<WorkflowRunDetails>(`/api/workflows/history/${encodeURIComponent(normalizedRunId)}`);
      setSelectedRun(run);
      if (run.workflowId.trim().toLowerCase() === 'bug' || isStoryWorkflow(run.workflowId)) onWorkflowLoaded(run);
    }
    catch (loadError) { setSelectedRun(null); setError(loadError instanceof Error ? loadError.message : String(loadError)); }
    finally { setLoadingRun(false); }
  }

  async function selectRecentRun(recentRun: RecentWorkflowRun): Promise<void> {
    setRunId(recentRun.runId); setLoadingRun(true); setError('');
    try { setSelectedRun(await request<WorkflowRunDetails>(`/api/workflows/history/${encodeURIComponent(recentRun.runId)}`)); }
    catch (loadError) { setSelectedRun(null); setError(loadError instanceof Error ? loadError.message : String(loadError)); }
    finally { setLoadingRun(false); }
  }

  async function killRun(): Promise<void> {
    const normalizedRunId = (selectedRun?.runId || runId).trim();
    if (!normalizedRunId || !selectedRun || !['running', 'paused', 'failed'].includes(selectedRun.status)) return;

    setKillingRun(true); setError('');
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/workflows/build/kill`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-user-kid': currentUserKid || 'system-user' },
        body: JSON.stringify({ runId: normalizedRunId, workflow_id: selectedRun.workflowId })
      });
      const payload = await response.json() as { ok: boolean; status?: string; error?: string; details?: string };
      if (!response.ok || !payload.ok) throw new Error(payload.error || payload.details || `Request failed with status ${response.status}`);
      setSelectedRun((previous) => previous ? { ...previous, status: payload.status === 'aborted' ? 'aborted' : previous.status } : previous);
      if (payload.status === 'aborted') onWorkflowKilled(normalizedRunId, selectedRun.workflowId);
      await loadSummary();
    } catch (killError) {
      setError(killError instanceof Error ? killError.message : String(killError));
    } finally { setKillingRun(false); }
  }

  const statuses = Object.entries(summary?.statusCounts || {}).sort(([left], [right]) => left.localeCompare(right));

  return (
    <section ref={viewRef} className="panel menu-panel history-view" style={availableHeight !== undefined ? { height: `${availableHeight}px` } : undefined}>
      <div className="menu-view-grid history-grid">
        <article className="menu-view-card history-stats-card">
          <h4>Workflow Run Summary</h4>
          <div className="history-stats" role="list" aria-label="Workflow run summary">
            <div className="history-stat-item" role="listitem"><span className="history-stat-label">Total</span><span className="history-stat-value">{loadingSummary ? '...' : summary?.totalCount ?? 0}</span></div>
            {statuses.map(([status, count]) => <div className="history-stat-item" role="listitem" key={status}><span className="history-stat-label">{status}</span><span className={`history-stat-value ${statusClass(status)}`}>{count}</span></div>)}
          </div>
        </article>
        <article className="menu-view-card history-search-card">
          <h4>Find Workflow Run</h4>
          <form className="history-search-form" onSubmit={(event) => { event.preventDefault(); void loadRun(); }}><label htmlFor="workflow-run-search" className="history-search-label">Run ID</label><input id="workflow-run-search" type="text" className="history-search-input" placeholder="e.g. 91554472" value={runId} onChange={(event) => setRunId(event.target.value)} /><button type="submit" disabled={!runId.trim() || loadingRun}>{loadingRun ? 'Loading...' : 'Load run'}</button>{selectedRun && ['running', 'paused', 'failed'].includes(selectedRun.status) ? <button type="button" onClick={() => { void killRun(); }} disabled={killingRun}>{killingRun ? 'Killing...' : 'Kill run'}</button> : null}</form>
        </article>
      </div>
      {error ? <p className="error-text">{error}</p> : null}
      <div className="history-activities-grid history-activities-grid-fill">
        <article className="menu-view-card history-events-card history-events-card-fill"><h4>Most Recent Workflow Runs</h4><div className="history-timeline history-timeline-scroll" role="list" aria-label="Most recent workflow runs">{recentRuns.length ? recentRuns.map((recentRun) => <button type="button" className={`history-recent-run ${recentRun.status === 'completed' ? 'history-recent-run-completed' : ''} ${selectedRun?.runId === recentRun.runId ? 'history-recent-run-selected' : ''}`} key={recentRun.runId} onClick={() => { void selectRecentRun(recentRun); }}><span className="history-recent-run-main"><strong>{recentRun.runId}</strong><span>{getWorkflowDisplayName(recentRun.workflowId)}</span></span><span className={`history-event-badge ${statusClass(recentRun.status)}`}>{recentRun.status}</span><span className="history-recent-run-date">{formatTimestamp(recentRun.lastUpdatedOn || recentRun.startDate)}</span></button>) : <p className="empty-text">No workflow runs found.</p>}</div></article>
        <article className="menu-view-card history-events-card history-events-card-fill">
          <h4>Workflow Run Details</h4>
          {selectedRun ? (
            <div className="history-timeline history-timeline-scroll" role="list" aria-label="Workflow run details">
              <div className="history-event history-event-status-pending" role="listitem">
                <div className="history-event-content">
                  <div className="history-event-header">
                    <span className="history-event-wi">{selectedRun.runId}</span>
                    <span className="history-event-type">{getWorkflowDisplayName(selectedRun.workflowId)}</span>
                    <span className={`history-event-badge ${statusClass(selectedRun.status)}`}>{selectedRun.status}</span>
                  </div>
                  <p className="history-event-details">Spec: {selectedRun.inputs?.spec || 'Not provided'}</p>
                  <div className="history-event-footer">
                    <span className="history-event-duration">Step: {selectedRun.currentStepId || 'None'}</span>
                    <span>{formatTimestamp(selectedRun.startDate)}</span>
                  </div>
                  {selectedRun.workflowId.trim().toLowerCase() === 'bug' || isStoryWorkflow(selectedRun.workflowId) ? (
                    <button type="button" onClick={() => onWorkflowLoaded(selectedRun)}>
                      {selectedRun.workflowId.trim().toLowerCase() === 'bug' ? 'Load in Bug Fix' : `Load in ${getWorkflowDisplayName(selectedRun.workflowId)}`}
                    </button>
                  ) : null}
                </div>
              </div>
              <div className="history-event" role="listitem">
                <div className="history-event-content">
                  <div className="history-event-header">
                    <span className="history-event-time">Logs</span>
                    <span>{selectedRun.logs?.length ?? 0} events</span>
                  </div>
                  {selectedRun.logs?.length ? sortLogsDescending(selectedRun.logs).map((logEntry, index) => (
                    <p className="history-event-details" key={`${logEntry.timestamp || 'unknown'}-${logEntry.event || 'event'}-${index}`}>
                      {formatTimestamp(logEntry.timestamp)} — event={logEntry.event || 'unknown'} step_id={logEntry.stepId || 'none'} type={logEntry.type || 'unknown'}
                    </p>
                  )) : <p className="history-event-details">No log entries recorded for this run.</p>}
                </div>
              </div>
            </div>
          ) : <p className="empty-text">Load a run ID to view workflow details.</p>}
        </article>
      </div>
    </section>
  );
}
