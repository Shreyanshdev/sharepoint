import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Modal } from './Modal';

const meta: Meta<typeof Modal> = {
  title: 'UI/Overlays/Modal',
  component: Modal,
  args: {
    isOpen: true,
    title: 'Modal title',
    children: 'Modal body content goes here.',
    onClose: () => undefined,
  },
};
export default meta;

type Story = StoryObj<typeof Modal>;

export const Default: Story = {};
export const Untitled: Story = { args: { title: undefined, 'aria-label': 'Untitled dialog' } };
