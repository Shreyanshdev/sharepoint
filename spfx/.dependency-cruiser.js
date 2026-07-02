/*
 * Module boundary + cycle enforcement (planning doc 02 FS-7, doc 04 appendix).
 * Runs in CI: `npm run depcruise` → fails build on any violation.
 */
module.exports = {
  forbidden: [
    { name: 'no-circular', severity: 'error', comment: 'No dependency cycles.', from: {}, to: { circular: true } },

    // FS-4: shared/ must not import feature code
    {
      name: 'shared-no-features', severity: 'error',
      comment: 'shared/ is the stable core; it must not depend on features.',
      from: { path: '^src/shared' }, to: { path: '^src/(webparts|extensions)' },
    },

    // FS-4: a feature must not import a sibling feature.
    // Groups from `from.path`: $1 = (webparts|extensions), $2 = feature folder.
    // pathNot '^src/$1/$2/' = "same feature" (allowed); anything else under features = violation.
    {
      name: 'no-cross-feature', severity: 'error',
      comment: 'Features import only shared/. Cross-feature reuse => promote to shared/.',
      from: { path: '^src/(webparts|extensions)/([^/]+)/' },
      to: { path: '^src/(webparts|extensions)/([^/]+)/', pathNot: '^src/$1/$2/' },
    },

    // FS-6: ui primitives are pure
    {
      name: 'ui-purity', severity: 'error',
      comment: 'shared/components/ui/** may import only theme + utils (no models/services/hooks/cms).',
      from: { path: '^src/shared/components/ui' },
      to: { path: '^src/shared/(services|models|hooks|cms|context)' },
    },

    // FS-5: services must not import cms/components (keeps CmsService base one-way)
    {
      name: 'services-no-up', severity: 'error',
      comment: 'services/ is a leaf-ish layer; it must not import cms/ or components/.',
      from: { path: '^src/shared/services' },
      to: { path: '^src/shared/(cms|components|context)' },
    },

    {
      name: 'no-orphans', severity: 'warn',
      from: { orphan: true, pathNot: '(\\.d\\.ts|\\.stories\\.tsx?|\\.test\\.tsx?)$|design-tokens\\.json$' },
      to: {},
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsConfig: { fileName: 'tsconfig.json' },
    tsPreCompilationDeps: true,
  },
};
