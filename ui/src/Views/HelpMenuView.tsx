import { useCallback, useEffect, useMemo, useState } from 'react';
import { APP_NAME, APP_NAME_TITLE_CASE } from '../constants/branding';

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

type VersionInfo = { version: string; available: boolean };
type AboutVersions = { engine: VersionInfo; ui: VersionInfo; copilotCli: VersionInfo; speckit: VersionInfo; azureCli: VersionInfo };
type AboutResponse = { ok: boolean; versions: AboutVersions; error?: string };

const VERSION_ITEMS: Array<{ key: keyof AboutVersions; label: string }> = [
  { key: 'engine', label: 'Engine' },
  { key: 'ui', label: 'UI' },
  { key: 'copilotCli', label: 'GitHub Copilot CLI' },
  { key: 'speckit', label: 'Spec Kit framework' },
  { key: 'azureCli', label: 'Azure CLI' }
];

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
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [aboutLoading, setAboutLoading] = useState(false);
  const [aboutVersions, setAboutVersions] = useState<AboutVersions | null>(null);
  const normalizedBaseUrl = useMemo(() => baseUrl.replace(/\/$/, ''), [baseUrl]);

  const faqItems = [
    {
      question: 'What is the main workflow in this product?',
      answer: 'Connect a repository in Onboarding, establish the project Constitution, then use Implementation to run the spec-driven delivery flow from specification through planning, task generation, and implementation.'
    },
    {
      question: 'How do I start working with a repository?',
      answer: 'Use Onboarding to connect the repository, configure the required framework credentials, and confirm the workspace. After onboarding, the workflow menus can operate against that connected repository.'
    },
    {
      question: 'When should I use Implementation, Bug Fix, or Brownfield Adaptation?',
      answer: 'Use Implementation for a new feature or user story, Bug Fix to drive a defect through the same controlled build and resume flow, and Brownfield Adaptation to analyze and bring an existing codebase into the delivery workflow.'
    },
    {
      question: 'What does the Constitution control?',
      answer: 'The Constitution records the project-level engineering principles and constraints that guide generated specifications, plans, tasks, and implementation decisions.'
    },
    {
      question: 'What is the Knowledge Graph used for?',
      answer: 'It provides an explorable view of relationships found across the repository and can be used to ask questions about architecture, symbols, dependencies, and project concepts before making changes.'
    },
    {
      question: 'How do I choose or configure the AI agent services?',
      answer: 'Use Agent Configuration to select the supported agent harness and configure its prompts and delivery behavior. The platform can route work through services such as GitHub Copilot and Codex while keeping the workflow interface consistent.'
    },
    {
      question: 'What is the difference between Security and App Settings?',
      answer: 'Security manages authenticated users, role assignments, and trusted network domains. App Settings manages the engine URL, display preferences, and local repository or workspace maintenance options.'
    },
    {
      question: 'Where can I review execution history and AI usage?',
      answer: 'Workflow History shows completed and active workflow runs. Token Usage shows model consumption and Copilot premium-interaction quota information, while OTLP Telemetry exposes exported trace data for operational analysis.'
    },
    {
      question: 'How does the SOC Compliance assessment work?',
      answer: 'Help runs a live assessment of license integrity, role assignments, CORS policy, secret redaction, workflow audit history, telemetry, and Copilot premium-interaction quota. You can re-run the assessment or print the result to a PDF report for review.'
    }
  ];

  const loadAboutVersions = useCallback(async (): Promise<void> => {
    setAboutLoading(true);
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/about/versions`, {
        headers: { 'x-user-kid': currentUserKid || 'system-user' }
      });
      const result = (await response.json()) as AboutResponse;
      if (!response.ok || !result.ok) throw new Error(result.error || `Request failed with status ${response.status}`);
      setAboutVersions(result.versions);
    } catch (error) {
      setComplianceError(error instanceof Error ? error.message : String(error));
    } finally {
      setAboutLoading(false);
    }
  }, [currentUserKid, normalizedBaseUrl]);

  useEffect(() => {
    if (aboutExpanded && !aboutVersions && !aboutLoading) void loadAboutVersions();
  }, [aboutExpanded, aboutLoading, aboutVersions, loadAboutVersions]);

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
              <p className="menu-help-faq-answer">A React/Vite web client communicates with a TypeScript Express engine that authenticates requests, orchestrates spec-driven workflows, and connects the workspace to repository platforms, agent services, and operational reporting.</p>
            </div>
            <div className="menu-help-architecture-grid" aria-label={`${APP_NAME} CTRM architecture diagram`}>
              <div className="menu-help-architecture-boundary">
                <div className="menu-help-architecture-boundary-head">
                  <span className="menu-help-architecture-boundary-badge">Client Environment</span>
                  <p className="menu-help-architecture-boundary-title">Browser-based command center</p>
                </div>
                <div className="menu-help-architecture-boundary-stack">
                  <div className="menu-help-architecture-node menu-help-architecture-node-primary">
                    <span className="menu-help-architecture-badge">Web Experience</span>
                    <div className="menu-help-architecture-head">
                      <span className="menu-help-architecture-logo menu-help-architecture-logo-primary" aria-hidden="true">UI</span>
                      <p className="menu-help-architecture-title">React/Vite client</p>
                    </div>
                    <p className="menu-help-architecture-copy">Provides Onboarding, Implementation, Bug Fix, Adaptation, Knowledge Graph, Usage, Security, Settings, and Help views.</p>
                  </div>
                  <div className="menu-help-architecture-arrow" aria-hidden="true">↓</div>
                  <div className="menu-help-architecture-node menu-help-architecture-node-secondary">
                    <span className="menu-help-architecture-badge">API Boundary</span>
                    <div className="menu-help-architecture-head">
                      <span className="menu-help-architecture-logo menu-help-architecture-logo-secondary" aria-hidden="true">API</span>
                      <p className="menu-help-architecture-title">Express engine</p>
                    </div>
                    <p className="menu-help-architecture-copy">Exposes REST endpoints for current-user data, onboarding, configuration, workflow jobs, repositories, usage, telemetry, history, and compliance.</p>
                  </div>
                  <div className="menu-help-architecture-arrow" aria-hidden="true">↓</div>
                  <div className="menu-help-architecture-node menu-help-architecture-node-secondary">
                    <span className="menu-help-architecture-badge">Security and Policy</span>
                    <div className="menu-help-architecture-head">
                      <span className="menu-help-architecture-logo menu-help-architecture-logo-secondary" aria-hidden="true">RB</span>
                      <p className="menu-help-architecture-title">Authentication and access control</p>
                    </div>
                    <p className="menu-help-architecture-copy">License checks, role-based authorization, trusted CORS origins, secret redaction, and Security configuration protect the API surface.</p>
                  </div>
                  <div className="menu-help-architecture-arrow" aria-hidden="true">↓</div>
                  <div className="menu-help-architecture-node menu-help-architecture-node-secondary">
                    <span className="menu-help-architecture-badge">Orchestration</span>
                    <div className="menu-help-architecture-head">
                      <span className="menu-help-architecture-logo menu-help-architecture-logo-secondary" aria-hidden="true">WF</span>
                      <p className="menu-help-architecture-title">Workflow controllers and services</p>
                    </div>
                    <p className="menu-help-architecture-copy">Coordinates Build and Bug Fix jobs, resume and kill actions, workflow history, workspace state, repository operations, notifications, and platform settings.</p>
                  </div>
                </div>
              </div>
              <div className="menu-help-architecture-arrow" aria-hidden="true">↓</div>
              <div className="menu-help-architecture-node menu-help-architecture-node-accent">
                <span className="menu-help-architecture-badge">Delivery Framework</span>
                <div className="menu-help-architecture-head">
                  <span className="menu-help-architecture-logo menu-help-architecture-logo-accent" aria-hidden="true">SDD</span>
                  <p className="menu-help-architecture-title">Spec-driven workflow</p>
                </div>
                <p className="menu-help-architecture-copy">Speckit structures requirements, specifications, plans, tasks, and implementation, with extensions such as Azure DevOps synchronization available through workflow hooks.</p>
              </div>
              <div className="menu-help-architecture-arrow" aria-hidden="true">↓</div>
              <div className="menu-help-architecture-node menu-help-architecture-node-accent">
                <span className="menu-help-architecture-badge">Agent and Repository Integrations</span>
                <div className="menu-help-architecture-head">
                  <span className="menu-help-architecture-logo menu-help-architecture-logo-accent" aria-hidden="true">AI</span>
                  <p className="menu-help-architecture-title">Harnesses and workspace adapters</p>
                </div>
                <p className="menu-help-architecture-copy">A common agent interface routes work to GitHub Copilot or Codex services, while repository and workspace services manage connected source, artifacts, and execution context.</p>
              </div>
              <div className="menu-help-architecture-arrow" aria-hidden="true">↓</div>
              <div className="menu-help-architecture-node menu-help-architecture-node-accent">
                <span className="menu-help-architecture-badge">Operations</span>
                <div className="menu-help-architecture-head">
                  <span className="menu-help-architecture-logo menu-help-architecture-logo-accent" aria-hidden="true">OBS</span>
                  <p className="menu-help-architecture-title">Usage, telemetry, and compliance</p>
                </div>
                <p className="menu-help-architecture-copy">Token and premium-interaction usage, OTLP traces, workflow audit history, and live SOC-style checks provide visibility into execution and platform health.</p>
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
        <button
          type="button"
          className={`menu-help-link menu-help-toggle ${aboutExpanded ? 'menu-help-toggle-expanded' : ''}`}
          onClick={() => setAboutExpanded((current) => !current)}
          aria-expanded={aboutExpanded}
        >
          <span>About {APP_NAME}</span>
          <span aria-hidden="true">{aboutExpanded ? '−' : '+'}</span>
        </button>
        {aboutExpanded ? (
          <div className="menu-help-faq-panel">
            <p className="menu-help-architecture-kicker">System information</p>
            <div className="about-version-list" aria-label="Installed component versions">
              {VERSION_ITEMS.map((item) => {
                const info = aboutVersions?.[item.key];
                return (
                  <div className="about-version-row" key={item.key}>
                    <span className="about-version-label">{item.label}</span>
                    <span className={`about-version-value ${info?.available === false ? 'is-unavailable' : ''}`}>
                      {aboutLoading ? 'Loading...' : info?.version || 'Unavailable'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
