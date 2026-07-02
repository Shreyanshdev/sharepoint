import type { StorybookConfig } from '@storybook/react-webpack5';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const srcShared = path.resolve(dirname, '..', 'src', 'shared');

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['@storybook/addon-webpack5-compiler-swc', '@storybook/addon-a11y', '@storybook/addon-docs'],
  framework: '@storybook/react-webpack5',
  // Storybook builds directly from TS source (unlike heft build, which bundles
  // the compiled lib-commonjs/ output — see config/spfx-customize-webpack.js
  // for that variant), so these aliases point at src/shared/*, matching
  // tsconfig.json's `paths` exactly.
  webpackFinal: async (webpackConfig) => {
    webpackConfig.resolve = webpackConfig.resolve || {};
    webpackConfig.resolve.alias = Object.assign({}, webpackConfig.resolve.alias, {
      '@shared': srcShared,
      '@ui': path.join(srcShared, 'components', 'ui'),
      '@composite': path.join(srcShared, 'components', 'composite'),
      '@services': path.join(srcShared, 'services'),
      '@models': path.join(srcShared, 'models'),
      '@cms': path.join(srcShared, 'cms'),
      '@hooks': path.join(srcShared, 'hooks'),
      '@context': path.join(srcShared, 'context'),
      '@utils': path.join(srcShared, 'utils'),
      '@constants': path.join(srcShared, 'constants'),
      '@theme': path.join(srcShared, 'theme'),
    });
    return webpackConfig;
  },
};
export default config;
