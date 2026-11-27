import React from 'react';
import {
  Brain,
  Sparkles,
  ArrowRight,
  Clock,
  Layers,
  Users,
  CheckCircle2,
} from 'lucide-react';
import { DecisionLogEntry } from '@/types/trafficIntelligence';

interface TrafficDecisionEnginePanelProps {
  currentDecision: DecisionLogEntry;
  decisionHistory: DecisionLogEntry[];
}

export const TrafficDecisionEnginePanel: React.FC<TrafficDecisionEnginePanelProps> = ({
  currentDecision,
  decisionHistory,
}) => {
  const formatTime = (ts: number) => {
    const d = new Date(ts);
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-glass-card rounded-2xl p-5 border border-border-subtle shadow-xl space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border-subtle/70">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan/10 flex items-center justify-center text-cyan">
            <Brain size={18} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-text-primary">
              Traffic AI Decision Engine
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Transparent explainability pipeline providing real-time rationale for every signal allocation.
            </p>
          </div>
        </div>

        <span className="text-[11px] bg-cyan/10 text-cyan px-2.5 py-1 rounded-full border border-cyan/25 font-mono self-start sm:self-auto flex items-center gap-1.5">
          <Sparkles size={12} /> Explainable Decision Log
        </span>
      </div>

      {/* Primary Active Decision Explanation Card */}
      <div className="bg-surface-dark/90 p-5 rounded-xl border border-cyan/30 shadow-glow-cyan-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan animate-pulse" />
            <span className="text-xs font-mono font-bold text-cyan uppercase tracking-wider">
              Active Controller Rationale
            </span>
          </div>
          <span className="text-xs font-mono text-text-muted">
            Evaluated at: {formatTime(currentDecision.timestamp)}
          </span>
        </div>

        {/* Condition & Selected Phase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-text-muted block">
              Detected Traffic Condition
            </span>
            <div className="text-sm font-bold text-text-primary">
              {currentDecision.conditionDetected}
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              {currentDecision.reason}
            </p>
          </div>

          <div className="space-y-1 bg-surface-card/60 p-3 rounded-xl border border-border-subtle/70">
            <span className="text-[10px] uppercase font-bold text-cyan block">
              Selected Phase & Green Allocation
            </span>
            <div className="text-base font-extrabold text-cyan font-mono flex items-center gap-2">
              <span>{currentDecision.selectedCorridor} Corridor</span>
              <ArrowRight size={14} />
              <span>{currentDecision.allocatedGreenSec}s Green</span>
            </div>
            <p className="text-[11px] text-text-muted">
              Opposing corridors held safely behind red stop lines to prevent intersection gridlock.
            </p>
          </div>
        </div>

        {/* Quantitative Influencing Factors Grid */}
        <div>
          <span className="text-[10px] uppercase font-bold text-text-muted block mb-2">
            Quantitative Factors Influencing This Allocation:
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="bg-surface-card p-2.5 rounded-lg border border-border-subtle">
              <span className="text-[10px] text-text-muted flex items-center gap-1">
                <Layers size={11} /> Max Queue
              </span>
              <span className="font-mono font-bold text-text-primary text-sm mt-0.5 block">
                {currentDecision.influencingFactors.queueLength} vehicles
              </span>
            </div>

            <div className="bg-surface-card p-2.5 rounded-lg border border-border-subtle">
              <span className="text-[10px] text-text-muted flex items-center gap-1">
                <Layers size={11} /> Corridor Density
              </span>
              <span className="font-mono font-bold text-cyan text-sm mt-0.5 block">
                {currentDecision.influencingFactors.densityPct}%
              </span>
            </div>

            <div className="bg-surface-card p-2.5 rounded-lg border border-border-subtle">
              <span className="text-[10px] text-text-muted flex items-center gap-1">
                <Clock size={11} /> Avg Approach Delay
              </span>
              <span className="font-mono font-bold text-text-primary text-sm mt-0.5 block">
                {currentDecision.influencingFactors.avgWaitSec}s
              </span>
            </div>

            <div className="bg-surface-card p-2.5 rounded-lg border border-border-subtle">
              <span className="text-[10px] text-text-muted flex items-center gap-1">
                <Users size={11} /> Peds Demand
              </span>
              <span className="font-mono font-bold text-emerald-400 text-sm mt-0.5 block">
                {currentDecision.influencingFactors.pedestriansCount} waiting
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Decision History Feed */}
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-text-primary block">
          Recent Decision History
        </span>

        <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
          {decisionHistory.slice(0, 6).map((item) => (
            <div
              key={item.id}
              className="p-2.5 rounded-xl bg-surface-dark/70 hover:bg-surface-card border border-border-subtle/70 transition-colors text-xs flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-2 min-w-0">
                <CheckCircle2 size={14} className="text-cyan flex-shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <span className="font-semibold text-text-primary">
                    {item.selectedCorridor} Corridor ({item.allocatedGreenSec}s)
                  </span>
                  <p className="text-[11px] text-text-secondary truncate mt-0.5">
                    {item.reason}
                  </p>
                </div>
              </div>

              <span className="font-mono text-[10px] text-text-muted flex-shrink-0">
                {formatTime(item.timestamp)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
