/*
 * ESLint 9 flat config for SPFx 1.23.2.
 * eslint-config-spfx ships a LEGACY eslintrc-format profile (and its ESM build is broken),
 * so we consume the CommonJS profile and bridge it to flat config via FlatCompat.
 */
const { FlatCompat } = require('@eslint/eslintrc');
const js = require('@eslint/js');
const spfxProfile = require('@microsoft/eslint-config-spfx/lib/profiles/default');

const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
});

module.exports = [
  ...compat.config(spfxProfile),
  {
    ignores: [
      'lib/**',
      'lib-commonjs/**',
      'temp/**',
      'dist/**',
      'release/**',
      'node_modules/**',
      '.tmp/**',
      'config/**',
      'scripts/**',
      'src/shared/styles/kh-styles.ts',
      '**/*.js',
      '**/*.mjs',
      '**/*.cjs',
    ],
  },
];
