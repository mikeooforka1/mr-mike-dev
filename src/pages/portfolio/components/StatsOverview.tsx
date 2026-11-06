import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsOverview = ({ stats }: { stats: { icon: string; value: string; label: string }[] }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
      {stats?.map((stat, index) => (
        <div
          key={index}
          className="bg-card rounded-xl border border-border p-4 md:p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
        >
          <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/10 mb-3 md:mb-4">
            <Icon name={stat?.icon} size={20} color="var(--color-primary)" />
          </div>
          <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary mb-1 md:mb-2">
            {stat?.value}
          </div>
          <div className="text-sm md:text-base text-muted-foreground">
            {stat?.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsOverview;