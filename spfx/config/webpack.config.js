/*
 * ★ CRUX INTEGRATION POINT (planning doc 03 §2 / finding F-3 / Sprint 1 spike) ★
 *
 * Adds postcss-loader (running Tailwind + autoprefixer) to the SPFx/Heft webpack CSS chain,
 * so `@tailwind` directives in shared/styles/tailwind.css compile to `kh-`-prefixed utilities.
 * NO Gulp is used — this hooks the Heft-driven webpack config.
 *
 * IMPORTANT: the exact mechanism to supply a custom webpack config in SPFx 1.23.1's Heft rig
 * MUST be confirmed against `yo @microsoft/sharepoint` output on Node 22 (this is the Sprint 1
 * time-boxed spike). The rule below is the payload to inject once the hook is confirmed.
 * Fallback if the rig can't be extended cleanly: standalone Tailwind CLI build (doc 03 alt C).
 */
'use strict';

/** PostCSS rule to merge into the SPFx webpack config's module.rules. */
const tailwindCssRule = {
  test: /tailwind\.css$/,
  use: [
    'style-loader',
    { loader: 'css-loader', options: { importLoaders: 1 } },
    {
      loader: 'postcss-loader',
      options: { postcssOptions: { config: require('path').resolve(__dirname, 'postcss.config.js') } },
    },
  ],
};

/**
 * Merge helper — call from the confirmed Heft/SPFx webpack extension hook.
 * @param {import('webpack').Configuration} config
 * @returns {import('webpack').Configuration}
 */
function applyTailwind(config) {
  config.module = config.module || { rules: [] };
  config.module.rules = config.module.rules || [];
  config.module.rules.push(tailwindCssRule);
  return config;
}

module.exports = { tailwindCssRule, applyTailwind };
