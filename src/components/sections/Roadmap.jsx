import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../common/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { Card } from '../ui/Card';
import { roadmapMilestones } from '../../data/mockData';
import { CheckCircle2, ChevronRight } from 'lucide-react';

export const Roadmap = () => {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section id="roadmaps" className="py-20 relative overflow-hidden z-10">
      <Container>
        <SectionTitle
          pill="Timeline"
          title="The Developer Roadmap"
          subtitle="Explore the progression of skills required to scale from a code beginner to a Senior Frontend Architect."
        />

        {/* Timeline Navigation */}
        <div className="relative max-w-4xl mx-auto mb-12 px-4 sm:px-6">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 w-full h-[3px] bg-border-custom/50 -translate-y-1/2 hidden md:block" />
          
          {/* Progress fill */}
          <div
            className="absolute top-1/2 left-0 h-[3px] bg-gradient-to-r from-accent-primary to-accent-secondary -translate-y-1/2 transition-all duration-500 hidden md:block"
            style={{ width: `${(activeStage / (roadmapMilestones.length - 1)) * 100}%` }}
          />

          {/* Timeline Nodes */}
          <div className="relative flex flex-col md:flex-row justify-between items-stretch md:items-center space-y-4 md:space-y-0">
            {roadmapMilestones.map((milestone, idx) => {
              const isActive = idx === activeStage;
              const isPassed = idx < activeStage;
              
              return (
                <button
                  key={milestone.stage}
                  onClick={() => setActiveStage(idx)}
                  className="flex items-center md:flex-col space-x-4 md:space-x-0 cursor-pointer focus:outline-none z-10 w-full md:w-auto text-left md:text-center p-3 md:p-0 rounded-xl border md:border-0 border-border-custom bg-surface/30 md:bg-transparent"
                >
                  {/* Node Circle */}
                  <motion.div
                    animate={{
                      scale: isActive ? 1.15 : 1,
                      backgroundColor: isActive ? 'var(--background)' : isPassed ? 'var(--accent-primary)' : 'var(--surface-secondary)',
                      borderColor: isActive ? 'var(--accent-primary)' : isPassed ? 'var(--accent-primary)' : 'var(--border-color)',
                    }}
                    transition={{ duration: 0.3 }}
                    className="w-11 h-11 rounded-full border-2 flex items-center justify-center font-bold text-sm shadow-premium shrink-0"
                  >
                    {isPassed ? (
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    ) : (
                      <span className={isActive ? 'text-accent-primary' : 'text-text-muted'}>
                        {idx + 1}
                      </span>
                    )}
                  </motion.div>

                  {/* Stage Label */}
                  <div className="mt-0 md:mt-3 flex flex-col">
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${isActive ? 'text-accent-primary' : 'text-text-muted'}`}>
                      {milestone.stage}
                    </span>
                    <span className={`text-sm font-semibold hidden md:block ${isActive ? 'text-text-primary' : 'text-text-secondary'}`}>
                      {milestone.title.split(' ')[0]}...
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Milestone Details Card */}
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="border-border-custom/40 shadow-premium p-6 sm:p-8 relative overflow-hidden">
                {/* Accent glow corner */}
                <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-accent-primary/10 blur-xl pointer-events-none" />

                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 md:gap-8">
                  {/* Description Info */}
                  <div className="flex-1 text-left">
                    <span className="text-xs font-bold text-accent-secondary uppercase tracking-widest block mb-1">
                      Stage {activeStage + 1}: {roadmapMilestones[activeStage].stage}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-text-primary mb-3">
                      {roadmapMilestones[activeStage].title}
                    </h3>
                    <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-4">
                      {roadmapMilestones[activeStage].description}
                    </p>
                  </div>

                  {/* Skills Grid */}
                  <div className="flex-1 text-left bg-surface-secondary/35 border border-border-custom/40 rounded-xl p-5">
                    <h4 className="text-xs font-bold text-text-primary uppercase tracking-widest mb-3 border-b border-border-custom/40 pb-2">
                      Key Competencies
                    </h4>
                    <ul className="space-y-2.5">
                      {roadmapMilestones[activeStage].skills.map((skill) => (
                        <li key={skill} className="flex items-center text-sm font-semibold text-text-secondary">
                          <ChevronRight className="w-4 h-4 text-accent-primary mr-2 flex-shrink-0" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
};
