import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Tooltip } from './Tooltip';

const meta: Meta<typeof Tooltip> = {
  title: 'UI/Feedback/Tooltip',
  component: Tooltip,
  args: { label: 'Additional information' },
};
export default meta;

type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  args: {
    children: <button type="button">Hover me</button>,
  },
};
