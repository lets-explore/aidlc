import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useToastService } from '../services/toast.service';
import { APP_NAME } from '../constants/branding';

function renderMarkdownInline(value: string): ReactNode[] {
  const tokens = value.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g);

  return tokens.filter(Boolean).map((token, index) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return <strong key={index}>{token.slice(2, -2)}</strong>;
    }

    if (token.startsWith('*') && token.endsWith('*')) {
      return <em key={index}>{token.slice(1, -1)}</em>;
    }

    if (token.startsWith('`') && token.endsWith('`')) {
      return <code key={index}>{token.slice(1, -1)}</code>;
    }

    const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <a key={index} href={linkMatch[2]} target="_blank" rel="noreferrer">
          {linkMatch[1]}
        </a>
      );
    }

    return <span key={index}>{token}</span>;
  });
}

function MarkdownResponse({ content }: { content: string }) {
  const lines = content.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let code: string[] = [];
  let inCodeBlock = false;

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      blocks.push(<p key={`paragraph-${blocks.length}`}>{renderMarkdownInline(paragraph.join(' '))}</p>);
      paragraph = [];
    }
  };

  const flushList = () => {
    if (list.length > 0) {
      blocks.push(
        <ul key={`list-${blocks.length}`}>
          {list.map((item, index) => <li key={index}>{renderMarkdownInline(item)}</li>)}
        </ul>
      );
      list = [];
    }
  };

  lines.forEach((line) => {
    if (line.trim().startsWith('```')) {
      flushParagraph();
      flushList();
      inCodeBlock = !inCodeBlock;
      if (!inCodeBlock) {
        blocks.push(<pre key={`code-${blocks.length}`}><code>{code.join('\n')}</code></pre>);
        code = [];
      }
      return;
    }

    if (inCodeBlock) {
      code.push(line);
      return;
    }

    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      flushParagraph();
      flushList();
      const Heading = `h${headingMatch[1].length}` as 'h1' | 'h2' | 'h3' | 'h4';
      blocks.push(<Heading key={`heading-${blocks.length}`}>{renderMarkdownInline(headingMatch[2])}</Heading>);
      return;
    }

    const listMatch = line.match(/^\s*[-*]\s+(.+)$/);
    if (listMatch) {
      flushParagraph();
      list.push(listMatch[1]);
      return;
    }

    if (!line.trim()) {
      flushParagraph();
      flushList();
      return;
    }

    paragraph.push(line.trim());
  });

  flushParagraph();
  flushList();
  if (inCodeBlock && code.length > 0) {
    blocks.push(<pre key={`code-${blocks.length}`}><code>{code.join('\n')}</code></pre>);
  }

  return <div className="adapt-response-markdown">{blocks}</div>;
}

type AdaptStep = {
  key: 'scan' | 'bootstrap' | 'validate' | 'migrate';
  title: string;
  description: string;
};

type AdaptState = {
  activeStepKey: AdaptStep['key'];
  runningStepKey: AdaptStep['key'] | null;
  completedStepKeys: AdaptStep['key'][];
  lastTriggered: string;
  lastUpdated: string;
  pendingInteraction?: {
    step: AdaptStep['key'];
    sessionId: string;
    promptQuestion?: string;
    options?: string[];
    message: string;
  };
};

type AdaptResponse = {
  ok: boolean;
  adapt: AdaptState;
  error?: string;
};

type AdaptMenuViewProps = {
  baseUrl: string;
  currentUserKid: string;
};

const adaptSteps: AdaptStep[] = [
  {
    key: 'scan',
    title: 'Scan',
    description: 'Inspect codebase structure, dependencies, and integration seams before adaptation.'
  },
  {
    key: 'bootstrap',
    title: 'Bootstrap',
    description: 'Generate baseline adaptation assets, templates, and environment alignment scaffolding.'
  },
  {
    key: 'validate',
    title: 'Validate',
    description: 'Execute validation checks for compatibility, policy rules, and technical constraints.'
  },
  {
    key: 'migrate',
    title: 'Migrate',
    description: 'Generate specifications from already implemented features, following the architecture guidelines scanned as part of this process itself.'
  }
];

