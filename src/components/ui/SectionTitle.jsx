import React from 'react';
import { motion } from 'framer-motion';

export const SectionTitle = ({
  title,
  subtitle,
  pill,
  centered = true,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`mb-12 sm:mb-16 flex flex-col ${centered ? 'items-center text-center' : 'items-start text-left'} ${className}`}
    >
      {pill && (
        <span className="px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-accent-primary bg-accent-primary/10 rounded-full border border-accent-primary/25 mb-4 inline-block">
          {pill}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-text-primary mb-4 bg-gradient-to-r from-text-primary via-text-primary to-text-secondary bg-clip-text">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg md:text-xl text-text-secondary max-w-2xl font-medium">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
