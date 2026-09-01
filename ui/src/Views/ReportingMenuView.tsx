import { useState } from 'react';
import { APP_NAME } from '../constants/branding';

type TrendFrequency = 'days' | 'weeks' | 'months';

const WINDOW_CONFIG: Record<TrendFrequency, { min: number; max: number; default: number }> = {
  days:   { min: 3,  max: 30, default: 7  },
  weeks:  { min: 2,  max: 12, default: 4  },
  months: { min: 2,  max: 12, default: 6  },
};

function generateTrendData(freq: TrendFrequency, count: number): { label: string; tokens: number }[] {
  const DAY_LABELS   = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const MONTH_LABELS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const base:     Record<TrendFrequency, number> = { days: 9500,  weeks: 57000,  months: 230000 };
  const variance: Record<TrendFrequency, number> = { days: 4800,  weeks: 22000,  months: 85000  };
  const trend:    Record<TrendFrequency, number> = { days: 200,   weeks: 1800,   months: 7000   };
  return Array.from({ length: count }, (_, i) => {
    const label =
      freq === 'days'   ? DAY_LABELS[i % 7] :
      freq === 'weeks'  ? `Wk ${i + 1}`     :
      MONTH_LABELS[i % 12];
    const tokens = Math.max(0, Math.round(
      base[freq] + trend[freq] * i + Math.sin(i * 1.9 + freq.length * 0.7) * variance[freq]
    ));
    return { label, tokens };
  });
}

type ReportingMenuViewProps = {
  reportType: 'history' | 'token-usage';
};