export default function AdaptMenuView({ baseUrl, currentUserKid }: AdaptMenuViewProps) {
  const [activeStepKey, setActiveStepKey] = useState<AdaptStep['key']>('scan');
  const [runningStepKey, setRunningStepKey] = useState<AdaptStep['key'] | null>(null);
  const [completedStepKeys, setCompletedStepKeys] = useState<AdaptStep['key'][]>([]);
  const [pendingInteraction, setPendingInteraction] = useState<AdaptState['pendingInteraction']>();
  const [pendingAnswer, setPendingAnswer] = useState('');
  const [responding, setResponding] = useState(false);
  const [loadingState, setLoadingState] = useState(false);
  const [successResponse, setSuccessResponse] = useState('');
  const { showErrorToast, showInfoToast, Toast } = useToastService({ durationMs: 5000, className: 'security-toast' });

  const normalizedBaseUrl = useMemo(() => baseUrl.replace(/\/$/, ''), [baseUrl]);

  const applyAdaptState = useCallback((state: AdaptState, notify = false): void => {
    setActiveStepKey(state.activeStepKey);
    setRunningStepKey(state.runningStepKey);
    setCompletedStepKeys(Array.isArray(state.completedStepKeys) ? state.completedStepKeys : []);
    setPendingInteraction(state.pendingInteraction);
    setPendingAnswer('');

    const message = String(state.lastTriggered || '').trim();
    if (notify && message && message !== 'No step triggered yet.') {
      showInfoToast(message);
    }
  }, [showInfoToast]);

  const parseJsonOrThrow = useCallback(async <T,>(response: Response): Promise<T> => {
    const payload = (await response.json()) as T;
    if (!response.ok) {
      const maybeError = payload as { error?: string };
      throw new Error(maybeError.error || `Request failed with status ${response.status}`);
    }

    return payload;
  }, []);

  const request = useCallback(
    async <T,>(path: string, init?: RequestInit): Promise<T> => {
      const response = await fetch(`${normalizedBaseUrl}${path}`, {
        ...init,
        headers: {
          'Content-Type': 'application/json',
          'x-user-kid': currentUserKid || 'system-user',
          ...(init?.headers || {})
        }
      });

      return parseJsonOrThrow<T>(response);
    },
    [currentUserKid, normalizedBaseUrl, parseJsonOrThrow]
  );

  const loadAdaptState = useCallback(async (): Promise<void> => {
    setLoadingState(true);
    try {
      const result = await request<AdaptResponse>('/api/adapt');
      applyAdaptState(result.adapt);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
    } finally {
      setLoadingState(false);
    }
  }, [applyAdaptState, request, showErrorToast]);

  useEffect(() => {
    void loadAdaptState();
  }, [loadAdaptState]);

  const completedCount = completedStepKeys.length;
  const totalSteps = adaptSteps.length;
  const progressRatio = totalSteps > 0 ? completedCount / totalSteps : 0;
  const donutRadius = 33;
  const donutCircumference = 2 * Math.PI * donutRadius;
  const donutOffset = donutCircumference * (1 - progressRatio);

  const stepStateMap = useMemo(() => {
    return adaptSteps.reduce<Record<AdaptStep['key'], 'running' | 'completed' | 'active' | 'pending'>>((result, step) => {
      if (runningStepKey === step.key) {
        result[step.key] = 'running';
        return result;
      }

      if (completedStepKeys.includes(step.key)) {
        result[step.key] = 'completed';
        return result;
      }

      if (activeStepKey === step.key) {
        result[step.key] = 'active';
        return result;
      }

      result[step.key] = 'pending';
      return result;
    }, {
      scan: 'active',
      bootstrap: 'pending',
      validate: 'pending',
      'migrate': 'pending'
    });
  }, [activeStepKey, completedStepKeys, runningStepKey]);

  async function onTriggerStep(step: AdaptStep): Promise<void> {
    if (runningStepKey || step.key !== activeStepKey) {
      showErrorToast(`Cannot trigger ${step.title} yet. Complete steps in sequence.`);
      return;
    }

    if (pendingInteraction) {
      showErrorToast('Answer the current adaptation prompt before starting another step.');
      return;
    }

    setRunningStepKey(step.key);

    try {
      const result = await request<AdaptResponse>(`/api/adapt/steps/${encodeURIComponent(step.key)}/trigger`, {
        method: 'POST'
      });

      applyAdaptState(result.adapt);
      setSuccessResponse(String(result.adapt.lastTriggered || '').trim());
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setRunningStepKey(null);
      showErrorToast(message);
    }
  }

  function normalizeOptionAnswer(option: string): string {
    const optionText = String(option || '').trim();
    const colonIndex = optionText.indexOf(':');
    if (colonIndex > -1 && colonIndex < optionText.length - 1) {
      return optionText.slice(colonIndex + 1).replace(/\*\*/g, '').trim();
    }

    return optionText.replace(/\*\*/g, '').trim();
  }

  function getConciseOptionLabel(option: string): string | null {
    const match = String(option || '').match(/option\s+([a-z])/i);
    return match ? match[1].toUpperCase() : null;
  }

  async function onRespondToPrompt(answerText: string): Promise<void> {
    const sessionId = String(pendingInteraction?.sessionId ?? '').trim();
    const answer = String(answerText || '').trim();

    if (!sessionId) {
      showErrorToast('No active adaptation prompt session was found.');
      return;
    }

    if (!answer) {
      showErrorToast('Provide an answer to continue adaptation.');
      return;
    }

    setResponding(true);
    try {
      const result = await request<AdaptResponse>('/api/adapt/steps/respond', {
        method: 'POST',
        body: JSON.stringify({
          sessionId,
          answer
        })
      });

      applyAdaptState(result.adapt);
      setSuccessResponse(String(result.adapt.lastTriggered || '').trim());
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
    } finally {
      setResponding(false);
    }
  }

  async function onResetAdaptation(): Promise<void> {
    const confirmed = window.confirm('Reset adaptation and start again from the first step?');
    if (!confirmed) {
      return;
    }

    setLoadingState(true);
    try {
      const result = await request<AdaptResponse>('/api/adapt/reset', {
        method: 'POST'
      });

      applyAdaptState(result.adapt, true);
      showInfoToast('Adaptation reset. You can start from Scan again.');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
    } finally {
      setLoadingState(false);
    }
  }

  function getStepStateLabel(step: AdaptStep): string {
    const state = stepStateMap[step.key];
    if (state === 'running') {
      return 'Running';
    }
    if (state === 'completed') {
      return 'Completed';
    }
    if (state === 'active') {
      return 'Current';
    }
    return 'Locked';
  }

  function isStepExecutable(step: AdaptStep): boolean {
    const isCurrentStep = step.key === activeStepKey;
    const isCompletedStep = completedStepKeys.includes(step.key);
    return (isCurrentStep || isCompletedStep) && runningStepKey === null && !loadingState && !pendingInteraction && !responding;
  }

  return (
    <section className="panel menu-panel">
      <div className="menu-view-card">
        <h3>Adaptation Workflow</h3>
        <p className="menu-subtitle">Let {APP_NAME} learn from your existing implementation.</p>

        <div className="adapt-progress-row" aria-label="Adapt progress">
          <div className="adapt-progress-visual">
            <div className="adapt-progress-donut" role="img" aria-label={`Progress ${completedCount}/${totalSteps}`}>
              <svg viewBox="0 0 84 84" aria-hidden="true" focusable="false">
                <circle className="adapt-progress-track" cx="42" cy="42" r={donutRadius} />
                <circle
                  className="adapt-progress-ring"
                  cx="42"
                  cy="42"
                  r={donutRadius}
                  style={{
                    strokeDasharray: donutCircumference,
                    strokeDashoffset: donutOffset
                  }}
                />
              </svg>
              <span className="adapt-progress-value">{completedCount}/{totalSteps}</span>
            </div>

            <p className="flow-caption adapt-progress-caption">
              Progress: <strong>{completedCount}/{totalSteps}</strong>
            </p>
          </div>

          <button
            type="button"
            className="adapt-reset-button"
            onClick={() => void onResetAdaptation()}
            disabled={loadingState || responding}
          >
            Reset to Scan
          </button>
        </div>

        <div className="adapt-flow" role="list" aria-label="Adapt flow steps">
          {adaptSteps.map((step, index) => (
            <button
              key={step.key}
              type="button"
              className={`adapt-step adapt-step-button adapt-step-${stepStateMap[step.key]}`}
              role="listitem"
              disabled={!isStepExecutable(step)}
              onClick={() => onTriggerStep(step)}
            >
              <div className="adapt-step-index" aria-hidden="true">{index + 1}</div>
              <div className="adapt-step-content">
                <div className="adapt-step-head">
                  <h4>{step.title}</h4>
                  <span className="adapt-step-state">{getStepStateLabel(step)}</span>
                </div>
                <p>{step.description}</p>
              </div>
            </button>
          ))}
        </div>

        {pendingInteraction ? (
          <div className="menu-view-card" aria-live="polite">
            <h4>Input Required</h4>
            <p>{pendingInteraction.promptQuestion || 'Provide your response to continue adaptation.'}</p>

            {Array.isArray(pendingInteraction.options) && pendingInteraction.options.length > 0 ? (
              <div className="adapt-flow adapt-prompt-options" role="list" aria-label="Adaptation prompt options">
                {pendingInteraction.options.map((option, index) => (
                  <button
                    key={`${option}-${index}`}
                    type="button"
                    className="adapt-step adapt-step-button adapt-step-active adapt-option-button"
                    role="listitem"
                    disabled={responding}
                    onClick={() => onRespondToPrompt(getConciseOptionLabel(option) || normalizeOptionAnswer(option))}
                  >
                    <div className="adapt-step-content">
                      <p>{option}</p>
                    </div>
                  </button>
                ))}
              </div>
            ) : null}

            <div className="settings-form-row">
              <input
                type="text"
                value={pendingAnswer}
                onChange={(event) => setPendingAnswer(event.target.value)}
                placeholder="Type your response"
                disabled={responding}
              />
              <button
                type="button"
                className="settings-action-button"
                onClick={() => onRespondToPrompt(pendingAnswer)}
                disabled={responding || !pendingAnswer.trim()}
              >
                {responding ? 'Submitting...' : 'Submit Response'}
              </button>
            </div>
          </div>
        ) : null}

        {successResponse ? (
          <div className="adapt-response-modal-overlay" role="presentation" onClick={() => setSuccessResponse('')}>
            <div
              className="adapt-response-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="adapt-response-title"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="adapt-response-modal-header">
                <h3 id="adapt-response-title">Adaptation Response</h3>
                <button
                  type="button"
                  className="prompt-modal-close"
                  aria-label="Close adaptation response"
                  onClick={() => setSuccessResponse('')}
                >
                  ×
                </button>
              </div>
              <div className="adapt-response-modal-content">
                <MarkdownResponse content={successResponse} />
              </div>
              <div className="prompt-modal-actions">
                <button type="button" className="prompt-modal-button" onClick={() => setSuccessResponse('')}>
                  Close
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {Toast}
      </div>
    </section>
  );
}