import React from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  Clock,
  Users,
  Activity,
  AlertCircle,
  type LucideIcon,
} from 'lucide-react';
import { ApproachTrafficData } from '@/types/trafficIntelligence';
import { TrafficLevel } from '@/types/simulation';

interface TrafficDirectionCardProps {
  data: ApproachTrafficData;
  isSelectedForNextGreen?: boolean;
}

const dirIcons: Record<string, LucideIcon> = {
  north: ArrowDown, // heading South
  south: ArrowUp,   // heading North
  east: ArrowLeft,  // heading West
  west: ArrowRight, // heading East
};

const levelBadgeStyles: Record<TrafficLevel, string> = {
  low: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  medium: 'bg-cyan/10 text-cyan border-cyan/30',
  high: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  critical: 'bg-red-500/10 text-red-400 border-red-500/30 animate-pulse',
};

const densityBarColors: Record<TrafficLevel, string> = {
  low: 'bg-emerald-500',
  medium: 'bg-cyan',
  high: 'bg-amber-500',
  critical: 'bg-red-500',
};

export const TrafficDirectionCard: React.FC<TrafficDirectionCardProps> = ({
  data,
  isSelectedForNextGreen = false,
}) => {
  const Icon = dirIcons[data.direction] || Activity;

  return (
    <div
      className={`bg-glass-card rounded-2xl p-4 md:p-5 border transition-all duration-300 relative overflow-hidden shadow-xl ${
        isSelectedForNextGreen
          ? 'border-cyan shadow-glow-cyan-sm'
          : 'border-border-subtle hover:border-border-subtle/80'
      }`}
    >
      {/* Top Banner: Selected indicator */}
      {isSelectedForNextGreen && (
        <div className="absolute top-0 right-0 bg-cyan text-background text-[10px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-bl-lg shadow-sm">
          High Priority
        </div>
      )}

      {/* Header: Direction Title + Current Signal Light with Countdown */}
      <div className="flex items-center justify-between pb-3 border-b border-border-subtle/70">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-surface-dark border border-border-subtle flex items-center justify-center text-cyan shadow-inner">
            <Icon size={18} />
          </div>
          <div>
            <h4 className="text-sm font-bold capitalize text-text-primary">
              {data.direction} Corridor
            </h4>
            <span className="text-[10px] text-text-muted">Approach Direction</span>
          </div>
        </div>

        {/* Traffic Light State with Timer Badge */}
        <div className="flex items-center gap-2 bg-surface-dark px-2.5 py-1 rounded-xl border border-border-subtle">
          <span
            className={`w-3 h-3 rounded-full ${
              data.currentSignal === 'green'
                ? 'bg-traffic-green shadow-[0_0_8px_#22C55E]'
                : data.currentSignal === 'yellow'
                ? 'bg-traffic-amber shadow-[0_0_8px_#F59E0B]'
                : 'bg-traffic-red shadow-[0_0_8px_#EF4444]'
            }`}
          />
          <span className="font-mono text-xs font-bold text-text-primary">
            {data.signalTimerSec}s
          </span>
        </div>
      </div>

      {/* Vehicle Numbers Row */}
      <div className="grid grid-cols-3 gap-2 py-3 text-center">
        <div className="bg-surface-dark/60 p-2 rounded-xl border border-border-subtle/60">
          <span className="text-[10px] uppercase font-bold text-text-muted block">Total</span>
          <span className="text-lg font-bold font-mono text-text-primary">
            {data.totalVehicles}
          </span>
        </div>

        <div className="bg-surface-dark/60 p-2 rounded-xl border border-border-subtle/60">
          <span className="text-[10px] uppercase font-bold text-traffic-amber block">Queued</span>
          <span className="text-lg font-bold font-mono text-traffic-amber">
            {data.waitingVehicles}
          </span>
        </div>

        <div className="bg-surface-dark/60 p-2 rounded-xl border border-border-subtle/60">
          <span className="text-[10px] uppercase font-bold text-emerald-400 block">Moving</span>
          <span className="text-lg font-bold font-mono text-emerald-400">
            {data.movingVehicles}
          </span>
        </div>
      </div>

      {/* Density & Congestion Level Bar */}
      <div className="space-y-1.5 py-1">
        <div className="flex justify-between items-center text-xs">
          <span className="text-text-muted">Traffic Density</span>
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-text-primary">{data.densityPct}%</span>
            <span
              className={`text-[9px] uppercase font-bold tracking-wider px-2 py-0.2 rounded-full border ${
                levelBadgeStyles[data.densityLevel]
              }`}
            >
              {data.densityLevel}
            </span>
          </div>
        </div>

        <div className="h-1.5 w-full bg-surface-dark rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              densityBarColors[data.densityLevel]
            }`}
            style={{ width: `${Math.max(4, data.densityPct)}%` }}
          />
        </div>
      </div>

      {/* Key Metrics: Wait Time, Flow Rate, Pedestrians */}
      <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
        <div className="flex items-center gap-2 text-text-secondary bg-surface-dark/40 p-2 rounded-lg border border-border-subtle/40">
          <Clock size={14} className="text-cyan flex-shrink-0" />
          <div className="min-w-0">
            <span className="text-[10px] text-text-muted block">Avg Wait:</span>
            <span className="font-mono font-semibold text-text-primary truncate">
              {data.avgWaitTimeSec}s
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-text-secondary bg-surface-dark/40 p-2 rounded-lg border border-border-subtle/40">
          <Users size={14} className="text-emerald-400 flex-shrink-0" />
          <div className="min-w-0">
            <span className="text-[10px] text-text-muted block">Peds Waiting:</span>
            <span className="font-mono font-semibold text-text-primary">
              {data.pedestriansWaiting}
            </span>
          </div>
        </div>
      </div>

      {/* Emergency Status Banner */}
      {data.hasEmergency && (
        <div className="mt-2.5 p-2 rounded-xl bg-red-500/15 border border-red-500/40 text-red-300 text-xs flex items-center gap-2 font-bold animate-pulse">
          <AlertCircle size={14} className="text-red-400" />
          <span>Emergency Ambulance Approaching!</span>
        </div>
      )}

      {/* Priority Score Footer */}
      <div className="mt-3 pt-2.5 border-t border-border-subtle/70 flex items-center justify-between text-xs">
        <span className="text-text-muted">Calculated Priority:</span>
        <div className="flex items-center gap-1.5">
          <div className="w-16 h-1.5 bg-surface-dark rounded-full overflow-hidden">
            <div
              className="h-full bg-cyan rounded-full transition-all duration-300"
              style={{ width: `${data.priorityScore}%` }}
            />
          </div>
          <span className="font-mono font-bold text-cyan text-sm">
            {data.priorityScore}
            <span className="text-[10px] text-text-muted font-normal">/100</span>
          </span>
        </div>
      </div>
    </div>
  );
};
