import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Pagination } from './Pagination';

const meta: Meta<typeof Pagination> = {
  title: 'UI/Data Display/Pagination',
  component: Pagination,
  args: { current: 2, total: 5, onChange: () => undefined },
};
export default meta;

type Story = StoryObj<typeof Pagination>;

export const Numbered: Story = { args: { variant: 'numbered' } };
export const Dots: Story = { args: { variant: 'dots' } };
