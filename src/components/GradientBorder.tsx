import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface GradientBorderProps {
  children: ReactNode;
  className?: string;
  borderWidth?: number;
}

export function GradientBorder({ children, className, borderWidth = 2 }: GradientBorderProps) {
  return (
    <div
      className={cn(
        'relative rounded-lg bg-card',
        className
      )}
      style={{
        padding: borderWidth,
        background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--border)), hsl(var(--primary)))',
      }}
    >
      <div className="h-full w-full rounded-[calc(var(--radius)-2px)] bg-card">
        {children}
      </div>
    </div>
  );
}