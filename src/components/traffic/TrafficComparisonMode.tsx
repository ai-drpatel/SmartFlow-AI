import React from 'react';
import {
  GitCompare,
  TrendingDown,
  TrendingUp,
  Clock,
  Zap,
  Info,
} from 'lucide-react';
import { ComparisonMetrics } from '@/types/trafficIntelligence';

interface TrafficComparisonModeProps {
  comparisonData: {
    fixed: ComparisonMetrics;
    adaptive: ComparisonMetrics;
    improvements: {
      waitReductionPct: number;
      queueReductionPct: number;
      throughputGainPct: number;
      congestionReductionPct: number;
    };
  };
  activeMode: 'fixed' | 'adaptive';
  onSwitchMode: (mode: 'fixed' | 'adaptive') => void;
}

export const TrafficComparisonMode: React.FC<TrafficComparisonModeProps> = ({
  comparisonData,
  activeMode,
  onSwitchMode,
}) => {
  const { fixed, adaptive, improvements } = comparisonData;

  return (
    <div className="bg-glass-card rounded-2xl p-5 border border-border-subtle shadow-xl space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border-subtle/70">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan/10 flex items-center justify-center text-cyan">
            <GitCompare size={18} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-text-primary">
              Control Strategy Benchmark: Fixed-Time vs Adaptive AI
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Empirical side-by-side comparison under equivalent intersection traffic conditions.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-surface-dark p-1 rounded-xl border border-border-subtle text-xs">
          <span className="text-text-muted px-2">Simulated Controller:</span>
          <button
            onClick={() => onSwitchMode('fixed')}
            className={`px-3 py-1 rounded-lg font-semibold transition-all ${
              activeMode === 'fixed'
                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Fixed-Time Mode
          </button>
          <button
            onClick={() => onSwitchMode('adaptive')}
            className={`px-3 py-1 rounded-lg font-semibold transition-all ${
              activeMode === 'adaptive'
                ? 'bg-cyan text-background font-bold shadow-glow-cyan-sm'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Adaptive AI Mode
          </button>
        </div>
      </div>

      {/* 4 Improvement Highlight Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Metric 1: Wait Time Reduction */}
        <div className="bg-surface-dark/80 p-3.5 rounded-xl border border-border-subtle space-y-1">
          <div className="flex items-center justify-between text-xs text-text-muted">
            <span>Delay Reduction</span>
            <TrendingDown size={14} className="text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-emerald-400">
            -{improvements.waitReductionPct}%
          </div>
          <span className="text-[10px] text-text-secondary block">
            from {fixed.avgWaitTimeSec}s to {adaptive.avgWaitTimeSec}s avg
          </span>
        </div>

        {/* Metric 2: Queue Reduction */}
        <div className="bg-surface-dark/80 p-3.5 rounded-xl border border-border-subtle space-y-1">
          <div className="flex items-center justify-between text-xs text-text-muted">
            <span>Queue Length</span>
            <TrendingDown size={14} className="text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-emerald-400">
            -{improvements.queueReductionPct}%
          </div>
          <span className="text-[10px] text-text-secondary block">
            from {fixed.avgQueueLength} to {adaptive.avgQueueLength} vehs
          </span>
        </div>

        {/* Metric 3: Throughput Gain */}
        <div className="bg-surface-dark/80 p-3.5 rounded-xl border border-border-subtle space-y-1">
          <div className="flex items-center justify-between text-xs text-text-muted">
            <span>Flow Throughput</span>
            <TrendingUp size={14} className="text-cyan" />
          </div>
          <div className="text-2xl font-bold font-mono text-cyan">
            +{improvements.throughputGainPct}%
          </div>
          <span className="text-[10px] text-text-secondary block">
            from {fixed.throughputVehPerMin} to {adaptive.throughputVehPerMin} veh/min
          </span>
        </div>

        {/* Metric 4: Congestion Drop */}
        <div className="bg-surface-dark/80 p-3.5 rounded-xl border border-border-subtle space-y-1">
          <div className="flex items-center justify-between text-xs text-text-muted">
            <span>Congestion Index</span>
            <TrendingDown size={14} className="text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-emerald-400">
            -{improvements.congestionReductionPct}%
          </div>
          <span className="text-[10px] text-text-secondary block">
            from {fixed.congestionIndex}/100 to {adaptive.congestionIndex}/100
          </span>
        </div>
      </div>

      {/* Side-by-Side Detailed Breakdown Table */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        {/* Strategy A: Fixed-Time Baseline */}
        <div
          className={`p-4 rounded-xl border space-y-3 transition-all ${
            activeMode === 'fixed'
              ? 'bg-amber-500/10 border-amber-500/40 shadow-sm'
              : 'bg-surface-dark/60 border-border-subtle'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-bold text-text-primary text-sm flex items-center gap-1.5">
              <Clock size={15} className="text-amber-400" /> Fixed-Time Signal Strategy
            </span>
            <span className="text-[10px] font-mono bg-surface-dark px-2 py-0.5 rounded text-text-muted">
              Pre-Timed 20s
            </span>
          </div>

          <p className="text-[11px] text-text-secondary leading-relaxed">
            Allocates rigid 20-second green intervals regardless of real-time queue lengths or idle corridors.
          </p>

          <div className="space-y-1.5 pt-1">
            <div className="flex justify-between py-1 border-b border-border-subtle/50">
              <span className="text-text-muted">Average Vehicle Delay:</span>
              <span className="font-mono font-bold text-text-primary">{fixed.avgWaitTimeSec}s</span>
            </div>
            <div className="flex justify-between py-1 border-b border-border-subtle/50">
              <span className="text-text-muted">Average Queue Length:</span>
              <span className="font-mono font-bold text-text-primary">{fixed.avgQueueLength} vehicles</span>
            </div>
            <div className="flex justify-between py-1 border-b border-border-subtle/50">
              <span className="text-text-muted">Max Peak Queue:</span>
              <span className="font-mono font-bold text-text-primary">{fixed.maxQueueLength} vehicles</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-text-muted">Total Cumulative Delay:</span>
              <span className="font-mono font-bold text-text-primary">{fixed.totalWaitTimeSec}s</span>
            </div>
          </div>
        </div>

        {/* Strategy B: Adaptive AI Optimization */}
        <div
          className={`p-4 rounded-xl border space-y-3 transition-all ${
            activeMode === 'adaptive'
              ? 'bg-cyan/10 border-cyan/40 shadow-glow-cyan-sm'
              : 'bg-surface-dark/60 border-border-subtle'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-bold text-text-primary text-sm flex items-center gap-1.5">
              <Zap size={15} className="text-cyan" /> Adaptive AI Signal Strategy
            </span>
            <span className="text-[10px] font-mono bg-cyan/15 text-cyan px-2 py-0.5 rounded font-bold">
              Dynamic 10s-45s
            </span>
          </div>

          <p className="text-[11px] text-text-secondary leading-relaxed">
            Continuously balances multi-criteria queue priority, terminates empty green phases early, and clears high queues.
          </p>

          <div className="space-y-1.5 pt-1">
            <div className="flex justify-between py-1 border-b border-border-subtle/50">
              <span className="text-text-muted">Average Vehicle Delay:</span>
              <span className="font-mono font-bold text-cyan">{adaptive.avgWaitTimeSec}s</span>
            </div>
            <div className="flex justify-between py-1 border-b border-border-subtle/50">
              <span className="text-text-muted">Average Queue Length:</span>
              <span className="font-mono font-bold text-cyan">{adaptive.avgQueueLength} vehicles</span>
            </div>
            <div className="flex justify-between py-1 border-b border-border-subtle/50">
              <span className="text-text-muted">Max Peak Queue:</span>
              <span className="font-mono font-bold text-cyan">{adaptive.maxQueueLength} vehicles</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-text-muted">Total Cumulative Delay:</span>
              <span className="font-mono font-bold text-cyan">{adaptive.totalWaitTimeSec}s</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scientific Disclaimer */}
      <div className="p-3 rounded-xl bg-surface-dark border border-border-subtle text-[11px] text-text-muted flex items-start gap-2">
        <Info size={14} className="text-cyan flex-shrink-0 mt-0.5" />
        <span>
          Benchmark comparisons are computed deterministically from active simulation physics and car-following dynamics to demonstrate intelligent transportation systems principles.
        </span>
      </div>
    </div>
  );
};
