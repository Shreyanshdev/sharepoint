import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Tag } from './Tag';

const meta: Meta<typeof Tag> = {
  title: 'UI/Inputs/Tag',
  component: Tag,
  args: { children: 'Label' },
};
export default meta;

type Story = StoryObj<typeof Tag>;

export const Category: Story = { args: { variant: 'category', children: 'Finance' } };
export const DocType: Story = { args: { variant: 'doc-type', children: 'PDF' } };
export const Default: Story = { args: { variant: 'tag', children: 'Archived' } };
