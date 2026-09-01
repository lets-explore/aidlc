import { FormEvent, useEffect, useState } from 'react';
import { APP_NAME } from '../constants/branding';

type FlowState = {
  label: string;
  status: 'completed' | 'pending';
};

type FeatureRecord = {
  feature: string;
  fileName: string;
  path: string;
  createdAt: string;
  updatedAt: string;
};

type AgentResponse = {
  step: string;
  agent: string;
  response: string;
  timestamp: string;
};

const BUILD_FLOW_STATES: FlowState[] = [
  { label: 'Spec', status: 'pending' },
  { label: 'Plan', status: 'pending' },
  { label: 'Tasks', status: 'pending' },
  { label: 'Implement', status: 'pending' },
  { label: 'Test', status: 'pending' },
  { label: 'Code Review', status: 'pending' }
];

const AGENT_RESPONSES: AgentResponse[] = [
  { step: 'Spec', agent: 'Specification Agent', response: 'Clarified ambiguities in authentication flow. Defined exact OAuth2 provider list (Google, GitHub, Microsoft). Specified token expiration policy (1 hour access, 7 day refresh). Added requirement for HTTPS enforcement.', timestamp: '14:25:17' },
  { step: 'Plan', agent: 'Design Agent', response: 'Proposed microservice architecture: Auth Service handles OAuth flow, Token Service manages JWT tokens, User Service maintains profiles. Using PostgreSQL for persistence, Redis for token cache. API endpoints: /auth/login, /auth/callback, /auth/refresh.', timestamp: '14:28:05' },
  { step: 'Tasks', agent: 'Planner Agent', response: 'Sequenced implementation into 5 phases: (1) Setup OAuth clients (2h), (2) Implement token handlers (4h), (3) User service integration (3h), (4) Testing suite (2h), (5) Deployment (1h). Critical path: OAuth setup → token handling → integration.', timestamp: '14:30:22' },
  { step: 'Implement', agent: 'Development Agent', response: 'Completed OAuth flow implementation. Added Google and GitHub providers. Implemented JWT token generation with HS256 algorithm. Created token refresh mechanism with sliding window. All endpoints secured with middleware. Code committed with 12 new files, 2,847 lines added.', timestamp: '14:32:18' },
  { step: 'Test', agent: 'Test Agent', response: 'Executed comprehensive test suite: 34 unit tests (100% pass), 8 integration tests (100% pass), 5 security tests (100% pass). Coverage: 87%. Verified token expiration, refresh flow, provider failover, and HTTPS enforcement. No regressions detected.', timestamp: '14:36:44' },
  { step: 'Code Review', agent: 'Code Review Agent', response: 'Code review complete. Quality: High. Security: No vulnerabilities found. Performance: Token caching reduces latency by 60%. Standards: Follows project conventions. Recommendations: Consider rate limiting on token refresh endpoint. Minor: Add JSDoc comments to token utility functions.', timestamp: '14:40:33' },
];

const AGENT_APPROVAL_PROMPTS: Record<string, string> = {
  Spec: `Enable ${APP_NAME} Agent to clarify and finalize the feature specifications?`,
  Plan: `Enable ${APP_NAME} Agent to generate a sequenced implementation plan for this feature?`,
  Tasks: `Enable ${APP_NAME} Agent to break down the feature into actionable tasks?`,
  Implement: `Enable ${APP_NAME} Agent to implement the feature based on the approved plan?`,
  Test: `Enable ${APP_NAME} Agent to generate and execute a test suite for this feature?`,
  'Code Review': `Enable ${APP_NAME} Agent to perform a code review on the implemented changes?`
};

type BuildMenuViewProps = {
  storyNumber: string;
  storyInputError: string;
  activeStoryNumber: string;
  selectedFeature: FeatureRecord | null;
  specLoading: boolean;
  flowStates: FlowState[];
  setStoryNumber: (value: string) => void;
  onStartStoryForDevelopment: (event: FormEvent) => void;
};

