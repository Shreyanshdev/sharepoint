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
      keyframes: {
        'carousel-buttons-rise': {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'carousel-copy-fade': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'carousel-buttons-rise':
          'carousel-buttons-rise 520ms cubic-bezier(0.22, 1, 0.36, 1) 280ms both',
        'carousel-copy-fade': 'carousel-copy-fade 420ms ease-out 120ms both',
      },
    },
  },
  plugins: [],
};
