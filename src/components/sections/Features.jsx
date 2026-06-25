import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../common/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { FeatureCard } from '../ui/FeatureCard';
import { features } from '../../data/mockData';

export const Features = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.04,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
  };

  return (
    <section id="practice" className="py-20 relative bg-surface-secondary/10 z-10">
      <Container>
        {/* Section title */}
        <SectionTitle
          pill="Features"
          title="Engineered for Learning"
          subtitle="Ace your interviews and scale your coding capabilities with our suite of modern frontend preparation tools."
        />

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, idx) => (
            <motion.div key={idx} variants={cardVariants} className="h-full">
              <FeatureCard feature={feature} />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};
