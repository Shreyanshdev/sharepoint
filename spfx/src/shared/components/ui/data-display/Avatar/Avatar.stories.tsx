import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Avatar, UserBadge } from './Avatar';

const meta: Meta<typeof Avatar> = {
  title: 'UI/Data Display/Avatar',
  component: Avatar,
  args: { name: 'John Doe' },
};
export default meta;

type Story = StoryObj<typeof Avatar>;

export const Small: Story = { args: { size: 'sm' } };
export const Medium: Story = { args: { size: 'md' } };
export const Large: Story = { args: { size: 'lg' } };
export const WithUserBadge: Story = {
  render: (args) => <UserBadge name={args.name} meta="Finance Department" />,
};
