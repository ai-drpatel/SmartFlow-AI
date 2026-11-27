import React from 'react';
import {
  Activity,
  Car,
  Radio,
  Users,
  Layers,
  Siren,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { SimEvent } from '@/types/simulation';

interface SimulationEventLogProps {
  events: SimEvent[];
}

const catIcons: Record<string, LucideIcon> = {
  vehicle: Car,
  signal: Radio,
  pedestrian: Users,
  density: Layers,
  emergency: Siren,
  adaptive: Sparkles,
};

const catColors: Record<string, string> = {
  vehicle: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  signal: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  pedestrian: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
  density: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  emergency: 'text-red-400 bg-red-500/15 border-red-500/30',
  adaptive: 'text-cyan bg-cyan/10 border-cyan/25',
};

export const SimulationEventLog: React.FC<SimulationEventLogProps> = ({ events }) => {
  const formatTime = (ts: number) => {
    const d = new Date(ts);
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-glass-card rounded-xl p-4 border border-border-subtle flex flex-col h-[320px]">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border-subtle/70 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Activity size={16} className="text-cyan" />
          <h3 className="text-sm font-semibold text-text-primary">Live Simulation Event Log</h3>
        </div>
        <span className="text-[11px] font-mono text-text-muted">
          {events.length} events logged
        </span>
      </div>

      {/* Events Stream */}
      <div className="flex-1 overflow-y-auto mt-2 space-y-2 pr-1">
        {events.length === 0 ? (
          <div className="text-xs text-text-muted text-center py-12">
            No events recorded yet. Start simulation to generate traffic events.
          </div>
        ) : (
          events.map((evt) => {
            const Icon = catIcons[evt.cat] || Activity;
            const badgeClass = catColors[evt.cat] || 'text-text-muted bg-surface-dark border-border-subtle';

            return (
              <div
                key={evt.id}
                className="flex items-start gap-2.5 p-2 rounded-lg bg-surface-dark/60 hover:bg-surface-card transition-colors border border-border-subtle/50 text-xs"
              >
                {/* Category Pill */}
                <div
                  className={`flex items-center gap-1 px-1.5 py-0.5 rounded border text-[10px] font-medium uppercase tracking-wider flex-shrink-0 mt-0.5 ${badgeClass}`}
                >
                  <Icon size={11} />
                  <span>{evt.cat}</span>
                </div>

                {/* Message */}
                <div className="flex-1 min-w-0">
                  <p className="text-text-primary leading-relaxed break-words">
                    {evt.msg}
                  </p>
                </div>

                {/* Timestamp */}
                <span className="text-[10px] font-mono text-text-muted flex-shrink-0">
                  {formatTime(evt.time)}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
