import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { APP_NAME_TITLE_CASE } from '../constants/branding';
import { useAvailableHeight } from '../hooks/useAvailableHeight';

type TokenUsage = {
  inputTokens: number;
  outputTokens: number;
  reasoningTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  totalNanoAiu: number;
  requestCount: number;
};

type TokenUsageRecord = TokenUsage & {
  model: string;
  timestamp: string;
  sessionId: string;
  module: string;
  activity: string;
  step: string;
  workflowRunId?: string;
};

type TokenUsageResponse = {
  version: number;
  generatedAt: string;
  totals: TokenUsage;
  byModule: Record<string, TokenUsage>;
  byModel: Record<string, TokenUsage>;
  records: TokenUsageRecord[];
};

type UsageMenuViewProps = {
  baseUrl: string;
  currentUserKid: string;
};

type AccountQuotaSnapshot = {
  isUnlimitedEntitlement: boolean;
  entitlementRequests: number;
  usedRequests: number;
  remainingPercentage: number;
  resetDate: string | null;
};

type AccountQuotaResponse = {
  ok: boolean;
  quotaSnapshots: Record<string, AccountQuotaSnapshot>;
  error?: string;
};

function formatResetDate(resetDate: string | null): string {
  if (!resetDate) return 'Not available';
  const date = new Date(resetDate);
  if (Number.isNaN(date.getTime())) return resetDate;
  // Format in UTC so date-only reset values (e.g. "2026-10-01") don't shift a day when the browser's local timezone is behind UTC.
  return new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }).format(date);
}

type TimelineGranularity = 'hours' | 'days' | 'months' | 'year';
type TimelineMetric = 'tokens' | 'credits';

type TimeRangePreset =
  | 'all'
  | 'workflow'
  | 'yesterday'
  | 'currentWeek'
  | 'lastWeek'
  | 'monthToDate'
  | 'lastMonth'
  | 'quarterToDate'
  | 'lastQuarter'
  | 'yearToDate';

const TIME_RANGE_PRESET_LABELS: Record<TimeRangePreset, string> = {
  all: 'All time',
  workflow: 'Workflow',
  yesterday: 'Yesterday',
  currentWeek: 'Current Week',
  lastWeek: 'Last Week',
  monthToDate: 'Month to Date',
  lastMonth: 'Last Month',
  quarterToDate: 'Quarter to Date',
  lastQuarter: 'Last Quarter',
  yearToDate: 'Year to Date'
};

