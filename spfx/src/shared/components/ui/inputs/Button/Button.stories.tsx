import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Button } from './Button';

/**
 * Primary UI action primitive. All variants keyboard-focusable with a visible
 * focus ring (focus-visible:kh-ring-2); icon-only buttons MUST pass aria-label.
 */
const meta: Meta<typeof Button> = {
  title: 'UI/Inputs/Button',
  component: Button,
  args: { children: 'Button label' },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = { args: { variant: 'primary' } };
export const Outline: Story = { args: { variant: 'outline' } };
export const Ghost: Story = { args: { variant: 'ghost' } };
export const Danger: Story = { args: { variant: 'danger' } };
export const Small: Story = { args: { variant: 'primary', size: 'small' } };
export const Disabled: Story = { args: { variant: 'primary', disabled: true } };
export const IconOnly: Story = {
  args: {
    variant: 'primary',
    size: 'icon',
    'aria-label': 'Close',
    children: '✕',
  },
};
