import { cn } from '@/lib/utils';

interface SonarPulseProps {
  className?: string;
  size?: number;
}

export function SonarPulse({ className, size = 20 }: SonarPulseProps) {
  return (
    <div
      className={cn('absolute pointer-events-none', className)}
      style={{ width: size, height: size }}
    >
      <div className="absolute inset-0 rounded-full bg-primary/40 animate-ping" />
      <div 
        className="absolute inset-0 rounded-full bg-primary/30"
        style={{ animation: 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite 0.5s' }}
      />
      <div 
        className="absolute inset-0 rounded-full bg-primary/20"
        style={{ animation: 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite 1s' }}
      />
      <div className="absolute inset-1/4 rounded-full bg-primary" />
    </div>
  );
}