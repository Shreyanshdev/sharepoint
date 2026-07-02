import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Radio } from './Radio';

const meta: Meta<typeof Radio> = {
  title: 'UI/Inputs/Radio',
  component: Radio,
  args: { label: 'Option A', name: 'story-radio-group' },
};
export default meta;

type Story = StoryObj<typeof Radio>;

export const Default: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const Disabled: Story = { args: { disabled: true } };
