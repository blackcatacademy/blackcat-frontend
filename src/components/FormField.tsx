import React from 'react';
import { tokens } from '../tokens';

export interface FormFieldProps {
  label: string;
  description?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({ label, description, error, required, children }) => (
  <label style={{ display: 'flex', flexDirection: 'column', gap: tokens.space.xs }}>
    <span
      style={{
        fontSize: tokens.typography.sizes.sm,
        fontWeight: tokens.typography.weights.medium,
        color: tokens.colors.text,
      }}
    >
      {label}
      {required && <span style={{ color: '#EF4444', marginLeft: tokens.space.xs }}>*</span>}
    </span>
    {description && (
      <span style={{ fontSize: tokens.typography.sizes.xs, color: 'rgba(15, 23, 42, 0.6)' }}>{description}</span>
    )}
    {children}
    {error && (
      <span style={{ fontSize: tokens.typography.sizes.xs, color: '#B91C1C' }} role="alert">
        {error}
      </span>
    )}
  </label>
);
