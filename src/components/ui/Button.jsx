import React from 'react';
import { motion } from 'framer-motion';

export const Button = ({
  children,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary/40 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base py-2.5 px-5 sm:py-3 sm:px-6 rounded-xl cursor-pointer';

  const variants = {
    primary: 'bg-accent-primary text-white shadow-premium hover:bg-accent-primary/90 hover:shadow-premium-hover active:scale-[0.98] duration-100',
    secondary: 'bg-surface-secondary text-text-primary hover:bg-surface border border-border-custom/50 active:scale-[0.98] duration-100',
    outline: 'bg-transparent text-text-primary border border-border-custom hover:bg-surface-secondary/40 active:scale-[0.98] duration-100',
    ghost: 'bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface-secondary/50 active:scale-[0.98] duration-100',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};
