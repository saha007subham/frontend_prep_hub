import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../common/Container';
import { HeroCanvas } from './HeroCanvas';
import { useMousePosition } from '../../hooks/useMousePosition';

export const Hero = () => {
  const mouse = useMousePosition();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 sm:pt-28 pb-16 overflow-hidden">
      {/* Background Decorative Gradient Radials */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(124,106,255,0.06),transparent_45%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(167,139,250,0.03),transparent_40%)] pointer-events-none" />
      
      <Container className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          
          {/* Left Text Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="md:col-span-7 flex flex-col text-left space-y-6 md:space-y-7"
          >
            {/* Pill badge */}
            <motion.div variants={itemVariants} className="inline-flex">
              <span className="inline-flex items-center space-x-1.5 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-accent-primary bg-accent-primary/10 rounded-full border border-accent-primary/20">
                <Sparkles className="w-3.5 h-3.5 text-accent-secondary" />
                <span>Become Interview Ready</span>
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-text-primary"
            >
              Become a{' '}
              <span className="bg-gradient-to-r from-accent-primary via-[#8c76ff] to-accent-secondary bg-clip-text text-transparent">
                World-Class
              </span>{' '}
              Frontend Engineer
            </motion.h1>

            {/* Subtext description */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg md:text-xl text-text-secondary leading-relaxed font-medium max-w-2xl"
            >
              Master JavaScript, React, System Design, Machine Coding, DSA and Frontend Architecture in one place.
            </motion.p>

            {/* Interactive Actions */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2"
            >
              <Button variant="primary" className="group">
                Start Learning
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  document.getElementById('roadmaps')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Explore Roadmaps
              </Button>
            </motion.div>
          </motion.div>

          {/* Right 3D Interactive Canvas Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
            className="md:col-span-5 relative w-full h-[320px] sm:h-[420px] md:h-[500px] flex items-center justify-center"
          >
            {/* Background glowing circle for high fidelity aesthetics */}
            <div className="absolute w-[240px] h-[240px] rounded-full bg-accent-primary/10 blur-[80px] pointer-events-none" />
            <HeroCanvas mouse={mouse} />
          </motion.div>
          
        </div>
      </Container>
    </section>
  );
};
