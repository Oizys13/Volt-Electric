import { cn } from '@/lib/utils';

interface BeamConnectorProps {
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  height?: number;
  width?: number;
}

export function BeamConnector({ 
  className, 
  orientation = 'vertical',
  height = 100,
  width = 2
}: BeamConnectorProps) {
  const isVertical = orientation === 'vertical';
  
  return (
    <div
      className={cn('relative overflow-hidden', className)}
      style={{
        width: isVertical ? width : '100%',
        height: isVertical ? height : width,
      }}
    >
      {/* Base line */}
      <div 
        className="absolute inset-0 bg-border"
        style={{
          width: isVertical ? '100%' : undefined,
          height: isVertical ? undefined : '100%',
        }}
      />
      
      {/* Animated beam */}
      <div
        className="absolute bg-gradient-to-b from-transparent via-primary to-transparent"
        style={{
          width: isVertical ? '100%' : '40px',
          height: isVertical ? '40px' : '100%',
          animation: isVertical 
            ? 'beam-vertical 2s linear infinite' 
            : 'beam-horizontal 2s linear infinite',
        }}
      />
      
      <style>{`
        @keyframes beam-vertical {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(${height}px); }
        }
        @keyframes beam-horizontal {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}