import React from 'react';
import { clsx } from 'clsx';

export function Button({ 
  children, 
  className, 
  variant = 'primary', 
  size = 'default',
  disabled = false,
  ...props 
}) {
  const baseClasses = 'btn';
  
  const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'btn-outline',
    destructive: 'bg-red-500 text-white hover:bg-red-600',
    ghost: 'hover:bg-muted text-muted-foreground hover:text-foreground',
  };

  const sizeClasses = {
    default: 'h-10 px-4 py-2',
    sm: 'h-9 rounded-md px-3',
    lg: 'h-11 rounded-md px-8',
    icon: 'h-10 w-10',
  };

  return (
    <button
      className={clsx(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}