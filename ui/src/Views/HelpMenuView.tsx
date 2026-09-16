import { useState } from 'react';
import { APP_NAME, APP_NAME_TITLE_CASE, APP_URL } from '../constants/branding';

type HelpMenuViewProps = {
  baseUrl: string;
  currentUserKid: string;
};

type ComplianceStatus = 'pass' | 'warn' | 'fail';

type ComplianceControl = {
  id: string;
  category: string;
  name: string;
  status: ComplianceStatus;
  detail: string;
};

type ComplianceResponse = {
  ok: boolean;
  generatedAt: string;
  summary: Record<ComplianceStatus, number>;
  controls: ComplianceControl[];
  error?: string;
};

const STATUS_LABELS: Record<ComplianceStatus, string> = {
  pass: 'Pass',
  warn: 'Needs review',
  fail: 'Fail'
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default function HelpMenuView({ baseUrl, currentUserKid }: HelpMenuViewProps) {
  const [faqExpanded, setFaqExpanded] = useState(false);
  const [architectureExpanded, setArchitectureExpanded] = useState(false);
  const [complianceExpanded, setComplianceExpanded] = useState(false);
  const [complianceLoading, setComplianceLoading] = useState(false);
  const [complianceError, setComplianceError] = useState('');
  const [complianceResult, setComplianceResult] = useState<ComplianceResponse | null>(null);

  const faqItems = [
    {
      question: 'What does the Onboard menu do?',
      answer: 'It walks through repository connection, framework selection, and setup steps needed before using the delivery workflow.'
    },
    {
      question: 'Where do I configure platform, agents, and limits?',
      answer: 'Use Configure to set the CTRM platform, agent suite, resource limits, and process options like Human in the Loop.'
    },
    {
      question: 'What is the difference between Settings and Configure?',
      answer: `Settings manages environment-level items like the ${APP_NAME_TITLE_CASE} Engine URL, theme, and repository re-indexing. Configure manages delivery and platform behavior.`
    }
  ];

  async function loadComplianceAssessment(): Promise<void> {
    setComplianceLoading(true);
    setComplianceError('');

    try {
      const response = await fetch(`${baseUrl.replace(/\/$/, '')}/api/compliance/soc`, {
        headers: { 'x-user-kid': currentUserKid || 'system-user' }
      });
      const result = (await response.json()) as ComplianceResponse;
      if (!response.ok || !result.ok) {
        throw new Error(result.error || `Request failed with status ${response.status}`);
      }

      setComplianceResult(result);
    } catch (error) {
      setComplianceError(error instanceof Error ? error.message : String(error));
    } finally {
      setComplianceLoading(false);
    }
  }

  function toggleCompliance(): void {
    const nextExpanded = !complianceExpanded;
    setComplianceExpanded(nextExpanded);
    if (nextExpanded && !complianceResult && !complianceLoading) {
      void loadComplianceAssessment();
    }
  }

  function downloadCompliancePdf(): void {
    if (!complianceResult) return;

    const reportWindow = window.open('', '_blank', 'width=900,height=1000');
    if (!reportWindow) return;

    const generatedAt = new Date(complianceResult.generatedAt).toLocaleString();
    const rows = complianceResult.controls.map((control) => `
      <tr>
        <td>${escapeHtml(control.category)}</td>
        <td>${escapeHtml(control.name)}</td>
        <td class="status-${control.status}">${STATUS_LABELS[control.status]}</td>
        <td>${escapeHtml(control.detail)}</td>
      </tr>
    `).join('');

    reportWindow.document.write(`<!DOCTYPE html>
<html>
<head>
<title>${escapeHtml(APP_NAME_TITLE_CASE)} SOC Compliance Report</title>
<meta charset="utf-8" />
<style>
  body { font-family: Arial, Helvetica, sans-serif; color: #1a1a1a; margin: 32px; }
  h1 { font-size: 20px; margin-bottom: 4px; }
  p.meta { color: #555; margin-top: 0; font-size: 12px; }
  .summary { display: flex; gap: 16px; margin: 16px 0 24px; font-size: 13px; }
  .summary span { padding: 4px 10px; border-radius: 4px; background: #f0f0f0; }
  table { width: 100%; border-collapse: collapse; font-size: 12px; }
  th, td { border: 1px solid #ddd; padding: 6px 8px; text-align: left; vertical-align: top; }
  th { background: #f5f5f5; }
  .status-pass { color: #1a7f37; font-weight: 600; }
  .status-warn { color: #9a6700; font-weight: 600; }
  .status-fail { color: #cf222e; font-weight: 600; }
  @media print { body { margin: 12px; } }
</style>
</head>
<body>
  <h1>${escapeHtml(APP_NAME_TITLE_CASE)} SOC Compliance Report</h1>
  <p class="meta">Generated ${escapeHtml(generatedAt)}</p>
  <div class="summary">
    <span>${complianceResult.summary.pass} passing</span>
    <span>${complianceResult.summary.warn} need review</span>
    <span>${complianceResult.summary.fail} failing</span>
  </div>
  <table>
    <thead>
      <tr><th>Category</th><th>Control</th><th>Status</th><th>Detail</th></tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>
</body>
</html>`);
    reportWindow.document.close();
    reportWindow.focus();
    reportWindow.print();
  }

  return (
    <section className="panel menu-panel">
      <div className="menu-view-card menu-help-list">
        <button
          type="button"
          className={`menu-help-link menu-help-toggle ${faqExpanded ? 'menu-help-toggle-expanded' : ''}`}
          onClick={() => setFaqExpanded((current) => !current)}
          aria-expanded={faqExpanded}
        >
          <span>FAQs</span>
          <span aria-hidden="true">{faqExpanded ? '−' : '+'}</span>
        </button>
        {faqExpanded ? (
          <div className="menu-help-faq-panel">
            {faqItems.map((item) => (
              <div key={item.question} className="menu-help-faq-item">
                <p className="menu-help-faq-question">{item.question}</p>
                <p className="menu-help-faq-answer">{item.answer}</p>
              </div>
            ))}
          </div>
        ) : null}
        <button
          type="button"
          className={`menu-help-link menu-help-toggle ${architectureExpanded ? 'menu-help-toggle-expanded' : ''}`}
          onClick={() => setArchitectureExpanded((current) => !current)}
          aria-expanded={architectureExpanded}
        >
          <span>{APP_NAME} CTRM - Architecture</span>
          <span aria-hidden="true">{architectureExpanded ? '−' : '+'}</span>
        </button>
        {architectureExpanded ? (
          <div className="menu-help-architecture-panel">
            <div className="menu-help-architecture-intro">
              <p className="menu-help-architecture-kicker">Architecture Overview</p>
              <p className="menu-help-faq-answer">The platform flows from user interaction through orchestration, knowledge, delivery framework, CLI execution, and model reasoning.</p>
            </div>
            <div className="menu-help-architecture-grid" aria-label={`${APP_NAME} CTRM architecture diagram`}>
              <div className="menu-help-architecture-boundary">
                <div className="menu-help-architecture-boundary-head">
                  <span className="menu-help-architecture-boundary-badge">Forward Deployed</span>
                  <p className="menu-help-architecture-boundary-title">Embedded in Client Environment</p>
                </div>
                <div className="menu-help-architecture-boundary-stack">
                  <div className="menu-help-architecture-node menu-help-architecture-node-primary">
                    <span className="menu-help-architecture-badge">Experience Layer</span>
                    <div className="menu-help-architecture-head">
                      <span className="menu-help-architecture-logo menu-help-architecture-logo-primary" aria-hidden="true">CC</span>
                      <p className="menu-help-architecture-title">{APP_NAME} Command Center</p>
                    </div>
                    <p className="menu-help-architecture-copy">Onboard, Configure, Build, Usage, Settings, Help.</p>
                  </div>
                  <div className="menu-help-architecture-arrow" aria-hidden="true">↓</div>
                  <div className="menu-help-architecture-node menu-help-architecture-node-secondary">
                    <span className="menu-help-architecture-badge">Application Layer</span>
                    <div className="menu-help-architecture-head">
                      <span className="menu-help-architecture-logo menu-help-architecture-logo-secondary" aria-hidden="true">SE</span>
                      <p className="menu-help-architecture-title">{APP_NAME} Engine</p>
                    </div>
                    <p className="menu-help-architecture-copy">Serves feature metadata, current user, specs, and runtime actions.</p>
                  </div>
                  <div className="menu-help-architecture-arrow" aria-hidden="true">↓</div>
                  <div className="menu-help-architecture-node menu-help-architecture-node-secondary">
                    <span className="menu-help-architecture-badge">Knowledge Layer</span>
                    <div className="menu-help-architecture-head">
                      <span className="menu-help-architecture-logo menu-help-architecture-logo-secondary" aria-hidden="true">KB</span>
                      <p className="menu-help-architecture-title">CTRM Knowledge Bank</p>
                    </div>
                    <p className="menu-help-architecture-copy">Provides domain context, implementation patterns, and reusable trading technology knowledge to the delivery workflow.</p>
                  </div>
                  <div className="menu-help-architecture-arrow" aria-hidden="true">↓</div>
                  <div className="menu-help-architecture-node menu-help-architecture-node-secondary">
                    <span className="menu-help-architecture-badge">Delivery Layer</span>
                    <div className="menu-help-architecture-head">
                      <span className="menu-help-architecture-logo menu-help-architecture-logo-secondary" aria-hidden="true">SD</span>
                      <p className="menu-help-architecture-title">SDD Framework</p>
                    </div>
                    <p className="menu-help-architecture-copy">Applies the spec-driven delivery model that structures requirements, plans, tasks, and implementation flow.</p>
                  </div>
                </div>
              </div>
              <div className="menu-help-architecture-arrow" aria-hidden="true">↓</div>
              <div className="menu-help-architecture-node menu-help-architecture-node-accent">
                <span className="menu-help-architecture-badge">Execution Layer</span>
                <div className="menu-help-architecture-head">
                  <span className="menu-help-architecture-logo menu-help-architecture-logo-accent" aria-hidden="true">CLI</span>
                  <p className="menu-help-architecture-title">Development Agent CLI</p>
                </div>
                <p className="menu-help-architecture-copy">Executes AI-assisted development and orchestration commands invoked by the engine workflow, using frameworks like Copilot, Codex or Claude.</p>
              </div>
              <div className="menu-help-architecture-arrow" aria-hidden="true">↓</div>
              <div className="menu-help-architecture-node menu-help-architecture-node-accent">
                <span className="menu-help-architecture-badge">Intelligence Layer</span>
                <div className="menu-help-architecture-head">
                  <span className="menu-help-architecture-logo menu-help-architecture-logo-accent" aria-hidden="true">AI</span>
                  <p className="menu-help-architecture-title">LLM Models</p>
                </div>
                <p className="menu-help-architecture-copy">Provide reasoning, generation, planning, and explanation capabilities behind the CLI-driven automation.</p>
              </div>
            </div>
          </div>
        ) : null}
        <button
          type="button"
          className={`menu-help-link menu-help-toggle ${complianceExpanded ? 'menu-help-toggle-expanded' : ''}`}
          onClick={toggleCompliance}
          aria-expanded={complianceExpanded}
        >
          <span>SOC Compliance</span>
          <span aria-hidden="true">{complianceExpanded ? '−' : '+'}</span>
        </button>
        {complianceExpanded ? (
          <div className="menu-help-compliance-panel">
            <div className="menu-help-compliance-header">
              <p className="menu-help-faq-answer">Live assessment of this instance against common SOC 2-style trust service controls.</p>
              <div className="menu-help-compliance-actions">
                <button type="button" className="menu-help-compliance-refresh" onClick={() => void loadComplianceAssessment()} disabled={complianceLoading}>
                  {complianceLoading ? 'Assessing...' : 'Re-run assessment'}
                </button>
                <button type="button" className="menu-help-compliance-refresh" onClick={downloadCompliancePdf} disabled={!complianceResult}>
                  Download PDF report
                </button>
              </div>
            </div>
            {complianceError ? <p className="error-text">{complianceError}</p> : null}
            {!complianceError && !complianceResult ? <p className="menu-help-faq-answer">{complianceLoading ? 'Running live assessment...' : 'No assessment run yet.'}</p> : null}
            {complianceResult ? (
              <>
                <div className="menu-help-compliance-summary">
                  <span className="menu-help-compliance-summary-item menu-help-compliance-summary-pass">{complianceResult.summary.pass} passing</span>
                  <span className="menu-help-compliance-summary-item menu-help-compliance-summary-warn">{complianceResult.summary.warn} need review</span>
                  <span className="menu-help-compliance-summary-item menu-help-compliance-summary-fail">{complianceResult.summary.fail} failing</span>
                  <span className="menu-help-faq-answer menu-help-compliance-timestamp">Assessed {new Date(complianceResult.generatedAt).toLocaleString()}</span>
                </div>
                <div className="menu-help-compliance-list">
                  {complianceResult.controls.map((control) => (
                    <div key={control.id} className="menu-help-compliance-row">
                      <div className="menu-help-compliance-row-head">
                        <span className={`menu-help-compliance-badge menu-help-compliance-badge-${control.status}`}>{STATUS_LABELS[control.status]}</span>
                        <div>
                          <p className="menu-help-compliance-name">{control.name}</p>
                          <p className="menu-help-compliance-category">{control.category}</p>
                        </div>
                      </div>
                      <p className="menu-help-faq-answer">{control.detail}</p>
                    </div>
                  ))}
                </div>
              </>
            ) : null}
          </div>
        ) : null}
        <a className="menu-help-link" href={APP_URL} target="_blank" rel="noreferrer">About {APP_NAME}</a>
      </div>
    </section>
  );
}
