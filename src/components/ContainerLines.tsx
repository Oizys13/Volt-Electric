import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface ContainerLinesProps {
  children: ReactNode;
  className?: string;
}

export function ContainerLines({ children, className }: ContainerLinesProps) {
  return (
    <div className={cn('relative', className)}>
      {/* Left line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent pointer-events-none" />
      
      {/* Right line */}
      <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent pointer-events-none" />
      
      {children}
    </div>
  );
}