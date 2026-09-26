import { RequestHandler, Response } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import os from 'os';
import path from 'path';

type LicensePayload = {
  licenseId: string;
  product: string;
  licensedTo: string;
  edition?: string;
  issuedAt: string;
  expiresAt: string;
};

type LicenseFile = {
  payload?: unknown;
  signature?: unknown;
};

export type LicenseStatus =
  | { valid: true; payload: LicensePayload; source: string }
  | { valid: false; reason: string };

const PRODUCT_ID = 'spadd-aidlc';
const PUBLIC_LICENSE_PATH_PREFIXES = ['/ping', '/current-user', '/license'];

// Cached per license-file mtime; expiry is still evaluated on every request.
let cachedSignatureCheck: { filePath: string; mtimeMs: number; status: LicenseStatus } | null = null;

function getEngineDirectory(): string {
  if (path.dirname(process.execPath) === process.cwd()) {
    return process.cwd();
  }

  const normalizedDirectory = path.normalize(__dirname).toLowerCase();
  const distMiddlewareSuffix = path.normalize(path.join('dist', 'middleware')).toLowerCase();
  return normalizedDirectory.endsWith(distMiddlewareSuffix)
    ? path.resolve(__dirname, '..', '..')
    : path.resolve(__dirname, '..');
}

function getLicenseFileCandidates(): string[] {
  const configured = String(process.env.SPADD_LICENSE_FILE ?? '').trim();
  const engineDirectory = getEngineDirectory();
  const licenseDirectories = new Set([
    path.dirname(process.execPath),
    engineDirectory,
    path.join(engineDirectory, 'config'),
    path.join(os.homedir(), '.spadd', '.configs')
  ]);
  const discoveredLicenses = Array.from(licenseDirectories).flatMap((directory) => {
    try {
      return fs.readdirSync(directory, { withFileTypes: true })
        .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.license'))
        .map((entry) => path.join(directory, entry.name));
    } catch {
      return [];
    }
  });

  return [
    configured,
    ...discoveredLicenses
  ].filter(Boolean);
}

function resolveLicenseFilePath(): string | null {
  for (const candidate of getLicenseFileCandidates()) {
    try {
      if (fs.statSync(candidate).isFile()) {
        return candidate;
      }
    } catch {
      // Try the next candidate.
    }
  }

  return null;
}

function resolvePublicKey(): string | null {
  const inlineKey = String(process.env.SPADD_LICENSE_PUBLIC_KEY ?? '').trim();

  if (inlineKey) {
    return inlineKey.replace(/\\n/g, '\n');
  }

  // Bundled copies win so a local file cannot shadow the shipped trust anchor.
  const engineDirectory = getEngineDirectory();
  const keyCandidates = [
    path.join(engineDirectory, 'keys', 'license-public-key.pem'),
    path.join(path.dirname(process.execPath), 'keys', 'license-public-key.pem')
  ];

  for (const candidate of keyCandidates) {
    try {
      const pem = fs.readFileSync(candidate, 'utf8').trim();
      if (pem) {
        return pem;
      }
    } catch {
      // Try the next candidate.
    }
  }

  return null;
}

function canonicalize(value: unknown): string {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value ?? null);
  }

  if (Array.isArray(value)) {
    return `[${value.map(canonicalize).join(',')}]`;
  }

  const entries = Object.entries(value as Record<string, unknown>)
    .filter(([, entryValue]) => entryValue !== undefined)
    .sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0))
    .map(([key, entryValue]) => `${JSON.stringify(key)}:${canonicalize(entryValue)}`);

  return `{${entries.join(',')}}`;
}

function parsePayload(raw: unknown): LicensePayload | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }

  const candidate = raw as Partial<LicensePayload>;
  const requiredStrings: (keyof LicensePayload)[] = ['licenseId', 'product', 'licensedTo', 'issuedAt', 'expiresAt'];

  for (const key of requiredStrings) {
    if (typeof candidate[key] !== 'string' || !String(candidate[key]).trim()) {
      return null;
    }
  }

  return candidate as LicensePayload;
}

function verifySignedLicense(filePath: string): LicenseStatus {
  let parsedFile: LicenseFile;

  try {
    parsedFile = JSON.parse(fs.readFileSync(filePath, 'utf8')) as LicenseFile;
  } catch {
    return { valid: false, reason: 'License file is unreadable or malformed.' };
  }

  const payload = parsePayload(parsedFile.payload);

  if (!payload) {
    return { valid: false, reason: 'License payload is missing required fields.' };
  }

  if (payload.product.trim().toLowerCase() !== PRODUCT_ID) {
    return { valid: false, reason: 'License was not issued for this product.' };
  }

  const signature = typeof parsedFile.signature === 'string' ? parsedFile.signature.trim() : '';

  if (!signature) {
    return { valid: false, reason: 'License signature is missing.' };
  }

  const publicKey = resolvePublicKey();

  if (!publicKey) {
    return { valid: false, reason: 'License public key is not available on this installation.' };
  }

  let signatureIsValid = false;

  try {
    signatureIsValid = crypto.verify(
      'RSA-SHA256',
      Buffer.from(canonicalize(payload), 'utf8'),
      publicKey,
      Buffer.from(signature, 'base64')
    );
  } catch {
    return { valid: false, reason: 'License signature could not be verified.' };
  }

  if (!signatureIsValid) {
    return { valid: false, reason: 'License signature is invalid.' };
  }

  return { valid: true, payload, source: filePath };
}

export function getLicenseStatus(): LicenseStatus {
  const filePath = resolveLicenseFilePath();

  if (!filePath) {
    return { valid: false, reason: 'License file was not found.' };
  }

  let mtimeMs = 0;

  try {
    mtimeMs = fs.statSync(filePath).mtimeMs;
  } catch {
    return { valid: false, reason: 'License file was not found.' };
  }

  if (
    !cachedSignatureCheck ||
    cachedSignatureCheck.filePath !== filePath ||
    cachedSignatureCheck.mtimeMs !== mtimeMs
  ) {
    cachedSignatureCheck = { filePath, mtimeMs, status: verifySignedLicense(filePath) };
  }

  const status = cachedSignatureCheck.status;

  if (!status.valid) {
    return status;
  }

  const expiresAt = Date.parse(status.payload.expiresAt);

  if (Number.isNaN(expiresAt)) {
    return { valid: false, reason: 'License expiry date is invalid.' };
  }

  if (expiresAt <= Date.now()) {
    return { valid: false, reason: `License expired on ${status.payload.expiresAt}.` };
  }

  return status;
}

function isPublicLicensePath(requestPath: string): boolean {
  const normalizedPath = requestPath.startsWith('/') ? requestPath : `/${requestPath}`;
  return PUBLIC_LICENSE_PATH_PREFIXES.some(
    (prefix) => normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`)
  );
}

function licenseFailed(res: Response, error: string): void {
  res.status(402).json({ ok: false, error });
}

const enforceLicenseMiddleware: RequestHandler = (req, res, next) => {
  if (req.method === 'OPTIONS' || isPublicLicensePath(req.path)) {
    next();
    return;
  }

  const status = getLicenseStatus();

  if (!status.valid) {
    licenseFailed(res, status.reason);
    return;
  }

  res.locals.license = {
    licenseId: status.payload.licenseId,
    licensedTo: status.payload.licensedTo,
    edition: status.payload.edition ?? 'standard',
    expiresAt: status.payload.expiresAt
  };

  next();
};

export function buildLicenseCheckPipeline(): RequestHandler[] {
  return [enforceLicenseMiddleware];
}
