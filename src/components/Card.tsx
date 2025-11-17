import React from 'react';
import { tokens } from '../tokens';

export interface CardProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  padding?: keyof typeof tokens.space;
  variant?: 'elevated' | 'ghost';
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  title,
  description,
  actions,
  padding = 'lg',
  variant = 'elevated',
  children,
}) => {
  const variantStyle =
    variant === 'ghost'
      ? {
          background: 'transparent',
          boxShadow: 'none',
          border: `1px solid rgba(15, 23, 42, 0.08)`,
        }
      : {
          background: '#fff',
          boxShadow: tokens.shadows.card,
          border: 'none',
        };

  return (
    <section
      style={{
        borderRadius: tokens.radii.lg,
        padding: tokens.space[padding],
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.space.md,
        ...variantStyle,
      }}
    >
      {(title || description || actions) && (
        <header style={{ display: 'flex', flexDirection: 'column', gap: tokens.space.xs }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {title && (
              <h3
                style={{
                  margin: 0,
                  fontFamily: tokens.typography.fontFamily,
                  fontSize: tokens.typography.sizes.lg,
                  fontWeight: tokens.typography.weights.semibold,
                  color: tokens.colors.text,
                }}
              >
                {title}
              </h3>
            )}
            {actions}
          </div>
          {description && (
            <p
              style={{
                margin: 0,
                color: 'rgba(15, 23, 42, 0.7)',
                fontSize: tokens.typography.sizes.sm,
              }}
            >
              {description}
            </p>
          )}
        </header>
      )}
      <div>{children}</div>
    </section>
  );
};
