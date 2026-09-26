#!/usr/bin/env node
'use strict';

const { sign } = require('crypto');
const fs = require('fs');
const path = require('path');

const PRODUCT_ID = 'spadd-aidlc';

// Must stay byte-identical to canonicalize() in engine/middleware/license-check.middleware.ts.
function canonicalize(value) {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value === undefined ? null : value);
  }

  if (Array.isArray(value)) {
    return `[${value.map(canonicalize).join(',')}]`;
  }

  const entries = Object.entries(value)
    .filter(([, entryValue]) => entryValue !== undefined)
    .sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0))
    .map(([key, entryValue]) => `${JSON.stringify(key)}:${canonicalize(entryValue)}`);

  return `{${entries.join(',')}}`;
}

function parseArgs(argv) {
  const args = {};

  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    if (!token.startsWith('--')) {
      continue;
    }

    const key = token.slice(2);
    const next = argv[index + 1];

    if (!next || next.startsWith('--')) {
      args[key] = 'true';
      continue;
    }

    args[key] = next;
    index += 1;
  }

  return args;
}

function resolveExpiry(args) {
  if (args['expires-at']) {
    const parsed = Date.parse(args['expires-at']);
    if (Number.isNaN(parsed)) {
      throw new Error('--expires-at must be a valid ISO-8601 date.');
    }
    return new Date(parsed).toISOString();
  }

  const days = Number(args.days || 365);

  if (!Number.isInteger(days) || days <= 0) {
    throw new Error('--days must be a positive integer.');
  }

  return new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
}

function main() {
  const args = parseArgs(process.argv.slice(2));

  const licensedTo = String(args['licensed-to'] || '').trim();

  if (!licensedTo) {
    throw new Error('--licensed-to "Customer Name" is required.');
  }

  const privateKeyPath = path.resolve(
    args.key || path.join(__dirname, '..', 'keys', 'license-private-key.pem')
  );

  if (!fs.existsSync(privateKeyPath)) {
    throw new Error(`Private key not found at ${privateKeyPath}. Run generate-license-keys.js first.`);
  }

  const payload = {
    licenseId: String(args['license-id'] || `LIC-${Date.now()}`).trim(),
    product: PRODUCT_ID,
    licensedTo,
    edition: String(args.edition || 'standard').trim(),
    issuedAt: new Date().toISOString(),
    expiresAt: resolveExpiry(args)
  };

  const signature = sign(
    'RSA-SHA256',
    Buffer.from(canonicalize(payload), 'utf8'),
    fs.readFileSync(privateKeyPath, 'utf8')
  ).toString('base64');

  const licensedToSlug = licensedTo.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'client';
  const defaultFileName = `${licensedToSlug}-woce.license`;
  const outPath = path.resolve(args.out || path.join(__dirname, '..', defaultFileName));
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${JSON.stringify({ payload, signature }, null, 2)}\n`);

  console.log(`License written to ${outPath}`);
  console.log(`  licensedTo: ${payload.licensedTo}`);
  console.log(`  edition:    ${payload.edition}`);
  console.log(`  expiresAt:  ${payload.expiresAt}`);
}

try {
  main();
} catch (error) {
  console.error(error.message || error);
  process.exit(1);
}
