import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

interface DataDisplayProps {
  label: string;
  value: number | string;
  prefix?: string;
  suffix?: string;
  trend?: 'up' | 'down' | 'neutral';
  animate?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const DataDisplay = ({
  label,
  value,
  prefix = '',
  suffix = '',
  trend = 'neutral',
  animate = true,
  size = 'md',
  className,
}: DataDisplayProps) => {
  const [displayValue, setDisplayValue] = useState(typeof value === 'number' ? 0 : value);

  useEffect(() => {
    if (!animate || typeof value !== 'number') {
      setDisplayValue(value);
      return;
    }

    const duration = 1000;
    const steps = 30;
    const stepDuration = duration / steps;
    const increment = value / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current += increment;
      if (step >= steps) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [value, animate]);

  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl',
  };

  const trendColors = {
    up: 'text-accent-green',
    down: 'text-destructive',
    neutral: 'text-primary',
  };

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <div className="flex items-baseline gap-1">
        {prefix && (
          <span className={cn('font-mono text-muted-foreground', sizeClasses[size])}>
            {prefix}
          </span>
        )}
        <span
          className={cn(
            'font-mono font-bold tabular-nums text-glow transition-all duration-300',
            sizeClasses[size],
            trendColors[trend]
          )}
        >
          {typeof displayValue === 'number' ? displayValue.toLocaleString() : displayValue}
        </span>
        {suffix && (
          <span className={cn('font-mono text-muted-foreground', size === 'lg' ? 'text-xl' : 'text-sm')}>
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
};

export default DataDisplay;
