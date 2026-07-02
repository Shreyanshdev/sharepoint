import * as React from 'react';
import type { Preview } from '@storybook/react-webpack5';
import { KhRoot } from '../src/shared/components/KhRoot';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  // Every real app tree renders inside <KhRoot> (Tailwind kh- scope + runtime
  // style injection, doc 03 F-3) — stories must match, or kh- utilities won't
  // render/win specificity the same way they do in the actual SPFx bundles.
  decorators: [
    (Story) => (
      <KhRoot>
        <Story />
      </KhRoot>
    ),
  ],
};

export default preview;
