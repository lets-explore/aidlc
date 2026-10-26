import { access, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const engineDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDirectory = path.join(engineDirectory, 'public');
const indexPath = path.join(publicDirectory, 'index.html');

try {
  await access(indexPath);
  const indexStats = await stat(indexPath);
  if (!indexStats.isFile() || indexStats.size === 0) {
    throw new Error('public/index.html is empty or is not a regular file.');
  }

  const html = await readFile(indexPath, 'utf8');
  const localAssets = [...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)]
    .map((match) => match[1])
    .filter((asset) => asset.startsWith('/') && !asset.startsWith('//'));

  for (const asset of localAssets) {
    const assetPath = path.resolve(publicDirectory, `.${decodeURIComponent(asset)}`);
    const relativeToPublic = path.relative(publicDirectory, assetPath);
    if (relativeToPublic.startsWith('..') || path.isAbsolute(relativeToPublic)) {
      throw new Error(`UI asset escapes public/: ${asset}`);
    }
    await access(assetPath);
  }

  console.log(`GoDaddy UI bundle verified (${localAssets.length} local entry assets).`);
} catch (error) {
  console.error(`GoDaddy build check failed: ${error.message}`);
  console.error('From engine/, run "npm run prepare:godaddy" before packaging this app.');
  process.exitCode = 1;
}