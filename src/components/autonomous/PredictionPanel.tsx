import React from 'react';
import {
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import { BehaviorPrediction } from '@/types/autonomous';

interface PredictionPanelProps {
  predictions: BehaviorPrediction[];
}

export const PredictionPanel: React.FC<PredictionPanelProps> = ({ predictions }) => {
  return (
    <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
        <div className="flex items-center gap-2">
          <TrendingUp size={18} className="text-cyan" />
          <h4 className="text-base font-bold text-text-primary">
            Behavior & Trajectory Prediction (3.0s Horizon)
          </h4>
        </div>
        <span className="text-xs text-text-muted">
          Forward Projections: <span className="text-cyan font-bold">{predictions.length}</span>
        </span>
      </div>

      {predictions.length === 0 ? (
        <div className="text-xs text-text-muted text-center py-6">
          No dynamic interaction targets within prediction envelope.
        </div>
      ) : (
        <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
          {predictions.map((pred) => (
            <div
              key={pred.entityId}
              className="bg-surface-dark p-3 rounded-xl border border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-cyan">{pred.entityId.slice(0, 10)}</span>
                  <span className="text-[10px] uppercase font-semibold text-text-muted bg-surface-card px-1.5 py-0.2 rounded">
                    {pred.entityType}
                  </span>
                  <span className="text-text-muted font-mono text-[11px]">
                    Heading: {pred.currentHeadingDeg}°
                  </span>
                </div>
                <div className="text-text-primary font-medium">{pred.intention}</div>
              </div>

              <div className="flex items-center gap-3 font-mono">
                <span className="text-text-muted">Time Horizon: {pred.timeHorizonSec}s</span>
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                    pred.conflictProbability > 0.5
                      ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                      : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  }`}
                >
                  Conflict: {Math.round(pred.conflictProbability * 100)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="text-[11px] text-text-muted italic flex items-center gap-1.5 pt-1 border-t border-border-subtle/50">
        <Sparkles size={12} className="text-cyan flex-shrink-0" />
        <span>Kinematic constant-turn-rate trajectory extrapolation; labeled as educational behavior prediction.</span>
      </div>
    </div>
  );
};
