import type { Meta, StoryObj } from '@storybook/react';
import { Badge, Button, Card } from '../src';

const meta: Meta<typeof Card> = {
  title: 'Core/Card',
  component: Card,
  args: {
    title: 'Adaptive Access Policy',
    description: 'Nastavte per-tenant consent flows včetně multi-factor pravidel.',
    actions: <Badge variant="success">Recommended</Badge>,
    children: <p>Obsah karty zobrazí libovolné JSX – například přehled modulů nebo formulář.</p>,
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Elevated: Story = {};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    actions: <Button variant="secondary">Konfigurovat</Button>,
  },
};
