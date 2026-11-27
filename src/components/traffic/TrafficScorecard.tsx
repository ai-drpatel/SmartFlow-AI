import React from 'react';
import {
  Award,
  Clock,
  Layers,
  TrendingUp,
  Activity,
  Info,
} from 'lucide-react';
import { PerformanceScorecard } from '@/types/trafficIntelligence';

interface TrafficScorecardProps {
  scorecard: PerformanceScorecard;
}

export const TrafficScorecard: React.FC<TrafficScorecardProps> = ({ scorecard }) => {
  return (
    <div className="bg-glass-card rounded-2xl p-5 border border-border-subtle shadow-xl space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border-subtle/70">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan/10 flex items-center justify-center text-cyan">
            <Award size={18} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-text-primary">
              ITS Traffic Performance Scorecard
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Quantitative key performance indicators measuring intersection operational efficiency.
            </p>
          </div>
        </div>

        <span className="text-[11px] bg-cyan/10 text-cyan px-2.5 py-1 rounded-full border border-cyan/25 font-mono self-start sm:self-auto">
          Operational Grade: {scorecard.waitingTimeIndex >= 80 ? 'A (Optimal)' : scorecard.waitingTimeIndex >= 65 ? 'B (Good)' : 'C (Saturated)'}
        </span>
      </div>

      {/* 5 Indicator Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {/* Metric 1: Waiting Time Index */}
        <div className="bg-surface-dark/80 p-4 rounded-xl border border-border-subtle space-y-2">
          <div className="flex items-center justify-between text-xs text-text-muted">
            <span className="font-semibold text-[11px] uppercase tracking-wider">Delay Index</span>
            <Clock size={14} className="text-cyan" />
          </div>
          <div className="text-2xl font-bold font-mono text-cyan">
            {scorecard.waitingTimeIndex}
            <span className="text-xs text-text-muted font-normal">/100</span>
          </div>
          <p className="text-[10px] text-text-secondary leading-relaxed">
            Formula: 100 - (AvgDelay × 2.2). Higher score represents smooth free-flow motion.
          </p>
        </div>

        {/* Metric 2: Queue Efficiency */}
        <div className="bg-surface-dark/80 p-4 rounded-xl border border-border-subtle space-y-2">
          <div className="flex items-center justify-between text-xs text-text-muted">
            <span className="font-semibold text-[11px] uppercase tracking-wider">Queue Effic.</span>
            <Layers size={14} className="text-purple-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-purple-400">
            {scorecard.queueEfficiency}
            <span className="text-xs text-text-muted font-normal">/100</span>
          </div>
          <p className="text-[10px] text-text-secondary leading-relaxed">
            Formula: 100 - (AvgQueue × 14). Evaluates rapid queue flushing before red cycles.
          </p>
        </div>

        {/* Metric 3: Throughput */}
        <div className="bg-surface-dark/80 p-4 rounded-xl border border-border-subtle space-y-2">
          <div className="flex items-center justify-between text-xs text-text-muted">
            <span className="font-semibold text-[11px] uppercase tracking-wider">Throughput</span>
            <TrendingUp size={14} className="text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-emerald-400">
            {scorecard.vehicleThroughput}
            <span className="text-xs text-text-muted font-normal ml-1">veh/min</span>
          </div>
          <p className="text-[10px] text-text-secondary leading-relaxed">
            Formula: Completed Crossings / Elapsed Minutes. Measures corridor flow volume.
          </p>
        </div>

        {/* Metric 4: Signal Utilization */}
        <div className="bg-surface-dark/80 p-4 rounded-xl border border-border-subtle space-y-2">
          <div className="flex items-center justify-between text-xs text-text-muted">
            <span className="font-semibold text-[11px] uppercase tracking-wider">Utilization</span>
            <Activity size={14} className="text-blue-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-blue-400">
            {scorecard.signalUtilization}%
          </div>
          <p className="text-[10px] text-text-secondary leading-relaxed">
            Formula: (Moving / Active) × 100. Percentage of green interval serving active vehicles.
          </p>
        </div>

        {/* Metric 5: Congestion Index */}
        <div className="bg-surface-dark/80 p-4 rounded-xl border border-border-subtle space-y-2">
          <div className="flex items-center justify-between text-xs text-text-muted">
            <span className="font-semibold text-[11px] uppercase tracking-wider">Congestion</span>
            <span className={`w-2 h-2 rounded-full ${scorecard.congestionIndex > 50 ? 'bg-amber-500' : 'bg-emerald-500'}`} />
          </div>
          <div className={`text-2xl font-bold font-mono ${scorecard.congestionIndex > 50 ? 'text-amber-400' : 'text-emerald-400'}`}>
            {scorecard.congestionIndex}
            <span className="text-xs text-text-muted font-normal">/100</span>
          </div>
          <p className="text-[10px] text-text-secondary leading-relaxed">
            Formula: (Density × 0.7) + (Queue × 6). Lower value represents minimal intersection friction.
          </p>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-surface-dark border border-border-subtle text-[11px] text-text-muted flex items-start gap-2">
        <Info size={14} className="text-cyan flex-shrink-0 mt-0.5" />
        <span>
          Performance indices are mathematically synthesized from physical simulation telemetry for academic demonstration in Intelligent Transportation Systems coursework.
        </span>
      </div>
    </div>
  );
};
