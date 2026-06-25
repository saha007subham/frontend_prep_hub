import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../common/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { Card } from '../ui/Card';
import { testimonials } from '../../data/mockData';
import { Quote } from 'lucide-react';

export const Testimonials = () => {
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
    <section className="py-20 relative bg-surface-secondary/20 overflow-hidden z-10">
      <Container>
        <SectionTitle
          pill="Testimonials"
          title="What Our Alumni Say"
          subtitle="Discover how developers used Frontend Prep Hub to successfully transition their careers and clear interviews at top companies."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
        >
          {testimonials.map((item, idx) => (
            <motion.div key={idx} variants={cardVariants} className="h-full flex">
              <Card className="flex flex-col h-full border-border-custom/40 hover:border-accent-primary/25 transition-all duration-300 p-6 relative">
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-accent-primary/10 mb-4 flex-shrink-0" />
                
                {/* Quote Text */}
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-6 italic flex-grow">
                  "{item.quote}"
                </p>

                {/* Author Info */}
                <div className="flex items-center space-x-3.5 mt-auto pt-4 border-t border-border-custom/40">
                  <img
                    src={item.avatar}
                    alt={item.author}
                    className="w-10 h-10 rounded-full object-cover border border-border-custom/60"
                  />
                  <div className="text-left">
                    <span className="block text-sm font-bold text-text-primary">
                      {item.author}
                    </span>
                    <span className="block text-[11px] font-bold text-text-muted">
                      {item.role} @ <span className="text-accent-primary">{item.company}</span>
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};
