#!/usr/bin/env node
/**
 * Local dev: Tailwind watch + SPFx webpack dev server (hot reload, no .sppkg deploy).
 */
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const heftBin = resolve(root, 'node_modules/.bin/heft');
const serveConfig = process.env.SPFX_SERVE_CONFIG?.trim() || 'site';

const children = [];

function run(label, command, args) {
  const child = spawn(command, args, { cwd: root, stdio: 'inherit', shell: process.platform === 'win32' });
  child.on('exit', (code) => {
    if (code && code !== 0) {
      console.error(`[dev] ${label} exited with code ${code}`);
      shutdown(code ?? 1);
    }
  });
  children.push(child);
  return child;
}

function shutdown(code = 0) {
  for (const child of children) {
    if (!child.killed) child.kill('SIGINT');
  }
  process.exit(code);
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

console.log('');
console.log('BAT Knowledge Hub — local dev (webpack hot reload, no deploy)');
console.log('  Opens real Home page (+ New / Edit / Publish command bar)');
console.log('  Workbench only: npm run dev:workbench');
console.log('  Production: npm run deploy:package && cd .. && ./deploy.sh');
console.log('');

run('watch:css', process.execPath, [resolve(root, 'scripts/watch-css.mjs')]);

const heftArgs = ['start'];
if (serveConfig) heftArgs.push('--serve-config', serveConfig);
run('heft', heftBin, heftArgs);
