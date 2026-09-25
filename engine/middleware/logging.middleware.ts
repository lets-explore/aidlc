import { ErrorRequestHandler, Request, RequestHandler } from 'express';
import fs from 'fs';
import os from 'os';
import path from 'path';
import winston from 'winston';

function getLogsDirectory(): string {
  const configured = String(process.env.SPADD_LOG_DIR ?? '').trim();
  return configured || path.join(os.homedir(), '.spadd', 'logs');
}

const logsDirectory = getLogsDirectory();
fs.mkdirSync(logsDirectory, { recursive: true });

const jsonLineFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.json()
);

const sensitiveResponseKeyPattern = /authorization|password|passphrase|secret|token|credential|private.?key|pat/i;

function sanitizeResponseValue(value: unknown, depth = 0): unknown {
  if (depth > 8) {
    return '[MAX_DEPTH]';
  }

  if (Array.isArray(value)) {
    return value.map((item) => sanitizeResponseValue(item, depth + 1));
  }

  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        sensitiveResponseKeyPattern.test(key) ? '[REDACTED]' : sanitizeResponseValue(item, depth + 1)
      ])
    );
  }

  if (typeof value === 'string' && value.length > 2000) {
    return `${value.slice(0, 2000)}…[TRUNCATED]`;
  }

  return value;
}

function getSafeResponseBody(value: unknown): unknown {
  let responseValue = value;
  if (typeof value === 'string') {
    try {
      responseValue = JSON.parse(value);
    } catch {
      responseValue = value;
    }
  }

  const sanitized = sanitizeResponseValue(responseValue);
  const serialized = JSON.stringify(sanitized);
  return serialized.length > 8000
    ? { truncated: true, preview: serialized.slice(0, 8000) }
    : sanitized;
}

// Requests: one line per completed request, with metadata about the request and its response.
export const requestFileLogger = winston.createLogger({
  level: 'info',
  format: jsonLineFormat,
  transports: [new winston.transports.File({ filename: path.join(logsDirectory, 'requests.log') })]
});

// Exceptions: one line per unhandled error, with the requesting user, URL, and stack trace.
export const exceptionFileLogger = winston.createLogger({
  level: 'error',
  format: jsonLineFormat,
  transports: [new winston.transports.File({ filename: path.join(logsDirectory, 'exceptions.log') })],
  exceptionHandlers: [new winston.transports.File({ filename: path.join(logsDirectory, 'exceptions.log') })],
  rejectionHandlers: [new winston.transports.File({ filename: path.join(logsDirectory, 'exceptions.log') })]
});

function getRequestUser(req: Request): string {
  return (
    req.header('x-user-id') ||
    req.header('x-user-kid') ||
    req.header('x-auth-user') ||
    'anonymous'
  ).trim();
}

export const requestLoggingMiddleware: RequestHandler = (req, res, next) => {
  const startedAtNs = process.hrtime.bigint();
  const originalJson = res.json.bind(res);
  const originalSend = res.send.bind(res);

  res.json = ((body?: unknown) => {
    res.locals.loggedResponseBody = getSafeResponseBody(body);
    return originalJson(body);
  }) as typeof res.json;

  res.send = ((body?: unknown) => {
    if (res.locals.loggedResponseBody === undefined && String(res.getHeader('content-type') ?? '').includes('application/json')) {
      res.locals.loggedResponseBody = getSafeResponseBody(body);
    }
    return originalSend(body);
  }) as typeof res.send;

  res.on('finish', () => {
    const durationMs = Number(process.hrtime.bigint() - startedAtNs) / 1e6;

    requestFileLogger.info('request', {
      user: getRequestUser(req),
      method: req.method,
      url: req.originalUrl,
      ip: req.ip,
      statusCode: res.statusCode,
      durationMs: Math.round(durationMs * 100) / 100,
      // Metadata only; response bodies can carry secrets/PII and are intentionally not logged.
      responseContentLength: res.getHeader('content-length') ?? null
    });

    // Many controllers handle exceptions locally and return a JSON 5xx response rather
    // than forwarding the original error to Express. Record those failures as well.
    if (res.statusCode >= 500 && !res.locals.exceptionLogPending) {
      exceptionFileLogger.error('http_server_error', {
        user: getRequestUser(req),
        method: req.method,
        url: req.originalUrl,
        statusCode: res.statusCode,
        message: `Request completed with HTTP ${res.statusCode}.`,
        response: {
          statusCode: res.statusCode,
          statusMessage: res.statusMessage,
          contentType: res.getHeader('content-type') ?? null,
          contentLength: res.getHeader('content-length') ?? null,
          body: res.locals.loggedResponseBody ?? null,
          finished: true
        }
      });
    }
  });

  next();
};

// Express only treats a handler as error-handling middleware when it declares all four params.
export const exceptionLoggingMiddleware: ErrorRequestHandler = (err, req, res, next) => {
  res.locals.exceptionLogPending = true;

  const logException = (responseFinished: boolean): void => {
    exceptionFileLogger.error('exception', {
      user: getRequestUser(req),
      method: req.method,
      url: req.originalUrl,
      message: err instanceof Error ? err.message : String(err),
      stack: err instanceof Error ? err.stack : undefined,
      response: {
        statusCode: res.statusCode,
        statusMessage: res.statusMessage,
        contentType: res.getHeader('content-type') ?? null,
        contentLength: res.getHeader('content-length') ?? null,
        body: res.locals.loggedResponseBody ?? null,
        finished: responseFinished
      }
    });
  };

  res.once('finish', () => logException(true));
  res.once('close', () => {
    if (!res.writableFinished) {
      logException(false);
    }
  });

  next(err);
};
