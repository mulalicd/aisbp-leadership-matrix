import { forwardRef, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  formatValue?: (value: number) => string;
  showChange?: boolean;
}

const AnimatedCounter = forwardRef<HTMLSpanElement, AnimatedCounterProps>(({
  value,
  duration = 1000,
  prefix = '',
  suffix = '',
  className = '',
  formatValue,
  showChange = false,
}, ref) => {
  const [displayValue, setDisplayValue] = useState(value);
  const [isAnimating, setIsAnimating] = useState(false);
  const [changeDirection, setChangeDirection] = useState<'positive' | 'negative' | null>(null);
  const previousValue = useRef(value);
  const animationRef = useRef<number>();

  useEffect(() => {
    const startValue = previousValue.current;
    const endValue = value;
    const change = endValue - startValue;

    if (change !== 0) {
      setIsAnimating(true);
      setChangeDirection(change > 0 ? 'positive' : 'negative');

      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function: easeOutExpo
        const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

        const currentValue = startValue + change * easeProgress;
        setDisplayValue(Math.round(currentValue));

        if (progress < 1) {
          animationRef.current = requestAnimationFrame(animate);
        } else {
          setDisplayValue(endValue);
          setIsAnimating(false);
          setTimeout(() => setChangeDirection(null), 500);
        }
      };

      animationRef.current = requestAnimationFrame(animate);
      previousValue.current = value;
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [value, duration]);

  const formattedValue = formatValue
    ? formatValue(displayValue)
    : displayValue.toLocaleString();

  return (
    <span
      ref={ref}
      className={cn(
        'font-mono tabular-nums transition-colors duration-300',
        isAnimating && 'animate-counter-tick',
        changeDirection === 'positive' && showChange && 'animate-value-positive',
        changeDirection === 'negative' && showChange && 'animate-value-negative',
        className
      )}
    >
      {prefix}
      {formattedValue}
      {suffix}
    </span>
  );
});

AnimatedCounter.displayName = 'AnimatedCounter';

export default AnimatedCounter;
