import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { SearchInput } from './SearchInput';

const meta: Meta<typeof SearchInput> = {
  title: 'UI/Inputs/SearchInput',
  component: SearchInput,
  args: { placeholder: 'Search documents…' },
};
export default meta;

type Story = StoryObj<typeof SearchInput>;

export const Default: Story = {};
export const WithLabel: Story = { args: { label: 'Search the Knowledge Hub' } };
