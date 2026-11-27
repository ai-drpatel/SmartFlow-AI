import React from 'react';
import {
  ArrowUp,
  ArrowDown,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Info,
  type LucideIcon,
} from 'lucide-react';
import { SimStats, Direction, TrafficLevel } from '@/types/simulation';

interface TrafficDensityPanelProps {
  stats: SimStats;
}

const dirIcons: Record<Direction, LucideIcon> = {
  north: ArrowDown, // Coming from North, pointing down
  south: ArrowUp,   // Coming from South, pointing up
  east: ArrowLeft,  // Coming from East, pointing left
  west: ArrowRight, // Coming from West, pointing right
};

const levelBadgeStyles: Record<TrafficLevel, string> = {
  low: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  medium: 'bg-cyan/10 text-cyan border-cyan/30',
  high: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  critical: 'bg-red-500/10 text-red-400 border-red-500/30 animate-pulse',
};

const barColorStyles: Record<TrafficLevel, string> = {
  low: 'bg-emerald-500',
  medium: 'bg-cyan',
  high: 'bg-amber-500',
  critical: 'bg-red-500',
};

export const TrafficDensityPanel: React.FC<TrafficDensityPanelProps> = ({ stats }) => {
  return (
    <div className="space-y-4">
      {/* 4-Approach Density Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.approaches.map((app) => {
          const Icon = dirIcons[app.dir];
          const signal = stats.signals.find((s) => s.dir === app.dir);
          const sigColor = signal ? signal.color : 'red';

          return (
            <div
              key={app.dir}
              className="bg-glass-card rounded-xl p-4 border border-border-subtle relative overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-surface-dark flex items-center justify-center text-cyan border border-border-subtle">
                    <Icon size={16} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold capitalize text-text-primary">
                      {app.dir} Corridor
                    </h4>
                    <span className="text-[10px] text-text-muted">Approach</span>
                  </div>
                </div>

                {/* Signal Light Indicator */}
                <div className="flex items-center gap-1.5 bg-surface-dark px-2 py-1 rounded-md border border-border-subtle">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      sigColor === 'green'
                        ? 'bg-traffic-green shadow-[0_0_8px_#22C55E]'
                        : sigColor === 'yellow'
                        ? 'bg-traffic-amber shadow-[0_0_8px_#F59E0B]'
                        : 'bg-traffic-red shadow-[0_0_8px_#EF4444]'
                    }`}
                  />
                  <span className="text-[10px] font-mono font-bold uppercase text-text-secondary">
                    {sigColor}
                  </span>
                </div>
              </div>

              {/* Numbers */}
              <div className="flex items-baseline justify-between mb-2">
                <div>
                  <span className="text-xl font-bold font-mono text-text-primary">
                    {app.count}
                  </span>
                  <span className="text-xs text-text-muted ml-1">vehicles</span>
                </div>

                <div className="text-right">
                  <span className="text-xs text-text-muted">Queue: </span>
                  <span className="font-mono font-bold text-text-primary">
                    {app.queue}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-text-muted">Congestion Level</span>
                  <span className="font-mono font-semibold text-text-secondary">
                    {app.pct}%
                  </span>
                </div>
                <div className="h-1.5 w-full bg-surface-dark rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${barColorStyles[app.level]}`}
                    style={{ width: `${Math.max(4, app.pct)}%` }}
                  />
                </div>
              </div>

              {/* Badge */}
              <div className="mt-2.5 flex justify-end">
                <span
                  className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full border ${levelBadgeStyles[app.level]}`}
                >
                  {app.level}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Adaptive Controller Decision Explanation Card */}
      <div className="bg-glass-card rounded-xl p-4 border border-border-subtle flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Sparkles size={18} className="text-cyan" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-semibold text-text-primary">
                Adaptive Signal Optimization Engine
              </h4>
              <span className="text-[10px] bg-cyan/10 text-cyan px-2 py-0.5 rounded-full border border-cyan/20">
                Rule-Based AI Demo
              </span>
            </div>
            <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">
              {stats.mode === 'adaptive'
                ? stats.adaptiveReason
                : 'Fixed-Time Signal Cycle is active (20s per phase). Toggle to Adaptive AI above to let the algorithm dynamically extend or terminate green phases based on live queue demand.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-text-muted bg-surface-dark px-3 py-1.5 rounded-lg border border-border-subtle flex-shrink-0">
          <Info size={13} className="text-text-muted" />
          <span>India Left-Hand Driving (LHT)</span>
        </div>
      </div>
    </div>
  );
};
