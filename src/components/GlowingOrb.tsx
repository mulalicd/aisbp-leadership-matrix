import { cn } from '@/lib/utils';

interface GlowingOrbProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'magenta' | 'green' | 'amber';
  className?: string;
  pulse?: boolean;
}

const GlowingOrb = ({
  size = 'md',
  color = 'primary',
  className,
  pulse = true,
}: GlowingOrbProps) => {
  const sizeClasses = {
    sm: 'w-32 h-32',
    md: 'w-64 h-64',
    lg: 'w-96 h-96',
    xl: 'w-[500px] h-[500px]',
  };

  const colorClasses = {
    primary: 'from-primary/5 via-primary/3 to-transparent',
    magenta: 'from-primary/4 via-primary/2 to-transparent',
    green: 'from-accent-green/5 via-accent-green/2 to-transparent',
    amber: 'from-accent-amber/5 via-accent-amber/2 to-transparent',
  };

  return (
    <div
      className={cn(
        'absolute rounded-full bg-gradient-radial blur-3xl',
        sizeClasses[size],
        colorClasses[color],
        className
      )}
    />
  );
};

export default GlowingOrb;