function startOfDay(date: Date): Date {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

function startOfWeek(date: Date): Date {
  const result = startOfDay(date);
  const daysSinceMonday = (result.getDay() + 6) % 7;
  result.setDate(result.getDate() - daysSinceMonday);
  return result;
}

function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function startOfQuarter(date: Date): Date {
  return new Date(date.getFullYear(), Math.floor(date.getMonth() / 3) * 3, 1);
}

function startOfYear(date: Date): Date {
  return new Date(date.getFullYear(), 0, 1);
}

function getTimeRangeBounds(preset: TimeRangePreset, now: Date): { start: Date | null; end: Date | null } {
  switch (preset) {
    case 'yesterday': {
      const end = startOfDay(now);
      const start = new Date(end);
      start.setDate(start.getDate() - 1);
      return { start, end };
    }
    case 'currentWeek':
      return { start: startOfWeek(now), end: now };
    case 'lastWeek': {
      const currentWeekStart = startOfWeek(now);
      const start = new Date(currentWeekStart);
      start.setDate(start.getDate() - 7);
      return { start, end: currentWeekStart };
    }
    case 'monthToDate':
      return { start: startOfMonth(now), end: now };
    case 'lastMonth': {
      const currentMonthStart = startOfMonth(now);
      const start = new Date(currentMonthStart);
      start.setMonth(start.getMonth() - 1);
      return { start, end: currentMonthStart };
    }
    case 'quarterToDate':
      return { start: startOfQuarter(now), end: now };
    case 'lastQuarter': {
      const currentQuarterStart = startOfQuarter(now);
      const start = new Date(currentQuarterStart);
      start.setMonth(start.getMonth() - 3);
      return { start, end: currentQuarterStart };
    }
    case 'yearToDate':
      return { start: startOfYear(now), end: now };
    case 'all':
    default:
      return { start: null, end: null };
  }
}

function addRecordToUsage(target: TokenUsage, record: TokenUsageRecord): TokenUsage {
  return {
    inputTokens: target.inputTokens + record.inputTokens,
    outputTokens: target.outputTokens + record.outputTokens,
    reasoningTokens: target.reasoningTokens + record.reasoningTokens,
    cacheReadTokens: target.cacheReadTokens + record.cacheReadTokens,
    cacheWriteTokens: target.cacheWriteTokens + record.cacheWriteTokens,
    totalNanoAiu: target.totalNanoAiu + record.totalNanoAiu,
    requestCount: target.requestCount + 1
  };
}

function aggregateRecords(records: TokenUsageRecord[]): { totals: TokenUsage; byModule: Record<string, TokenUsage>; byModel: Record<string, TokenUsage> } {
  let totals = { ...emptyUsage };
  const byModule: Record<string, TokenUsage> = {};
  const byModel: Record<string, TokenUsage> = {};

  for (const record of records) {
    totals = addRecordToUsage(totals, record);
    byModule[record.module] = addRecordToUsage(byModule[record.module] ?? { ...emptyUsage }, record);
    byModel[record.model] = addRecordToUsage(byModel[record.model] ?? { ...emptyUsage }, record);
  }

  return { totals, byModule, byModel };
}

const emptyUsage: TokenUsage = {
  inputTokens: 0,
  outputTokens: 0,
  reasoningTokens: 0,
  cacheReadTokens: 0,
  cacheWriteTokens: 0,
  totalNanoAiu: 0,
  requestCount: 0
};

function formatNumber(value: number): string {
  const absoluteValue = Math.abs(value);
  const suffix = absoluteValue >= 1_000_000_000
    ? 'B'
    : absoluteValue >= 1_000_000
      ? 'M'
      : absoluteValue >= 1_000
        ? 'K'
        : '';
  const divisor = suffix === 'B'
    ? 1_000_000_000
    : suffix === 'M'
      ? 1_000_000
      : suffix === 'K'
        ? 1_000
        : 1;

  return `${(value / divisor).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}${suffix}`;
}

function formatCost(value: number): string {
  return `${formatNumber(value / 1_000_000_000)} AIC`;
}

function formatTimelineLabel(dateKey: string, granularity: TimelineGranularity): string {
  if (granularity === 'hours') {
    return `${dateKey.slice(5, 10)} ${dateKey.slice(11)}:00`;
  }

  if (granularity === 'months') {
    return dateKey;
  }

  if (granularity === 'year') {
    return dateKey;
  }

  return dateKey.slice(5);
}

function getTimelineValue(record: TokenUsageRecord, metric: TimelineMetric): number {
  if (metric === 'credits') {
    return record.totalNanoAiu / 1_000_000_000;
  }

  return record.inputTokens + record.outputTokens;
}

export default function UsageMenuView({ baseUrl, currentUserKid }: UsageMenuViewProps) {
  const [usage, setUsage] = useState<TokenUsageResponse>({
    version: 1,
    generatedAt: '',
    totals: emptyUsage,
    byModule: {},
    byModel: {},
    records: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [timelineGranularity, setTimelineGranularity] = useState<TimelineGranularity>('days');
  const [timelineMetric, setTimelineMetric] = useState<TimelineMetric>('tokens');
  const [timeRangePreset, setTimeRangePreset] = useState<TimeRangePreset>('all');
  const [workflowRunId, setWorkflowRunId] = useState('');
  const [premiumQuota, setPremiumQuota] = useState<AccountQuotaSnapshot | null>(null);
  const [loadingQuota, setLoadingQuota] = useState(false);
  const [quotaError, setQuotaError] = useState('');
  const viewRef = useRef<HTMLElement | null>(null);
  const availableHeight = useAvailableHeight(viewRef, 16);
  const chartWrapRef = useRef<HTMLDivElement | null>(null);
  const [chartSize, setChartSize] = useState({ width: 760, height: 280 });

  const loadUsage = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${baseUrl.replace(/\/$/, '')}/api/usage/copilot-tokens`, {
        headers: {
          'x-user-kid': currentUserKid || 'system-user'
        },
        signal
      });

      if (!response.ok) {
        throw new Error(`Unable to load token usage (${response.status}).`);
      }

      setUsage((await response.json()) as TokenUsageResponse);
    } catch (requestError) {
      if (!signal?.aborted) {
        setError(requestError instanceof Error ? requestError.message : 'Unable to load token usage.');
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, [baseUrl, currentUserKid]);

  const loadPremiumQuota = useCallback(async (signal?: AbortSignal) => {
    setLoadingQuota(true);
    setQuotaError('');

    try {
      const response = await fetch(`${baseUrl.replace(/\/$/, '')}/api/configure/quota`, {
        headers: {
          'x-user-kid': currentUserKid || 'system-user'
        },
        signal
      });
      const result = (await response.json()) as AccountQuotaResponse;
      if (!response.ok || !result.ok) {
        throw new Error(result.error || `Unable to load account quota (${response.status}).`);
      }

      setPremiumQuota(result.quotaSnapshots?.premium_interactions || null);
    } catch (requestError) {
      if (!signal?.aborted) {
        setQuotaError(requestError instanceof Error ? requestError.message : 'Unable to load account quota.');
        setPremiumQuota(null);
      }
    } finally {
      if (!signal?.aborted) {
        setLoadingQuota(false);
      }
    }
  }, [baseUrl, currentUserKid]);

  useEffect(() => {
    const controller = new AbortController();
    void loadUsage(controller.signal);
    return () => controller.abort();
  }, [loadUsage]);

  useEffect(() => {
    const controller = new AbortController();
    void loadPremiumQuota(controller.signal);
    return () => controller.abort();
  }, [loadPremiumQuota]);

  const filteredRecords = useMemo(() => {
    const { start, end } = getTimeRangeBounds(timeRangePreset, new Date());
    return usage.records.filter((record) => {
      if (timeRangePreset === 'workflow') {
        const requestedRunId = workflowRunId.trim().toLowerCase();
        if (!requestedRunId || record.workflowRunId?.toLowerCase() !== requestedRunId) return false;
      }

      if (!start && !end) return true;
      const timestamp = new Date(record.timestamp).getTime();
      if (Number.isNaN(timestamp)) return false;
      if (start && timestamp < start.getTime()) return false;
      if (end && timestamp >= end.getTime()) return false;
      return true;
    });
  }, [usage.records, timeRangePreset, workflowRunId]);

  const filteredAggregate = useMemo(() => aggregateRecords(filteredRecords), [filteredRecords]);
  const filteredTotals = filteredAggregate.totals;

  useEffect(() => {
    const element = chartWrapRef.current;
    if (!element) return;

    const updateSize = (width: number, height: number) => {
      if (width > 0 && height > 0) {
        setChartSize((previous) => (previous.width === width && previous.height === height ? previous : { width, height }));
      }
    };

    updateSize(element.clientWidth, element.clientHeight);
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        const { width, height } = entry.contentRect;
        updateSize(width, height);
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const modules = Object.entries(filteredAggregate.byModule).sort(([, left], [, right]) => right.totalNanoAiu - left.totalNanoAiu);
  const models = Object.entries(filteredAggregate.byModel).sort(([, left], [, right]) => {
    const leftTokens = left.inputTokens + left.outputTokens;
    const rightTokens = right.inputTokens + right.outputTokens;
    return rightTokens - leftTokens;
  });
  const recentRecords = filteredRecords.slice(-12).reverse();
  const modelSlices = models.map(([model, modelUsage], index) => ({
    model,
    tokens: modelUsage.inputTokens + modelUsage.outputTokens,
    color: ['#53e6b0', '#7ea9ff', '#ffbf6e', '#ff8f9c', '#9ee493', '#d5aaff'][index % 6]
  }));
  const moduleSlices = modules.map(([module, moduleUsage], index) => ({
    module,
    tokens: moduleUsage.inputTokens + moduleUsage.outputTokens,
    color: ['#53e6b0', '#7ea9ff', '#ffbf6e', '#ff8f9c', '#9ee493', '#d5aaff'][index % 6]
  }));
  const totalModuleTokens = moduleSlices.reduce((total, slice) => total + slice.tokens, 0);
  let sliceStart = 0;
  const pieStops = moduleSlices.map((slice) => {
    const sliceEnd = totalModuleTokens > 0
      ? sliceStart + (slice.tokens / totalModuleTokens) * 100
      : 0;
    const stop = `${slice.color} ${sliceStart}% ${sliceEnd}%`;
    sliceStart = sliceEnd;
    return stop;
  });
  const totalModelTokens = modelSlices.reduce((total, slice) => total + slice.tokens, 0);
  let modelSliceStart = 0;
  const modelPieStops = modelSlices.map((slice) => {
    const sliceEnd = totalModelTokens > 0
      ? modelSliceStart + (slice.tokens / totalModelTokens) * 100
      : 0;
    const stop = `${slice.color} ${modelSliceStart}% ${sliceEnd}%`;
    modelSliceStart = sliceEnd;
    return stop;
  });
  const timelineByDate = filteredRecords.reduce<Record<string, number>>((totals, record) => {
    const date = new Date(record.timestamp);
    if (Number.isNaN(date.getTime())) {
      return totals;
    }

    const isoDate = date.toISOString();
    const dateKey = timelineGranularity === 'hours'
      ? isoDate.slice(0, 13)
      : timelineGranularity === 'months'
        ? isoDate.slice(0, 7)
        : timelineGranularity === 'year'
          ? isoDate.slice(0, 4)
          : isoDate.slice(0, 10);
    totals[dateKey] = (totals[dateKey] || 0) + getTimelineValue(record, timelineMetric);
    return totals;
  }, {});
  const timeline = Object.entries(timelineByDate).sort(([left], [right]) => left.localeCompare(right));
  const timelineUnit = timelineGranularity === 'hours' ? 'hours' : timelineGranularity === 'days' ? 'days' : timelineGranularity;
  const timelineMetricLabel = timelineMetric === 'credits' ? 'AI credits' : 'tokens';
  const chartWidth = chartSize.width;
  const chartHeight = chartSize.height;
  const chartPadding = { top: 20, right: 24, bottom: 48, left: 64 };
  const chartInnerWidth = Math.max(10, chartWidth - chartPadding.left - chartPadding.right);
  const chartInnerHeight = Math.max(10, chartHeight - chartPadding.top - chartPadding.bottom);
  const timelineMax = Math.max(...timeline.map(([, tokens]) => tokens), 1);
  const timelinePoints = timeline.map(([date, tokens], index) => ({
    date,
    tokens,
    x: timeline.length > 1
      ? chartPadding.left + (index / (timeline.length - 1)) * chartInnerWidth
      : chartPadding.left + chartInnerWidth / 2,
    y: chartPadding.top + chartInnerHeight - (tokens / timelineMax) * chartInnerHeight
  }));
  const timelinePolyline = timelinePoints.map((point) => `${point.x},${point.y}`).join(' ');

  return (
    <section
      ref={viewRef}
      className="panel usage-panel menu-panel usage-view"
      style={availableHeight !== undefined ? { height: `${availableHeight}px` } : undefined}
    >
      <div className="panel-title-row">
        <div>
          <p className="eyebrow">{APP_NAME_TITLE_CASE} Token Utilization</p>
        </div>
        <div className="usage-title-row-right">
          <div className="usage-inline-stats">
            <div className="usage-inline-stat"><span>Requests</span><strong>{formatNumber(filteredTotals.requestCount)}</strong></div>
            <div className="usage-inline-stat"><span>Input tokens</span><strong>{formatNumber(filteredTotals.inputTokens)}</strong></div>
            <div className="usage-inline-stat"><span>Output tokens</span><strong>{formatNumber(filteredTotals.outputTokens)}</strong></div>
            <div className="usage-inline-stat"><span>Estimated cost</span><strong>{formatCost(filteredTotals.totalNanoAiu)}</strong></div>
          </div>
          <div className="usage-quota-widget" aria-label="Premium interactions quota">
            {quotaError ? (
              <span className="error-text">{quotaError}</span>
            ) : !premiumQuota ? (
              <span className="usage-muted">{loadingQuota ? 'Loading quota...' : 'No quota data'}</span>
            ) : (
              <>
                <span className="usage-quota-widget-label">Premium Interactions</span>
                {!premiumQuota.isUnlimitedEntitlement && (
                  <div
                    className="configure-quota-progress-track usage-quota-progress-track"
                    role="progressbar"
                    aria-valuenow={Math.round(Math.min(100, Math.max(0, 100 - premiumQuota.remainingPercentage)))}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${premiumQuota.usedRequests} of ${premiumQuota.entitlementRequests} premium interactions used`}
                    title={`${premiumQuota.usedRequests}/${premiumQuota.entitlementRequests} used`}
                  >
                    <div
                      className="configure-quota-progress-fill"
                      style={{ width: `${Math.min(100, Math.max(0, 100 - premiumQuota.remainingPercentage))}%` }}
                    />
                  </div>
                )}
                <span className="usage-quota-widget-caption">
                  {premiumQuota.isUnlimitedEntitlement ? 'Unlimited' : `${premiumQuota.remainingPercentage.toFixed(1)}% left`}
                  {' · '}
                  Resets {formatResetDate(premiumQuota.resetDate)}
                </span>
              </>
            )}
          </div>
          <div className="usage-time-range-control">
            <label htmlFor="usage-time-range" className="usage-muted">Range</label>
            <select
              id="usage-time-range"
              value={timeRangePreset}
              onChange={(event) => setTimeRangePreset(event.target.value as TimeRangePreset)}
            >
              {(Object.keys(TIME_RANGE_PRESET_LABELS) as TimeRangePreset[]).map((preset) => (
                <option key={preset} value={preset}>{TIME_RANGE_PRESET_LABELS[preset]}</option>
              ))}
            </select>
            {timeRangePreset === 'workflow' ? (
              <>
                <label htmlFor="usage-workflow-run-id" className="usage-muted">Run ID</label>
                <input
                  id="usage-workflow-run-id"
                  type="text"
                  value={workflowRunId}
                  onChange={(event) => setWorkflowRunId(event.target.value)}
                  placeholder="Workflow run ID"
                  aria-label="Filter by workflow run ID"
                />
              </>
            ) : null}
          </div>
          <button type="button" onClick={() => void loadUsage()} disabled={loading}>
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>
      </div>

      {error ? <p className="error-text">{error}</p> : null}

      <div className="usage-content-grid">
        <div className="usage-section usage-timeline-section">
          <div className="panel-title-row">
            <div><h3>Usage over time</h3><span className="usage-muted">Consumed {timelineMetricLabel} by {timelineUnit}</span></div>
            <div className="usage-timeline-controls">
              <label htmlFor="timeline-metric">Measure</label>
              <select id="timeline-metric" value={timelineMetric} onChange={(event) => setTimelineMetric(event.target.value as TimelineMetric)}>
                <option value="tokens">Tokens</option>
                <option value="credits">AI credits</option>
              </select>
              <label htmlFor="timeline-granularity">Granularity</label>
              <select id="timeline-granularity" value={timelineGranularity} onChange={(event) => setTimelineGranularity(event.target.value as TimelineGranularity)}>
                <option value="hours">Hours</option>
                <option value="days">Days</option>
                <option value="months">Months</option>
                <option value="year">Year</option>
              </select>
              <span className="usage-muted">{timeline.length} {timelineUnit}</span>
            </div>
          </div>
          <div className="usage-chart-wrap" ref={chartWrapRef}>
            {timeline.length === 0 ? <p className="empty-text">No timeline data recorded yet.</p> : (
              <svg className="usage-timeline-chart" viewBox={`0 0 ${chartWidth} ${chartHeight}`} role="img" aria-label={`${timelineMetricLabel} usage over time`}>
                <text className="usage-chart-axis-label" x="14" y={chartPadding.top + chartInnerHeight / 2} transform={`rotate(-90 14 ${chartPadding.top + chartInnerHeight / 2})`}>{timelineMetricLabel}</text>
                <text className="usage-chart-axis-label" x={chartPadding.left + chartInnerWidth / 2} y={chartHeight - 8} textAnchor="middle">Time</text>
                {[0, 0.5, 1].map((ratio) => {
                  const y = chartPadding.top + chartInnerHeight - ratio * chartInnerHeight;
                  return (
                    <g key={ratio}>
                      <line className="usage-chart-grid-line" x1={chartPadding.left} x2={chartPadding.left + chartInnerWidth} y1={y} y2={y} />
                      <text className="usage-chart-tick" x={chartPadding.left - 8} y={y + 4} textAnchor="end">{formatNumber(timelineMax * ratio)}</text>
                    </g>
                  );
                })}
                <line className="usage-chart-axis" x1={chartPadding.left} x2={chartPadding.left} y1={chartPadding.top} y2={chartPadding.top + chartInnerHeight} />
                <line className="usage-chart-axis" x1={chartPadding.left} x2={chartPadding.left + chartInnerWidth} y1={chartPadding.top + chartInnerHeight} y2={chartPadding.top + chartInnerHeight} />
                {timelinePoints.length > 1 ? <polyline className="usage-chart-line" points={timelinePolyline} /> : null}
                {timelinePoints.map((point) => (
                  <g key={point.date}>
                    <circle className="usage-chart-point" cx={point.x} cy={point.y} r="5">
                      <title>{`${point.date}: ${formatNumber(point.tokens)} ${timelineMetric === 'credits' ? 'AIC' : 'tokens'}`}</title>
                    </circle>
                    <text className="usage-chart-date" x={point.x} y={chartPadding.top + chartInnerHeight + 24} textAnchor="middle">{formatTimelineLabel(point.date, timelineGranularity)}</text>
                  </g>
                ))}
              </svg>
            )}
          </div>
        </div>

        <div className="usage-section">
          <div className="panel-title-row"><h3>Recent activity</h3><span className="usage-muted">{usage.generatedAt ? new Date(usage.generatedAt).toLocaleString() : ''}</span></div>
          {recentRecords.length === 0 ? <p className="empty-text">No recent activity.</p> : (
            <div className="usage-record-list">
              {recentRecords.map((record, index) => (
                <div className="usage-record-row" key={`${record.sessionId}-${record.timestamp}-${index}`}>
                  <div><strong>{record.module} / {record.activity}</strong><span>{record.step} · {record.model}</span></div>
                  <div><strong>{formatNumber(record.inputTokens + record.outputTokens)} tokens</strong><span>{new Date(record.timestamp).toLocaleString()}</span></div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="usage-section">
          <div className="panel-title-row"><h3>By module</h3><span className="usage-muted">{modules.length} modules</span></div>
          {modules.length === 0 ? <p className="empty-text">No token usage recorded yet.</p> : (
            <div className="usage-pie-layout">
              <div
                className="usage-pie-chart"
                role="img"
                aria-label={`Token consumption by module, ${formatNumber(totalModuleTokens)} total tokens`}
                style={{ background: `conic-gradient(${pieStops.join(', ')})` }}
              />
              <div className="usage-module-list">
              {moduleSlices.map((slice) => {
                const moduleUsage = filteredAggregate.byModule[slice.module];
                return (
                <div className="usage-module-row" key={slice.module}>
                  <div><strong><i className="usage-legend-dot" style={{ background: slice.color }} />{slice.module}</strong><span>{formatNumber(moduleUsage.requestCount)} requests</span></div>
                  <div><strong>{formatNumber(slice.tokens)}</strong><span>{formatCost(moduleUsage.totalNanoAiu)}</span></div>
                </div>
                );
              })}
              </div>
            </div>
          )}
        </div>

        <div className="usage-section">
          <div className="panel-title-row"><h3>By model</h3><span className="usage-muted">{models.length} models</span></div>
          {models.length === 0 ? <p className="empty-text">No model usage recorded yet.</p> : (
            <div className="usage-pie-layout">
              <div
                className="usage-pie-chart"
                role="img"
                aria-label={`Token consumption by model, ${formatNumber(totalModelTokens)} total tokens`}
                style={{ background: `conic-gradient(${modelPieStops.join(', ')})` }}
              />
              <div className="usage-model-list">
                {modelSlices.map((slice) => {
                  const modelUsage = filteredAggregate.byModel[slice.model];
                  return (
                    <div className="usage-model-row" key={slice.model}>
                      <div><strong><i className="usage-legend-dot" style={{ background: slice.color }} />{slice.model}</strong><span>{formatNumber(modelUsage.requestCount)} requests</span></div>
                      <div><strong>{formatNumber(slice.tokens)} tokens</strong><span>{formatCost(modelUsage.totalNanoAiu)}</span></div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

    </section>
  );
}
