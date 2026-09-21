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
  transports: [new winston.transports.File({ filename: path.join(logsDirectory, 'exceptions.log') })]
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
  });

  next();
};

// Express only treats a handler as error-handling middleware when it declares all four params.
export const exceptionLoggingMiddleware: ErrorRequestHandler = (err, req, _res, next) => {
  exceptionFileLogger.error('exception', {
    user: getRequestUser(req),
    method: req.method,
    url: req.originalUrl,
    message: err instanceof Error ? err.message : String(err),
    stack: err instanceof Error ? err.stack : undefined
  });

  next(err);
};
