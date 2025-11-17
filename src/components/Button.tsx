import React from 'react';
import { tokens } from '../tokens';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', loading = false, children, ...rest }) => {
  const palette =
    variant === 'primary'
      ? { background: tokens.colors.primary, color: '#fff' }
      : { background: tokens.colors.secondary, color: tokens.colors.text };
  const content = loading ? '…' : children;
  return (
    <button
      style={{
        background: palette.background,
        color: palette.color,
        border: 'none',
        borderRadius: tokens.radii.md,
        padding: `${tokens.space.sm} ${tokens.space.lg}`,
        fontWeight: tokens.typography.weights.semibold,
        fontFamily: tokens.typography.fontFamily,
        boxShadow: tokens.shadows.subtle,
        cursor: loading ? 'progress' : 'pointer',
        opacity: loading ? 0.7 : 1,
      }}
      {...rest}
    >
      {content}
    </button>
  );
};
