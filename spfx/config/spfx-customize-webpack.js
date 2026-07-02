'use strict';

const path = require('node:path');

/**
 * Wires path aliases (@shared/*, @services/*, @hooks/*, etc.) into the SPFx/Heft
 * webpack5 resolver as static `resolve.alias` entries, so pages/extensions can
 * import shared modules by alias instead of long relative paths (confirmed
 * necessary in Sprint 2: without this, KhHomeWebPart -> HomeApp ->
 * AppContext/useRole/PermissionGate all fail to resolve at the webpack step
 * even though `tsc` is clean).
 *
 * NOTE: tsconfig-paths-webpack-plugin was tried first and rejected — its
 * resolver-plugin internals (getInnerRequest/doResolve hook wiring) predate
 * webpack5's enhanced-resolve and silently no-op (matchPath never invoked,
 * no error) under this toolchain's enhanced-resolve 5.24. Static aliases are
 * the reliable webpack5 mechanism and don't depend on that plugin's hook glue.
 *
 * Aliases point at `lib/` (compiled output), not `src/`, because webpack
 * bundles from the *compiled* JS (the Heft `typescript` task runs before
 * `webpack` and emits src/**\/*.ts -> lib/**\/*.js). tsconfig.json's `paths`
 * separately point at `src/*` for tsc/lint/IDE resolution — the two
 * serve different consumers and are intentionally not the same mapping.
 *
 * @param {import('webpack').Configuration} webpackConfiguration
 */
module.exports = function (webpackConfiguration) {
  const libShared = path.resolve(__dirname, '..', 'lib', 'shared');

  // Public CDN caches ClientSideAssets by fixed path (kh-*-web-part.js). Content
  // hashes change the URL on every build so stale bundles cannot be served after deploy.
  webpackConfiguration.output = webpackConfiguration.output || {};
  webpackConfiguration.output.filename = '[name]_[contenthash:8].js';
  webpackConfiguration.output.chunkFilename = 'chunk.[name]_[contenthash:8].js';

  webpackConfiguration.resolve = webpackConfiguration.resolve || {};
  webpackConfiguration.resolve.alias = Object.assign({}, webpackConfiguration.resolve.alias, {
    '@shared': libShared,
    '@ui': path.join(libShared, 'components', 'ui'),
    '@composite': path.join(libShared, 'components', 'composite'),
    '@services': path.join(libShared, 'services'),
    '@models': path.join(libShared, 'models'),
    '@cms': path.join(libShared, 'cms'),
    '@hooks': path.join(libShared, 'hooks'),
    '@context': path.join(libShared, 'context'),
    '@utils': path.join(libShared, 'utils'),
    '@constants': path.join(libShared, 'constants'),
    '@theme': path.join(libShared, 'theme'),
  });
};
