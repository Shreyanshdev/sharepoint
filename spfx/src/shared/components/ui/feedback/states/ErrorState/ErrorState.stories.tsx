import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { ErrorState } from './ErrorState';

const meta: Meta<typeof ErrorState> = {
  title: 'UI/Feedback/ErrorState',
  component: ErrorState,
  args: {
    title: 'Something went wrong',
    description: 'We could not load this content. Please try again.',
  },
};
export default meta;

type Story = StoryObj<typeof ErrorState>;

export const Default: Story = {};
export const WithIcon: Story = { args: { icon: '⚠' } };
