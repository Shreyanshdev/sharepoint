import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Skeleton } from './Skeleton';

const meta: Meta<typeof Skeleton> = {
  title: 'UI/Feedback/Skeleton',
  component: Skeleton,
};
export default meta;

type Story = StoryObj<typeof Skeleton>;

export const Card: Story = { args: { variant: 'card' } };
export const List: Story = { args: { variant: 'list', count: 4 } };
export const Grid: Story = { args: { variant: 'grid', count: 6 } };
