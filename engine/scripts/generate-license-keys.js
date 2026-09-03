#!/usr/bin/env node
'use strict';

const { generateKeyPairSync } = require('crypto');
const fs = require('fs');
const path = require('path');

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

function main() {
  const args = parseArgs(process.argv.slice(2));
  const modulusLength = Number(args.bits || 3072);

  if (!Number.isInteger(modulusLength) || modulusLength < 2048) {
    throw new Error('--bits must be an integer of at least 2048.');
  }

  const outDir = path.resolve(args.out || path.join(__dirname, '..', 'keys'));
  const privateKeyPath = path.join(outDir, 'license-private-key.pem');
  const publicKeyPath = args['public-out']
    ? path.resolve(args['public-out'])
    : path.join(__dirname, '..', 'keys', 'license-public-key.pem');

  if (fs.existsSync(privateKeyPath) && args.force !== 'true') {
    throw new Error(`Refusing to overwrite existing private key at ${privateKeyPath}. Pass --force to replace it.`);
  }

  const { privateKey, publicKey } = generateKeyPairSync('rsa', {
    modulusLength,
    publicKeyEncoding: { type: 'spki', format: 'pem' },
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' }
  });

  fs.mkdirSync(outDir, { recursive: true });
  fs.mkdirSync(path.dirname(publicKeyPath), { recursive: true });

  fs.writeFileSync(privateKeyPath, privateKey, { mode: 0o600 });
  fs.writeFileSync(publicKeyPath, publicKey);

  console.log(`Private key (KEEP SECRET, do not ship): ${privateKeyPath}`);
  console.log(`Public key  (ship with product):        ${publicKeyPath}`);
}

try {
  main();
} catch (error) {
  console.error(error.message || error);
  process.exit(1);
}
