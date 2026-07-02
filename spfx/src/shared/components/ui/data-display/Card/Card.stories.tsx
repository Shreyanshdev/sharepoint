import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Card } from './Card';

const meta: Meta<typeof Card> = {
  title: 'UI/Data Display/Card',
  component: Card,
  args: { children: 'Card content' },
};
export default meta;

type Story = StoryObj<typeof Card>;

export const Base: Story = { args: { variant: 'base' } };
export const Elevated: Story = { args: { variant: 'elevated' } };
export const Interactive: Story = { args: { variant: 'interactive', onClick: () => undefined } };
