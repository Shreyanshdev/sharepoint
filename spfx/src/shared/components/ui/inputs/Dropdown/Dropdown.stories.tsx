import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Dropdown } from './Dropdown';

const options = [
  { label: 'Finance', value: 'finance' },
  { label: 'Human Resources', value: 'hr' },
  { label: 'Operations', value: 'ops' },
];

const meta: Meta<typeof Dropdown> = {
  title: 'UI/Inputs/Dropdown',
  component: Dropdown,
  args: { options, 'aria-label': 'Department' },
};
export default meta;

type Story = StoryObj<typeof Dropdown>;

export const Default: Story = { args: { onSelect: () => undefined } };
export const WithSelection: Story = { args: { value: 'hr', onSelect: () => undefined } };
