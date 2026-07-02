import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { SlideOverPanel } from './SlideOverPanel';

const meta: Meta<typeof SlideOverPanel> = {
  title: 'UI/Overlays/SlideOverPanel',
  component: SlideOverPanel,
  args: {
    isOpen: true,
    title: 'Panel title',
    children: 'Panel body content goes here.',
    onClose: () => undefined,
  },
};
export default meta;

type Story = StoryObj<typeof SlideOverPanel>;

export const Default: Story = {};
