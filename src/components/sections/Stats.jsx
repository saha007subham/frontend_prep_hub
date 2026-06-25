import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../common/Container';
import { Card } from '../ui/Card';
import { stats } from '../../data/mockData';

export const Stats = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section className="py-12 border-y border-border-custom/40 bg-surface-secondary/20 relative z-10">
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8"
        >
          {stats.map((stat, idx) => (
            <motion.div key={idx} variants={cardVariants}>
              <Card className="flex flex-col items-center justify-center text-center p-5 sm:p-7 hover:border-accent-primary/25 transition-colors duration-300">
                <span className="text-3xl sm:text-4xl md:text-5xl font-black bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent mb-1.5 sm:mb-2">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-text-muted">
                  {stat.label}
                </span>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};
