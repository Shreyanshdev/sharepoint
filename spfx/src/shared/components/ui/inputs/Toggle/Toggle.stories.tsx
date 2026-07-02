import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Toggle } from './Toggle';

const meta: Meta<typeof Toggle> = {
  title: 'UI/Inputs/Toggle',
  component: Toggle,
  args: { label: 'Enable notifications', checked: false, onChange: () => undefined },
};
export default meta;

type Story = StoryObj<typeof Toggle>;

export const Off: Story = { args: { checked: false } };
export const On: Story = { args: { checked: true } };
export const Disabled: Story = { args: { checked: false, disabled: true } };
