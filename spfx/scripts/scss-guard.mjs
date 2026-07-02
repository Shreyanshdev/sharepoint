#!/usr/bin/env node
/*
 * SCSS guard (planning doc 03 §4 / doc 02 Q-6). Fails the build if any .scss file
 * OR any `.scss` import appears anywhere under src/. Keeps the project SCSS-free forever.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const ROOT = new URL('../src', import.meta.url).pathname;
const offenders = [];

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (extname(p) === '.scss') { offenders.push(`${p} (SCSS file)`); continue; }
    if (/\.(ts|tsx|css|js)$/.test(p)) {
      const src = readFileSync(p, 'utf8');
      if (/\.scss['"]/.test(src) || /@import\s+['"][^'"]+\.scss/.test(src)) {
        offenders.push(`${p} (imports .scss)`);
      }
    }
  }
}

walk(ROOT);

if (offenders.length) {
  console.error('✖ SCSS guard failed — SCSS is banned (Tailwind-only, doc 03):');
  offenders.forEach((o) => console.error('  - ' + o));
  process.exit(1);
}
console.log('✓ SCSS guard passed — no .scss files or imports.');
