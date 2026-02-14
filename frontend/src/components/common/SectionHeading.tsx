import React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  centered = false,
  light = false,
  className,
}) => {
  return (
    <div className={cn('mb-12', centered && 'text-center', className)}>
      <h2
        className={cn(
          'font-serif text-3xl md:text-4xl font-bold mb-4',
          light ? 'text-primary-foreground' : 'text-foreground'
        )}
      >
        {title}
      </h2>
      <div className={cn('gold-accent', centered && 'mx-auto')} />
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-lg max-w-2xl',
            light ? 'text-primary-foreground/80' : 'text-muted-foreground',
            centered && 'mx-auto'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
