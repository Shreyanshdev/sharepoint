import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { StarRating } from './StarRating';

const meta: Meta<typeof StarRating> = {
  title: 'UI/Data Display/StarRating',
  component: StarRating,
  args: { value: 3.5 },
};
export default meta;

type Story = StoryObj<typeof StarRating>;

export const Display: Story = {};
export const Interactive: Story = { args: { value: 3, onChange: () => undefined } };
