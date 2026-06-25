import React from 'react';
import { Card } from './Card';

export const FeatureCard = ({ feature }) => {
  const IconComponent = feature.icon;

  return (
    <Card className="flex flex-col h-full border-border-custom/40 hover:border-accent-primary/25 transition-all duration-300">
      {/* Icon Wrapper */}
      <div className="w-10 h-10 rounded-xl bg-surface-secondary/70 flex items-center justify-center border border-border-custom/55 text-accent-primary mb-4">
        {IconComponent && <IconComponent className="w-5 h-5 text-accent-primary" />}
      </div>

      {/* Feature Title */}
      <h3 className="text-base sm:text-lg font-bold text-text-primary mb-2">
        {feature.title}
      </h3>

      {/* Feature Description */}
      <p className="text-sm text-text-secondary leading-relaxed">
        {feature.description}
      </p>
    </Card>
  );
};