export default function ReportingMenuView({ reportType }: ReportingMenuViewProps) {
  const tokenUsageByWorkItem = [
    { workItem: 'WI-8421', tokens: 12400 },
    { workItem: 'WI-8427', tokens: 9800 },
    { workItem: 'WI-8436', tokens: 15600 },
    { workItem: 'WI-8440', tokens: 7600 },
    { workItem: 'WI-8448', tokens: 13100 }
  ];

  const [trendFreq,   setTrendFreqRaw] = useState<TrendFrequency>('days');
  const [trendWindow, setTrendWindow]  = useState<number>(WINDOW_CONFIG.days.default);

  const setTrendFreq = (f: TrendFrequency) => {
    setTrendFreqRaw(f);
    setTrendWindow(WINDOW_CONFIG[f].default);
  };

  const activeTrend = generateTrendData(trendFreq, trendWindow);

  const maxUsageValue = Math.max(...tokenUsageByWorkItem.map((item) => item.tokens));
  const maxTrendValue = Math.max(...activeTrend.map((item) => item.tokens));
  const totalTokensUsedToDate = tokenUsageByWorkItem.reduce((sum, item) => sum + item.tokens, 0);

  const trendPoints = activeTrend
    .map((item, index) => {
      const x = (index / (activeTrend.length - 1)) * 100;
      const y = 100 - (item.tokens / maxTrendValue) * 100;
      return `${x},${y}`;
    })
    .join(' ');

  const trendSubtitles: Record<TrendFrequency, string> = {
    days:   `AI token usage over the last ${trendWindow} days.`,
    weeks:  `AI token usage over the last ${trendWindow} weeks.`,
    months: `AI token usage over the last ${trendWindow} months.`,
  };

  const formatTokenLabel = (n: number): string => {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1000) return `${(n / 1000).toFixed(0)}k`;
    return String(n);
  };

  const MONTHLY_LIMIT    = 1_000_000;
  const WORK_ITEM_LIMIT  = 20_000;

  const monthlyUsePct   = Math.min(100, (totalTokensUsedToDate / MONTHLY_LIMIT)  * 100);
  const workItemUsePct  = Math.min(100, (maxUsageValue          / WORK_ITEM_LIMIT) * 100);

  const yTickValues = [1, 0.75, 0.5, 0.25, 0].map((pct) => Math.round(maxTrendValue * pct));

  const title = reportType === 'history' ? 'History' : 'Token Usage';
  const subtitle =
    reportType === 'history'
      ? 'Review run history, execution events, and workflow traces for recent development cycles.'
      : 'Track token consumption trends across prompts, completions, and model interactions.';

  if (reportType === 'token-usage') {
    return (
      <section className="panel menu-panel">
        <div className="menu-view-card reporting-header-panel">
          <div className="reporting-header-text">
            <h3>{title}</h3>
            <p className="menu-subtitle">AI tokens used by features implemented using {APP_NAME}.</p>
          </div>
          <div className="reporting-header-kpi" aria-label="Total tokens used till date">
            <p className="reporting-total-kicker">Total Tokens Used Till Date</p>
            <p className="reporting-total-value">{totalTokensUsedToDate.toLocaleString()}</p>
          </div>
        </div>

        <div className="menu-view-grid reporting-grid">
          <article className="menu-view-card reporting-card">
            <h3>Feature Token Consumption</h3>
            <p className="menu-subtitle">AI tokens consumed per implemented feature.</p>

            <div className="token-bar-chart" role="list" aria-label="Token usage by feature">
              {tokenUsageByWorkItem.map((item) => {
                const widthPercent = (item.tokens / maxUsageValue) * 100;
                return (
                  <div key={item.workItem} className="token-bar-row" role="listitem">
                    <p className="token-bar-label">{item.workItem}</p>
                    <div className="token-bar-track" aria-hidden="true">
                      <div className="token-bar-fill" style={{ width: `${widthPercent}%` }} />
                    </div>
                    <p className="token-bar-value">{item.tokens.toLocaleString()}</p>
                  </div>
                );
              })}
            </div>
          </article>

          <article className="menu-view-card reporting-card">
            <div className="trend-card-header">
              <div>
                <h3>Token Usage Trend</h3>
                <p className="menu-subtitle">{trendSubtitles[trendFreq]}</p>
              </div>
              <div className="trend-controls">
                <div className="trend-window-stepper" aria-label="Time window size">
                  <button
                    className="trend-window-btn"
                    onClick={() => setTrendWindow((w) => Math.max(WINDOW_CONFIG[trendFreq].min, w - 1))}
                    disabled={trendWindow <= WINDOW_CONFIG[trendFreq].min}
                    aria-label="Decrease window"
                  >−</button>
                  <span className="trend-window-value">{trendWindow}&nbsp;{trendFreq}</span>
                  <button
                    className="trend-window-btn"
                    onClick={() => setTrendWindow((w) => Math.min(WINDOW_CONFIG[trendFreq].max, w + 1))}
                    disabled={trendWindow >= WINDOW_CONFIG[trendFreq].max}
                    aria-label="Increase window"
                  >+</button>
                </div>
                <div className="trend-freq-control" role="group" aria-label="Time frequency">
                {(['days', 'weeks', 'months'] as const).map((f) => (
                  <button
                    key={f}
                    className={`trend-freq-btn${trendFreq === f ? ' trend-freq-btn-active' : ''}`}
                    onClick={() => setTrendFreq(f)}
                    aria-pressed={trendFreq === f}
                  >
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            </div>
            <div className="trend-chart-wrap">
              <div className="trend-y-axis" aria-hidden="true">
                {yTickValues.map((v) => (
                  <span key={v}>{formatTokenLabel(v)}</span>
                ))}
              </div>

              <div className="trend-chart-body">
                <div className="token-trend-chart" role="img" aria-label="Time series trend of token usage">
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                    {[25, 50, 75].map((y) => (
                      <line key={y} x1="0" y1={y} x2="100" y2={y} className="token-trend-gridline" />
                    ))}
                    <polyline points={trendPoints} className="token-trend-line" />
                    {activeTrend.map((item, index) => {
                      const x = (index / (activeTrend.length - 1)) * 100;
                      const y = 100 - (item.tokens / maxTrendValue) * 100;
                      return <circle key={item.label} cx={x} cy={y} r="1.8" className="token-trend-dot" />;
                    })}
                  </svg>
                </div>

                <div
                  className="token-trend-labels"
                  style={{ gridTemplateColumns: `repeat(${activeTrend.length}, 1fr)` }}
                  aria-hidden="true"
                >
                  {activeTrend.map((item) => (
                    <span key={item.label}>{item.label}</span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>

        <div className="menu-view-card token-limits-card">
          <div className="token-limits-header">
            <h3>Configured Token Limits</h3>
          </div>
          <div className="token-limits-grid">
            <div className="token-limit-tile">
              <p className="token-limit-kicker">Monthly Limit</p>
              <p className="token-limit-value">{MONTHLY_LIMIT.toLocaleString()}</p>
              <div className="token-limit-bar-track">
                <div className="token-limit-bar-fill" style={{ width: `${monthlyUsePct}%` }} />
              </div>
              <p className="token-limit-usage">{monthlyUsePct.toFixed(1)}% of monthly budget used</p>
            </div>
            <div className="token-limit-tile">
              <p className="token-limit-kicker">Per Work Item Limit</p>
              <p className="token-limit-value">{WORK_ITEM_LIMIT.toLocaleString()}</p>
              <div className="token-limit-bar-track">
                <div className="token-limit-bar-fill token-limit-bar-fill-wi" style={{ width: `${workItemUsePct}%` }} />
              </div>
              <p className="token-limit-usage">Highest WI at {workItemUsePct.toFixed(1)}% of limit</p>
            </div>
          </div>
        </div>

      </section>
    );
  }

  return (
    <section className="panel menu-panel">
      <div className="menu-view-grid">
        <article className="menu-view-card">
          <h3>{title}</h3>
          <p className="menu-subtitle">{subtitle}</p>
        </article>

        <article className="menu-view-card">
          <h3>Coming Soon</h3>
          <p className="menu-subtitle">
            Reporting data connectors and visual summaries will appear here once telemetry integration is enabled.
          </p>
        </article>
      </div>
    </section>
  );
}