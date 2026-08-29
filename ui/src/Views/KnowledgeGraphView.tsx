import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useToastService } from '../services/toast.service';

type KnowledgeGraphViewProps = {
  baseUrl: string;
  currentUserKid: string;
};

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

type GraphChatResponse = {
  ok: boolean;
  response?: string;
  error?: string;
};

export default function KnowledgeGraphView({ baseUrl, currentUserKid }: KnowledgeGraphViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [chatError, setChatError] = useState('');
  const [graphFrameKey, setGraphFrameKey] = useState(0);
  const [graphReady, setGraphReady] = useState(false);
  const [graphChecking, setGraphChecking] = useState(true);
  const { showErrorToast, Toast } = useToastService({ durationMs: 6000, className: 'security-toast' });

  const normalizedBaseUrl = useMemo(() => baseUrl.replace(/\/$/, ''), [baseUrl]);
  const graphHtmlUrl = `${normalizedBaseUrl}/api/spadd/onboard/graphify/graph.html`;

  useEffect(() => {
    const controller = new AbortController();

    const checkGraphAvailability = async () => {
      setGraphChecking(true);
      try {
        const response = await fetch(graphHtmlUrl, {
          method: 'GET',
          headers: {
            'x-user-kid': currentUserKid || 'system-user'
          },
          signal: controller.signal
        });

        setGraphReady(response.ok);
      } catch {
        if (!controller.signal.aborted) {
          setGraphReady(false);
        }
      } finally {
        if (!controller.signal.aborted) {
          setGraphChecking(false);
        }
      }
    };

    void checkGraphAvailability();

    return () => {
      controller.abort();
    };
  }, [currentUserKid, graphFrameKey, graphHtmlUrl]);

  const sendMessage = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    const message = input.trim();
    if (!message || sending) {
      return;
    }

    setSending(true);
    setChatError('');
    setInput('');
    setMessages((previous) => [...previous, { role: 'user', content: message }]);

    try {
      const response = await fetch(`${normalizedBaseUrl}/api/spadd/onboard/graphify/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-kid': currentUserKid || 'system-user'
        },
        body: JSON.stringify({ message })
      });

      const payload = (await response.json()) as GraphChatResponse;
      if (!response.ok || !payload.ok) {
        throw new Error(payload.error || `Request failed with status ${response.status}`);
      }

      const reply = String(payload.response ?? '').trim() || 'No response returned.';
      setMessages((previous) => [...previous, { role: 'assistant', content: reply }]);
    } catch (error) {
      const messageText = error instanceof Error ? error.message : String(error);
      setChatError(messageText);
      setMessages((previous) => [
        ...previous,
        { role: 'assistant', content: `I could not query the knowledge graph: ${messageText}` }
      ]);
      showErrorToast(messageText);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="knowledge-graph-layout menu-panel">
      {Toast}
      <article className="knowledge-graph-panel">
        <div className="panel-title-row knowledge-graph-header">
          <h3>Knowledge Graph</h3>
          <button type="button" onClick={() => setGraphFrameKey((value) => value + 1)}>
            Refresh Graph
          </button>
        </div>

        <div className="knowledge-graph-frame-wrap">
          {graphChecking ? (
            <p className="empty-text knowledge-graph-placeholder">Checking knowledge graph availability...</p>
          ) : graphReady ? (
            <iframe
              key={graphFrameKey}
              title="Repository Knowledge Graph"
              src={graphHtmlUrl}
              className="knowledge-graph-frame"
            />
          ) : (
            <p className="empty-text knowledge-graph-placeholder">Knowledge Graph is not ready yet. This graph is only available when onboarding process is complete.</p>
          )}
        </div>
      </article>

      <article className="knowledge-chat-panel">
        <div className="panel-title-row knowledge-chat-header">
          <h3>Graph Chat</h3>
        </div>

        <div className="knowledge-chat-messages">
          {messages.length === 0 ? (
            <p className="empty-text">Ask questions about architecture, dependencies, and workflows from the graph.</p>
          ) : null}

          {messages.map((message, index) => (
            <div key={`${message.role}-${index}`} className={`knowledge-chat-bubble knowledge-chat-${message.role}`}>
              <p className="knowledge-chat-role">{message.role === 'user' ? 'You' : 'Graph'}</p>
              <p>{message.content}</p>
            </div>
          ))}
        </div>

        {chatError ? <p className="error-text">{chatError}</p> : null}

        <form className="knowledge-chat-form" onSubmit={sendMessage}>
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            rows={3}
            placeholder="Ask the knowledge graph..."
            disabled={sending}
          />
          <button type="submit" disabled={sending || !input.trim()}>
            {sending ? 'Sending...' : 'Send'}
          </button>
        </form>
      </article>
    </section>
  );
}
