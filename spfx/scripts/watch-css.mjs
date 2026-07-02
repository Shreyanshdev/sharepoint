#!/usr/bin/env node
/**
 * Tailwind watch for local dev — regenerates kh-styles.ts when classes change.
 * Run via `npm run dev` alongside `heft start` (webpack hot reload).
 */
import { spawn } from 'node:child_process';
import { watch, readFileSync } from 'node:fs';
import { mkdirSync } from 'node:fs';
import {
  compileCss,
  config,
  input,
  tailwindBin,
  tmpCss,
  tmpDir,
  writeKhStyles,
} from './css-utils.mjs';

mkdirSync(tmpDir, { recursive: true });
compileCss({ minify: false, keepTmp: true });

let pending = false;
function refreshFromTmp() {
  if (pending) return;
  pending = true;
  setTimeout(() => {
    pending = false;
    try {
      writeKhStyles(readFileSync(tmpCss, 'utf8'));
    } catch {
      // tmp file may be mid-write
    }
  }, 80);
}

watch(tmpCss, refreshFromTmp);

const proc = spawn(
  tailwindBin,
  ['-i', input, '-o', tmpCss, '--config', config, '--watch'],
  { stdio: 'inherit' },
);

proc.on('exit', (code) => process.exit(code ?? 0));
process.on('SIGINT', () => {
  proc.kill('SIGINT');
  process.exit(0);
});

console.log('Watching Tailwind classes — edit TSX and kh-styles.ts will refresh automatically.');
