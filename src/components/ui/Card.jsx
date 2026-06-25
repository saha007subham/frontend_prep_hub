import React from 'react';
import { motion } from 'framer-motion';

export const Card = ({
  children,
  className = '',
  hoverEffect = true,
  onClick,
  ...props
}) => {
  const Component = onClick ? motion.button : motion.div;
  
  return (
    <Component
      onClick={onClick}
      whileHover={hoverEffect ? { y: -6, scale: 1.01, boxShadow: 'var(--shadow-premium-hover)' } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`glass rounded-2xl p-6 text-left relative overflow-hidden transition-all duration-300 ${
        onClick ? 'cursor-pointer w-full block focus:outline-none focus:ring-2 focus:ring-accent-primary/40' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};
