import React from 'react';
import { tokens } from '../tokens';

export interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  prefixIcon?: React.ReactNode;
  suffixIcon?: React.ReactNode;
}

export const TextInput: React.FC<TextInputProps> = ({ prefixIcon, suffixIcon, ...rest }) => (
  <div
    style={{
      border: `1px solid rgba(15, 23, 42, 0.15)`,
      borderRadius: tokens.radii.md,
      padding: `0 ${tokens.space.sm}`,
      background: '#fff',
      display: 'flex',
      alignItems: 'center',
      gap: tokens.space.sm,
      boxShadow: '0 1px 2px rgba(15, 23, 42, 0.05)',
    }}
  >
    {prefixIcon}
    <input
      style={{
        flex: 1,
        border: 'none',
        outline: 'none',
        fontSize: tokens.typography.sizes.md,
        fontFamily: tokens.typography.fontFamily,
        padding: `${tokens.space.sm} 0`,
        background: 'transparent',
      }}
      {...rest}
    />
    {suffixIcon}
  </div>
);
