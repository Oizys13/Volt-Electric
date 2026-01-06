import { cn } from '@/lib/utils';
import { ReactNode } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function AnimatedCard({ children, className, delay = 0 }: AnimatedCardProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={cn(
        'relative rounded-lg bg-card transition-all duration-700',
        'hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)] hover:-translate-y-1',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
        className
      )}
      style={{ 
        transitionDelay: `${delay}ms`,
        padding: '2px',
        background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--border)), hsl(var(--primary)))',
      }}
    >
      <div className="h-full w-full rounded-[calc(var(--radius)-2px)] bg-card p-6">
        {children}
      </div>
    </div>
  );
}