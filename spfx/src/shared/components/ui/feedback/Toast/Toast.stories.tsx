import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Toast } from './Toast';

const meta: Meta<typeof Toast> = {
  title: 'UI/Feedback/Toast',
  component: Toast,
};
export default meta;

type Story = StoryObj<typeof Toast>;

export const Success: Story = {
  args: { variant: 'success', title: 'Document uploaded', description: 'Your file was saved successfully.' },
};
export const Error: Story = {
  args: { variant: 'error', title: 'Upload failed', description: 'Please try again.' },
};
