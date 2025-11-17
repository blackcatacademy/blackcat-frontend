import type { Preview } from '@storybook/react';
import { tokens } from '../src/tokens';

const preview: Preview = {
  decorators: [
    (Story) => (
      <div
        style={{
          fontFamily: tokens.typography.fontFamily,
          background: tokens.colors.background,
          minHeight: '100vh',
          padding: tokens.space.lg,
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default preview;
