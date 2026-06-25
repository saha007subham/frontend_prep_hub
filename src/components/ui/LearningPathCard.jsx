import React from 'react';
import { Card } from './Card';
import { ArrowUpRight } from 'lucide-react';

export const LearningPathCard = ({ path }) => {
  const IconComponent = path.icon;

  return (
    <Card className="flex flex-col h-full border-border-custom/40 hover:border-accent-primary/25 transition-all duration-300">
      {/* Icon & Direction Indicator */}
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl bg-gradient-to-tr ${path.color} flex items-center justify-center shadow-premium`}>
          {IconComponent && <IconComponent className="w-5.5 h-5.5 text-white" />}
        </div>
        <span className="text-text-muted hover:text-text-primary transition-colors cursor-pointer p-1 rounded-lg hover:bg-surface-secondary/40">
          <ArrowUpRight className="w-5 h-5" />
        </span>
      </div>

      {/* Path Title */}
      <h3 className="text-lg font-bold text-text-primary mb-2">
        {path.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-text-secondary leading-relaxed mb-6 flex-grow">
        {path.description}
      </p>

      {/* Dummy Progress Bar */}
      <div className="space-y-2 mt-auto">
        <div className="flex justify-between items-center text-xs font-semibold text-text-secondary">
          <span className="text-text-muted">Progress</span>
          <span className="font-bold">{path.progress}%</span>
        </div>
        
        {/* Progress Track */}
        <div className="w-full h-1.5 rounded-full bg-surface-secondary/80 overflow-hidden">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${path.color} transition-all duration-500`}
            style={{ width: `${path.progress}%` }}
          />
        </div>

        <div className="text-[11px] font-bold text-text-muted text-right">
          {path.itemsCount} lessons
        </div>
      </div>
    </Card>
  );
};
