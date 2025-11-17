import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../src';

const meta: Meta<typeof Button> = {
  title: 'Core/Button',
  component: Button,
  args: {
    children: 'Continue',
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: { variant: 'secondary', children: 'Secondary action' },
};

export const Loading: Story = {
  args: { loading: true },
};
