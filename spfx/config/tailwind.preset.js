/*
 * BAT Knowledge Hub — Tailwind preset (single design-token source for CSS).
 * Isolation strategy (planning doc 03 / decision D-1):
 *   - prefix 'kh-'          → no class collisions with SharePoint / Fluent
 *   - preflight: false      → never reset SharePoint's own DOM
 *   - important: '.kh-root' → utilities win over SP globals, scoped to our tree (no !important spam)
 * Tokens come from src/shared/theme/design-tokens.json (also re-exported by tokens.ts for JS consumers).
 */
const t = require('../src/shared/theme/design-tokens.json');

/** @type {import('tailwindcss').Config} */
module.exports = {
  prefix: 'kh-',
  important: '.kh-root',
  corePlugins: { preflight: false },
  theme: {
    screens: t.screens,
    extend: {
      colors: {
        navy: t.colors.navy,
        blue: t.colors.blue,
        gold: t.colors.gold,
        cyan: t.colors.cyan,
        green: t.colors.green,
        magenta: t.colors.magenta,
        purple: t.colors.purple,
        orange: t.colors.orange,
        ink: t.colors.ink,
        slate: t.colors.slate,
        border: t.colors.border,
        surface: t.colors.surface,
        // semantic aliases
        primary: t.colors.navy['900'],
        accent: t.colors.gold['500'],
        info: t.colors.cyan['400'],
      },
      borderRadius: t.radius,
      boxShadow: t.shadow,
      fontFamily: { sans: t.font.sans },
    },
  },
  plugins: [],
};
