import React from 'react';
import {
  Brain,
  CheckCircle2,
} from 'lucide-react';
import { DecisionExplanation } from '@/types/autonomous';

interface DecisionEnginePanelProps {
  explanation: DecisionExplanation | null;
}

export const DecisionEnginePanel: React.FC<DecisionEnginePanelProps> = ({ explanation }) => {
  if (!explanation) {
    return (
      <div className="bg-glass-card rounded-2xl p-5 border border-border-subtle text-center text-text-muted text-xs">
        Decision engine awaiting simulation frame update.
      </div>
    );
  }

  return (
    <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
        <div className="flex items-center gap-2">
          <Brain size={18} className="text-cyan" />
          <h4 className="text-base font-bold text-text-primary">
            Explainable Driving Decision Engine
          </h4>
        </div>
        <span
          className={`text-xs font-bold px-2.5 py-0.5 rounded uppercase ${
            explanation.state === 'EMERGENCY_YIELD' || explanation.state === 'OBSTACLE_AVOIDANCE'
              ? 'bg-red-500/20 text-red-400 border border-red-500/30'
              : explanation.state === 'WAITING_FOR_SIGNAL' || explanation.state === 'WAITING_FOR_PEDESTRIAN'
              ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
              : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
          }`}
        >
          {explanation.state}
        </span>
      </div>

      {/* Decision Card Breakdown */}
      <div className="space-y-3">
        {/* Situation */}
        <div className="bg-surface-dark p-3 rounded-xl border border-border-subtle space-y-1">
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">
            Detected Driving Situation
          </span>
          <p className="text-xs text-text-primary font-medium leading-relaxed">
            {explanation.situation}
          </p>
        </div>

        {/* Decision & Reason */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-surface-dark p-3 rounded-xl border border-cyan/20 space-y-1">
            <span className="text-[10px] font-bold text-cyan uppercase tracking-wider block">
              Autonomous Decision Made
            </span>
            <p className="text-xs text-cyan-200 leading-relaxed font-semibold">
              {explanation.decisionMade}
            </p>
          </div>

          <div className="bg-surface-dark p-3 rounded-xl border border-border-subtle space-y-1">
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">
              Underlying Causal Reason
            </span>
            <p className="text-xs text-text-secondary leading-relaxed">
              {explanation.reason}
            </p>
          </div>
        </div>

        {/* Next Action */}
        <div className="bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={15} className="text-emerald-400 flex-shrink-0" />
            <span className="text-emerald-200 font-medium">{explanation.nextAction}</span>
          </div>
          <span className="text-[10px] text-text-muted font-mono">Loop Rate: 10 Hz</span>
        </div>
      </div>
    </div>
  );
};
