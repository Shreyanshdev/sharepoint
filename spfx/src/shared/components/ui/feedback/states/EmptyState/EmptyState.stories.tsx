import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { EmptyState } from './EmptyState';

const meta: Meta<typeof EmptyState> = {
  title: 'UI/Feedback/EmptyState',
  component: EmptyState,
  args: {
    title: 'No documents found',
    description: 'Try adjusting your filters or search terms.',
  },
};
export default meta;

type Story = StoryObj<typeof EmptyState>;

export const Default: Story = {};
export const WithIcon: Story = { args: { icon: '📄' } };
