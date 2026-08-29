import { Response } from 'express';
import { TOKEN_LIMIT_EXCEEDED_CODE } from '../services/github-copilot-session.service';

export function isTokenLimitExceededError(error: unknown): error is Error & { code: string } {
  return Boolean(error) && typeof error === 'object' && (error as { code?: unknown }).code === TOKEN_LIMIT_EXCEEDED_CODE;
}

// Surfaces token-limit errors verbatim instead of masking them behind a generic message.
export function respondWithAgentError(res: Response, error: unknown, fallbackMessage: string): void {
  if (isTokenLimitExceededError(error)) {
    res.status(429).json({ ok: false, error: error.message });
    return;
  }

  const details = error instanceof Error ? error.message : String(error);
  res.status(500).json({ ok: false, error: fallbackMessage, details });
}
