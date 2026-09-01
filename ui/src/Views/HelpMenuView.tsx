import { useState } from 'react';
import { APP_NAME, APP_NAME_TITLE_CASE, APP_URL } from '../constants/branding';

export default function HelpMenuView() {
  const [faqExpanded, setFaqExpanded] = useState(false);
  const [architectureExpanded, setArchitectureExpanded] = useState(false);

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
        <a className="menu-help-link" href={APP_URL} target="_blank" rel="noreferrer">About {APP_NAME}</a>
      </div>
    </section>
  );
}
