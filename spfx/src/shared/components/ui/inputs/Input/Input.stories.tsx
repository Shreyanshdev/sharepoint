import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'UI/Inputs/Input',
  component: Input,
  args: { placeholder: 'Type here…' },
};
export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = { args: { label: 'Document title' } };
export const WithError: Story = {
  args: { label: 'Document title', error: 'This field is required.' },
};
export const Disabled: Story = { args: { label: 'Document title', disabled: true } };
