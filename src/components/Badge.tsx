import React from 'react';
import { tokens } from '../tokens';

type Variant = 'neutral' | 'success' | 'warning' | 'danger';

const palette: Record<Variant, { bg: string; color: string }> = {
  neutral: { bg: 'rgba(15, 23, 42, 0.1)', color: tokens.colors.text },
  success: { bg: 'rgba(16, 185, 129, 0.2)', color: tokens.colors.secondary },
  warning: { bg: 'rgba(245, 158, 11, 0.2)', color: '#B45309' },
  danger: { bg: 'rgba(239, 68, 68, 0.2)', color: '#B91C1C' },
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: Variant;
}

export const Badge: React.FC<BadgeProps> = ({ variant = 'neutral', children, ...rest }) => {
  const colors = palette[variant];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: tokens.space.xs,
        padding: `0 ${tokens.space.sm}`,
        height: '1.5rem',
        borderRadius: tokens.radii.pill,
        background: colors.bg,
        color: colors.color,
        fontSize: tokens.typography.sizes.sm,
        fontWeight: tokens.typography.weights.medium,
      }}
      {...rest}
    >
      {children}
    </span>
  );
};
