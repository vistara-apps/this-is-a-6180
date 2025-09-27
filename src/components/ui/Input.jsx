import React from 'react';
import { clsx } from 'clsx';

export function Input({ className, type = 'text', ...props }) {
  return (
    <input
      type={type}
      className={clsx('input', className)}
      {...props}
    />
  );
}