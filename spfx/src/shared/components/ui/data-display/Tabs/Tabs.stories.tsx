import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Tabs } from './Tabs';

const tabs = [
  { label: 'Overview', content: 'Overview panel content.' },
  { label: 'Documents', content: 'Documents panel content.' },
  { label: 'Activity', content: 'Activity panel content.' },
];

const meta: Meta<typeof Tabs> = {
  title: 'UI/Data Display/Tabs',
  component: Tabs,
  args: { tabs, activeIndex: 0, onChange: () => undefined },
};
export default meta;

type Story = StoryObj<typeof Tabs>;

export const Default: Story = {};
export const SecondActive: Story = { args: { activeIndex: 1 } };
