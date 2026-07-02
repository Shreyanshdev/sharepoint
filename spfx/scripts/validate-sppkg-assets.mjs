#!/usr/bin/env node
/*
 * OPC-safe asset validator (planning CON-2 / NFR-OPS-3). Bundled asset filenames must have
 * no spaces or special chars, or the .sppkg upload is rejected. Run pre/post package.
 */
import { readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ASSETS = new URL('../src/shared/assets', import.meta.url).pathname;
const SAFE = /^[a-z0-9._-]+$/i;
const offenders = [];

function walk(dir) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (entry === '.gitkeep') continue;
    if (!SAFE.test(entry)) offenders.push(p);
  }
}

walk(ASSETS);

if (offenders.length) {
  console.error('✖ OPC-unsafe asset filenames (rename to kebab-case, no spaces):');
  offenders.forEach((o) => console.error('  - ' + o));
  process.exit(1);
}
console.log('✓ Asset names OPC-safe.');
