/*
 * Root Tailwind config used by scripts/build-css.mjs (the precompile step).
 * Extends the shared token preset (prefix kh-, preflight off, important .kh-root).
 * Scans all src for kh- class usage. (Per-bundle configs under each bundle are for the
 * future per-bundle CSS optimization; the current build precompiles one shared stylesheet.)
 */
module.exports = {
  presets: [require('./config/tailwind.preset')],
  content: ['./src/**/*.{ts,tsx}'],
};
