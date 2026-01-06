import { cn } from '@/lib/utils';

interface NoodleConnectorProps {
  className?: string;
  path?: string;
  width?: number;
  height?: number;
}

export function NoodleConnector({ 
  className,
  path = "M0,0 Q50,50 100,25 T200,50",
  width = 200,
  height = 100
}: NoodleConnectorProps) {
  return (
    <svg 
      className={cn('pointer-events-none', className)}
      width={width} 
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
    >
      {/* Base path */}
      <path
        d={path}
        stroke="hsl(var(--border))"
        strokeWidth="2"
        fill="none"
      />
      
      {/* Animated beam */}
      <path
        d={path}
        stroke="hsl(var(--primary))"
        strokeWidth="2"
        fill="none"
        strokeDasharray="20 80"
        strokeLinecap="round"
      >
        <animate
          attributeName="stroke-dashoffset"
          values="100;0"
          dur="2s"
          repeatCount="indefinite"
        />
      </path>
    </svg>
  );
}