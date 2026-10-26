import { spawnSync } from 'node:child_process';
import { cp, mkdir, rm, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const engineDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repositoryDirectory = path.resolve(engineDirectory, '..');
const uiDirectory = path.join(repositoryDirectory, 'ui');
const uiBuildDirectory = path.join(uiDirectory, 'dist');
const publicDirectory = path.join(engineDirectory, 'public');

const isWindows = process.platform === 'win32';
const command = isWindows ? process.env.ComSpec || 'cmd.exe' : 'npm';
const args = isWindows ? ['/d', '/s', '/c', 'npm run build'] : ['run', 'build'];
const build = spawnSync(command, args, {
  cwd: uiDirectory,
  stdio: 'inherit'
});

if (build.error) {
  throw build.error;
}
if (build.status !== 0) {
  process.exit(build.status ?? 1);
}

const indexStats = await stat(path.join(uiBuildDirectory, 'index.html'));
if (!indexStats.isFile() || indexStats.size === 0) {
  throw new Error('The UI build did not produce ui/dist/index.html.');
}

await rm(publicDirectory, { recursive: true, force: true });
await mkdir(publicDirectory, { recursive: true });
await cp(uiBuildDirectory, publicDirectory, { recursive: true });
console.log(`Copied the complete UI build into ${publicDirectory}.`);