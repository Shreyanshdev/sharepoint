#!/usr/bin/env node
/*
 * Tailwind precompile (planning doc 03 — F-3 solution).
 * Compiles src/shared/styles/tailwind.css (@tailwind + scoped reset) to plain CSS via the Tailwind CLI,
 * then wraps it as a TS string module (kh-styles.ts). At runtime injectStyles.ts injects it into <head>.
 * This avoids SPFx's sp-css-loader, which cannot process @tailwind directives.
 */
import { compileCss } from './css-utils.mjs';

compileCss({ minify: true });
