import type { Meta, StoryObj } from '@storybook/react';
import { FormField, TextInput } from '../src';

const meta: Meta<typeof FormField> = {
  title: 'Core/FormField',
  component: FormField,
  args: {
    label: 'Client ID',
    description: 'Používá se pro OIDC přihlášení.',
    children: <TextInput placeholder="bc_123456" />,
  },
};

export default meta;
type Story = StoryObj<typeof FormField>;

export const Default: Story = {};

export const WithError: Story = {
  args: {
    error: 'Pole je povinné',
  },
};
