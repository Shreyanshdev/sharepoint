import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Carousel } from './Carousel';

const meta: Meta<typeof Carousel> = {
  title: 'UI/Data Display/Carousel',
  component: Carousel,
};
export default meta;

type Story = StoryObj<typeof Carousel>;

const slides = ['Slide one', 'Slide two', 'Slide three'].map((text) => (
  <div key={text} className="kh-flex kh-h-40 kh-items-center kh-justify-center kh-bg-surface-50 kh-text-navy-900">
    {text}
  </div>
));

export const Default: Story = { args: { children: slides } };
export const Autoplay: Story = { args: { children: slides, autoplay: true } };
