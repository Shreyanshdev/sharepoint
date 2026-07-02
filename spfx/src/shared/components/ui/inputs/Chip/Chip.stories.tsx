import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Chip } from './Chip';

const meta: Meta<typeof Chip> = {
  title: 'UI/Inputs/Chip',
  component: Chip,
  args: { label: 'Chip label' },
};
export default meta;

type Story = StoryObj<typeof Chip>;

export const FilterChip: Story = {
  args: { variant: 'filter-chip', label: 'Finance', onRemove: () => undefined },
};
export const ExpertiseChip: Story = { args: { variant: 'expertise-chip', label: 'React' } };
