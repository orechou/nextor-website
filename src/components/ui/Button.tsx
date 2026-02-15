import React from 'react';
import { ButtonProps } from '@/types';

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  children,
  className = '',
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variantClasses = {
    primary: 'bg-accent-DEFAULT text-white hover:bg-accent-dark hover:shadow-lg hover:scale-105 focus:ring-accent-DEFAULT',
    secondary: 'bg-white text-primary-DEFAULT border-2 border-gray-200 hover:border-accent-DEFAULT hover:text-accent-DEFAULT focus:ring-accent-DEFAULT',
    ghost: 'bg-transparent text-primary-DEFAULT hover:bg-gray-100 focus:ring-gray-400'
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-8 py-3 text-lg'
  };

  const widthClass = fullWidth ? 'w-full' : '';

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className}`;

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};