export default function BuildMenuView({
  storyNumber,
  storyInputError,
  activeStoryNumber,
  selectedFeature,
  flowStates,
  setStoryNumber,
  onStartStoryForDevelopment
}: BuildMenuViewProps) {
  const [approvalStates, setApprovalStates] = useState<Record<string, 'approved' | 'rejected' | null>>({});
  const [triggeredSteps, setTriggeredSteps] = useState<Record<string, boolean>>({});
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [conversationHistory, setConversationHistory] = useState<Array<{ id: string; step: string; text: string; timestamp: string }>>([]);
  const [currentTriggeredStep, setCurrentTriggeredStep] = useState<string | null>(null);

  const featureStarted = Boolean(activeStoryNumber);

  useEffect(() => {
    if (activeStoryNumber) {
      const timestamp = new Date().toTimeString().slice(0, 8);
      setConversationHistory([{
        id: 'feature-started',
        step: 'Intent',
        text: `Feature ${activeStoryNumber} details has been extracted from Azure DevOps and Feature intent has been drafted.`,
        timestamp
      }]);
      setCurrentTriggeredStep(null);
      setTriggeredSteps({});
      setApprovalStates({});
      setCompletedSteps([]);
    } else {
      setConversationHistory([]);
      setCurrentTriggeredStep(null);
      setTriggeredSteps({});
      setApprovalStates({});
      setCompletedSteps([]);
    }
  }, [activeStoryNumber]);

  function handleTrigger(stepLabel: string): void {
    const timestamp = new Date().toTimeString().slice(0, 8);
    const agentResponse = AGENT_RESPONSES.find((r) => r.step === stepLabel);
    setTriggeredSteps((prev) => ({ ...prev, [stepLabel]: true }));
    setCurrentTriggeredStep(stepLabel);
    if (agentResponse) {
      setConversationHistory((prev) => [
        ...prev,
        { id: `${stepLabel}-${timestamp}`, step: stepLabel, text: agentResponse.response, timestamp }
      ]);
    }
  }

  const currentAgentResponse = currentTriggeredStep
    ? (AGENT_RESPONSES.find((r) => r.step === currentTriggeredStep) ?? null)
    : null;
  const currentApprovalState = currentTriggeredStep ? (approvalStates[currentTriggeredStep] ?? null) : null;

  const handleApprove = () => {
    if (!currentTriggeredStep) return;
    setApprovalStates((prev) => ({ ...prev, [currentTriggeredStep]: 'approved' }));
    setCompletedSteps((prev) => [...prev, currentTriggeredStep]);
    setCurrentTriggeredStep(null);
  };

  const handleReject = () => {
    if (!currentTriggeredStep) return;
    setApprovalStates((prev) => ({ ...prev, [currentTriggeredStep]: 'rejected' }));
  };

  return (
    <div className="menu-view-grid">
      <div className="build-left-stack">
        <section className="panel new-story-panel">
          <div className="menu-view-card">
            <form className="story-form" onSubmit={onStartStoryForDevelopment}>
              <label htmlFor="story-number">Feature Number</label>
              <input
                id="story-number"
                value={storyNumber}
                onChange={(event) => setStoryNumber(event.target.value)}
                placeholder="Ex: FEATURE-204"
              />
              <button type="submit">Start Feature Development</button>
            </form>
            {storyInputError ? <p className="error-text">{storyInputError}</p> : null}
            {activeStoryNumber ? (
              <p className="story-active-text">
                Active new feature: <strong>{activeStoryNumber}</strong>
              </p>
            ) : (
              <p className="empty-text">No feature selected yet.</p>
            )}
          </div>
        </section>

        <section className="panel flow-panel">
          <div className="menu-view-card">
            <h3>Implementation Flow</h3>
            {selectedFeature && (
              <p className="flow-caption">
                Selected Spec: <strong>{selectedFeature.feature}</strong>
              </p>
            )}
            
            <div className="flow-list">
              {(() => {
                let firstPendingFound = false;
                return BUILD_FLOW_STATES.map((state, index) => {
                  const completedState = flowStates.find((fs) => fs.label === state.label);
                  const status = (completedState?.status === 'completed' || completedSteps.includes(state.label)) ? 'completed' : state.status;
                  const isFirstPending = !firstPendingFound && status === 'pending';
                  if (isFirstPending) firstPendingFound = true;
                  const isTriggered = triggeredSteps[state.label] || false;
                  return (
                    <div key={state.label} className={`flow-state flow-${status}`}>
                      <div className="flow-node">{index + 1}</div>
                      <div>
                        <h3>{state.label}</h3>
                        <p>{status === 'completed' ? 'Executed' : 'Pending'}</p>
                      </div>
                      {isFirstPending && featureStarted && (
                        <button
                          type="button"
                          className={`flow-trigger-btn${isTriggered ? ' flow-trigger-btn-active' : ''}`}
                          onClick={() => handleTrigger(state.label)}
                          title={isTriggered ? 'Triggered' : `Trigger ${state.label}`}
                        >
                          {isTriggered ? '▶ Running' : '▶ Trigger'}
                        </button>
                      )}
                    </div>
                  );
                });
              })()}
            </div>
          </div>
        </section>
      </div>

      <div className="agent-response-panel">
        <section className="panel menu-view-card">
          <h3>Agent Approval</h3>
          {currentAgentResponse ? (
            <>
              <div className="agent-response-header">
                <span className="agent-step-label">{currentAgentResponse.step}</span>
                <span className="agent-timestamp">{currentAgentResponse.timestamp}</span>
              </div>

              <div className="agent-approval-status">
                {currentApprovalState ? (
                  <span className={`agent-approval-badge agent-approval-${currentApprovalState}`}>
                    {currentApprovalState === 'approved' ? '✓ Approved' : '✗ Rejected'}
                  </span>
                ) : (
                  <span className="agent-approval-badge agent-approval-pending">Pending Approval</span>
                )}
              </div>

              <div className="agent-approval-buttons">
                <p className="agent-approval-prompt">
                  {AGENT_APPROVAL_PROMPTS[currentAgentResponse.step] ?? `Enable ${APP_NAME} Agent to proceed with this step?`}
                </p>
                <button
                  type="button"
                  onClick={handleApprove}
                  className={`agent-approval-button agent-approve-btn ${currentApprovalState === 'approved' ? 'agent-approval-active' : ''}`}
                >
                  ✓ Approve
                </button>
                <button
                  type="button"
                  onClick={handleReject}
                  className={`agent-approval-button agent-reject-btn ${currentApprovalState === 'rejected' ? 'agent-approval-active' : ''}`}
                >
                  ✗ Reject
                </button>
              </div>
            </>
          ) : (
            <p className="empty-text">
              {featureStarted ? 'Trigger a step to review and approve.' : 'Start a feature to begin the workflow.'}
            </p>
          )}
        </section>

        <section className="panel menu-view-card">
          <h3>Conversation History</h3>
          {conversationHistory.length > 0 ? (
            <div className="agent-history-list">
              {[...conversationHistory].reverse().map((entry) => (
                <div key={entry.id} className="agent-history-entry">
                  <div className="agent-history-meta">
                    <span className="agent-step-label">{entry.step}</span>
                    <span className="agent-timestamp">{entry.timestamp}</span>
                  </div>
                  <p className="agent-history-text">{entry.text}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-text">No conversation history yet.</p>
          )}
        </section>
      </div>
    </div>
  );
}
