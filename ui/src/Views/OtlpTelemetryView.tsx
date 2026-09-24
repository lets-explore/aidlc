import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { APP_NAME_TITLE_CASE } from '../constants/branding';
import { useAvailableHeight } from '../hooks/useAvailableHeight';

type OtlpTelemetryResponse = {
  path: string;
  exists: boolean;
  generatedAt: string;
  records: unknown[];
  rawLines: string[];
};

type OtlpTelemetryViewProps = {
  baseUrl: string;
  currentUserKid: string;
};

type TimelineGranularity = 'hours' | 'days' | 'months';

const emptyTelemetry: OtlpTelemetryResponse = {
  path: '',
  exists: false,
  generatedAt: '',
  records: [],
  rawLines: []
};

const TIMESTAMP_KEYS = ['timestamp', 'time', 'startTime', 'start_time', 'ts', 'endTime'];

function resolveRecordTimestampMs(record: unknown): number | null {
  if (!record || typeof record !== 'object') {
    return null;
  }

  const source = record as Record<string, unknown>;

  for (const key of TIMESTAMP_KEYS) {
    const value = source[key];

    // OpenTelemetry hrtime tuple: [secondsSinceEpoch, nanosecondRemainder].
    if (Array.isArray(value) && value.length === 2 && value.every((part) => typeof part === 'number')) {
      const [seconds, nanoseconds] = value as [number, number];
      return Math.round(seconds * 1000 + nanoseconds / 1_000_000);
    }

    if (typeof value === 'string') {
      const parsed = Date.parse(value);
      if (!Number.isNaN(parsed)) {
        return parsed;
      }
    }
    if (typeof value === 'number' && Number.isFinite(value)) {
      // Distinguish seconds / milliseconds / nanoseconds by magnitude.
      if (value > 1e17) {
        return Math.round(value / 1_000_000);
      }
      if (value > 1e14) {
        return Math.round(value / 1_000);
      }
      if (value > 1e11) {
        return value;
      }
      if (value > 1e9) {
        return value * 1000;
      }
    }
  }

  const nanoValue = source.startTimeUnixNano ?? source.start_time_unix_nano;
  if (typeof nanoValue === 'string' || typeof nanoValue === 'number') {
    const nanoNumber = Number(nanoValue);
    if (Number.isFinite(nanoNumber) && nanoNumber > 0) {
      return Math.round(nanoNumber / 1_000_000);
    }
  }

  return null;
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

function bucketKeyForTimestamp(ms: number, granularity: TimelineGranularity): string {
  // Build the bucket key from local time components (not UTC) so the chart groups events by the viewer's local day/hour/month.
  const date = new Date(ms);
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hour = pad(date.getHours());

  if (granularity === 'hours') {
    return `${year}-${month}-${day}T${hour}`;
  }
  if (granularity === 'months') {
    return `${year}-${month}`;
  }
  return `${year}-${month}-${day}`;
}

function formatBucketLabel(bucketKey: string, granularity: TimelineGranularity): string {
  if (granularity === 'hours') {
    return `${bucketKey.slice(5, 10)} ${bucketKey.slice(11)}:00`;
  }
  if (granularity === 'months') {
    return bucketKey;
  }
  return bucketKey.slice(5);
}

function bucketStartMs(bucketKey: string, granularity: TimelineGranularity): number {
  if (granularity === 'hours') return Date.parse(`${bucketKey}:00:00`);
  if (granularity === 'months') return Date.parse(`${bucketKey}-01T00:00:00`);
  return Date.parse(`${bucketKey}T00:00:00`);
}

function tryParseJsonLine(line: string): unknown | null {
  try {
    return JSON.parse(line);
  } catch {
    return null;
  }
}

export default function OtlpTelemetryView({ baseUrl, currentUserKid }: OtlpTelemetryViewProps) {
  const [telemetry, setTelemetry] = useState<OtlpTelemetryResponse>(emptyTelemetry);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [granularity, setGranularity] = useState<TimelineGranularity>('days');
  const [selectedBucket, setSelectedBucket] = useState<string | null>(null);
  const viewRef = useRef<HTMLElement | null>(null);
  const availableHeight = useAvailableHeight(viewRef, 16);

  const loadTelemetry = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${baseUrl.replace(/\/$/, '')}/api/telemetry/otlp`, {
        headers: {
          'x-user-kid': currentUserKid || 'system-user'
        },
        signal
      });

      if (!response.ok) {
        throw new Error(`Unable to load OTLP telemetry (${response.status}).`);
      }

      setTelemetry((await response.json()) as OtlpTelemetryResponse);
      setSelectedBucket(null);
    } catch (requestError) {
      if (!signal?.aborted) {
        setError(requestError instanceof Error ? requestError.message : 'Unable to load OTLP telemetry.');
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, [baseUrl, currentUserKid]);

  useEffect(() => {
    const controller = new AbortController();
    void loadTelemetry(controller.signal);
    return () => controller.abort();
  }, [loadTelemetry]);

  const bucketedRecords = useMemo(() => {
    const buckets = new Map<string, string[]>();

    for (const rawLine of telemetry.rawLines) {
      const parsed = tryParseJsonLine(rawLine);
      const ms = resolveRecordTimestampMs(parsed);
      const bucketKey = ms !== null ? bucketKeyForTimestamp(ms, granularity) : 'unknown';
      const existing = buckets.get(bucketKey) ?? [];
      existing.push(rawLine);
      buckets.set(bucketKey, existing);
    }

    return [...buckets.entries()]
      .filter(([bucketKey]) => bucketKey !== 'unknown')
      .sort(([left], [right]) => left.localeCompare(right));
  }, [telemetry.rawLines, granularity]);

  useEffect(() => {
    setSelectedBucket(null);
  }, [granularity]);

  const chartWidth = 760;
  const chartHeight = 240;
  const chartPadding = { top: 20, right: 24, bottom: 44, left: 48 };
  const chartInnerWidth = chartWidth - chartPadding.left - chartPadding.right;
  const chartInnerHeight = chartHeight - chartPadding.top - chartPadding.bottom;
  const maxCount = Math.max(...bucketedRecords.map(([, lines]) => lines.length), 1);
  const bucketTimes = bucketedRecords.map(([bucketKey]) => bucketStartMs(bucketKey, granularity));
  const firstBucketTime = bucketTimes[0] ?? 0;
  const lastBucketTime = bucketTimes[bucketTimes.length - 1] ?? firstBucketTime;
  const timeRange = lastBucketTime - firstBucketTime;

  const points = bucketedRecords.map(([bucketKey, lines], index) => ({
    bucketKey,
    count: lines.length,
    x: bucketedRecords.length > 1 && timeRange > 0
      ? chartPadding.left + ((bucketTimes[index] - firstBucketTime) / timeRange) * chartInnerWidth
      : chartPadding.left + chartInnerWidth / 2,
    y: chartPadding.top + chartInnerHeight - (lines.length / maxCount) * chartInnerHeight
  }));
  const polyline = points.map((point) => `${point.x},${point.y}`).join(' ');

  // Records without a resolvable timestamp are excluded from the chart's buckets, so the
  // "All records" total must be derived from the same bucketed lines the tooltips count from
  // (not the raw file total) or the two numbers will never agree.
  const chartedLines = useMemo(
    () => bucketedRecords.flatMap(([, lines]) => lines),
    [bucketedRecords]
  );

  const selectedLines = selectedBucket
    ? bucketedRecords.find(([bucketKey]) => bucketKey === selectedBucket)?.[1] ?? []
    : chartedLines;

  return (
    <section
      ref={viewRef}
      className="panel usage-panel menu-panel otlp-telemetry-view"
      style={availableHeight !== undefined ? { height: `${availableHeight}px` } : undefined}
    >
      <div className="panel-title-row">
        <div>
          <p className="eyebrow">{APP_NAME_TITLE_CASE} telemetry (OTLP Traces)</p>
        </div>
        <button type="button" onClick={() => void loadTelemetry()} disabled={loading}>
          {loading ? 'Loading...' : 'Refresh'}
        </button>
      </div>

      {error ? <p className="error-text">{error}</p> : null}

      <div className="otlp-panels-grid">
        <div className="usage-section usage-timeline-section otlp-panel-left">
          <div className="panel-title-row">
            <h3>Events over time</h3>
            <div className="usage-timeline-controls">
              <label htmlFor="otlp-timeline-granularity">Granularity</label>
              <select
                id="otlp-timeline-granularity"
                value={granularity}
                onChange={(event) => setGranularity(event.target.value as TimelineGranularity)}
              >
                <option value="hours">Hours</option>
                <option value="days">Days</option>
                <option value="months">Months</option>
              </select>
            </div>
          </div>

          {points.length > 0 ? (
            <div className="usage-chart-wrap otlp-chart-wrap-fill">
              <svg
                className="usage-timeline-chart"
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label="OTLP events over time"
              >
                <line
                  className="usage-chart-axis"
                  x1={chartPadding.left}
                  y1={chartPadding.top}
                  x2={chartPadding.left}
                  y2={chartPadding.top + chartInnerHeight}
                />
                <line
                  className="usage-chart-axis"
                  x1={chartPadding.left}
                  y1={chartPadding.top + chartInnerHeight}
                  x2={chartPadding.left + chartInnerWidth}
                  y2={chartPadding.top + chartInnerHeight}
                />
                <polyline className="usage-chart-line" points={polyline} />
                {points.map((point) => (
                  <g key={point.bucketKey}>
                    <circle
                      className={`usage-chart-point${selectedBucket === point.bucketKey ? ' usage-chart-point-selected' : ''}`}
                      cx={point.x}
                      cy={point.y}
                      r={selectedBucket === point.bucketKey ? 6 : 4}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setSelectedBucket(selectedBucket === point.bucketKey ? null : point.bucketKey)}
                    >
                      <title>{`${formatBucketLabel(point.bucketKey, granularity)}: ${point.count} event(s)`}</title>
                    </circle>
                    <text
                      className="usage-chart-tick"
                      x={point.x}
                      y={chartPadding.top + chartInnerHeight + 18}
                      textAnchor="middle"
                    >
                      {formatBucketLabel(point.bucketKey, granularity)}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          ) : (
            <p>No timestamped OTLP events found yet. Traces are written after a session runs.</p>
          )}
        </div>

        <div className="usage-section otlp-json-panel">
          <div className="panel-title-row">
            <h3>Raw JSON</h3>
            <span>{selectedBucket
              ? `${formatBucketLabel(selectedBucket, granularity)} (${selectedLines.length} record(s))`
              : `All records (${selectedLines.length})`}
            </span>
          </div>

          <div className="adapt-response-markdown otlp-json-scroll">
            <pre>
              <code>{selectedLines.length > 0
                ? selectedLines
                    .map((line) => {
                      const parsed = tryParseJsonLine(line);
                      if (parsed === null) {
                        return line;
                      }

                      const timestampMs = resolveRecordTimestampMs(parsed);
                      const localTimeComment = timestampMs !== null
                        ? `// Local time: ${new Date(timestampMs).toLocaleString()}\n`
                        : '';
                      return `${localTimeComment}${JSON.stringify(parsed, null, 2)}`;
                    })
                    .join('\n\n')
                : 'No records to display for this selection.'}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

