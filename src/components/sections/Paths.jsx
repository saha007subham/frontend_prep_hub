import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../common/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { LearningPathCard } from '../ui/LearningPathCard';
import { learningPaths } from '../../data/mockData';

export const Paths = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section id="topics" className="py-20 relative overflow-hidden">
      {/* Background Decorative Radials */}
      <div className="absolute top-[10%] left-[-10%] w-[350px] h-[350px] rounded-full bg-accent-primary/5 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[350px] h-[350px] rounded-full bg-accent-secondary/4 blur-[90px] pointer-events-none" />

      <Container>
        {/* Section title */}
        <SectionTitle
          pill="Curriculum"
          title="Structured Learning Paths"
          subtitle="Follow our step-by-step tracks to master each layer of the modern frontend engineering lifecycle."
        />

        {/* Grid List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {learningPaths.map((path) => (
            <motion.div key={path.id} variants={cardVariants} className="h-full">
              <LearningPathCard path={path} />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};
