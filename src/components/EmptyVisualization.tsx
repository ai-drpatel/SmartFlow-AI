import React from 'react';
import { Monitor, type LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

interface EmptyVisualizationProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  height?: string;
  showCorners?: boolean;
}

const EmptyVisualization: React.FC<EmptyVisualizationProps> = ({
  title,
  description,
  icon: Icon = Monitor,
  height = 'h-96',
  showCorners = true,
}) => {
  return (
    <div
      className={cn(
        'relative bg-surface-dark rounded-xl border border-border-subtle overflow-hidden',
        height
      )}
    >
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60" />

      {/* HUD Corners */}
      {showCorners && (
        <>
          <span className="hud-corner-tl" style={{ margin: 8 }} />
          <span className="hud-corner-tr" style={{ margin: 8 }} />
          <span className="hud-corner-bl" style={{ margin: 8 }} />
          <span className="hud-corner-br" style={{ margin: 8 }} />
        </>
      )}

      {/* Center Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
        <Icon size={48} className="text-text-muted" strokeWidth={1} />
        <h3 className="text-lg font-medium text-text-secondary mt-4">{title}</h3>
        <p className="text-sm text-text-muted mt-2 max-w-md text-center leading-relaxed">
          {description}
        </p>
        <span className="text-xs text-cyan/60 bg-cyan/5 px-3 py-1 rounded-full mt-4 border border-cyan/10">
          Coming in Phase 2
        </span>
      </div>
    </div>
  );
};

export default EmptyVisualization;
