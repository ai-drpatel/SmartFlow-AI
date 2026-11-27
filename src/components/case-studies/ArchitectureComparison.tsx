import React, { useState } from 'react';
import { ARCHITECTURE_STAGES } from '@/data/caseStudiesData';

export const ArchitectureComparison: React.FC = () => {
  const [selectedStageIdx, setSelectedStageIdx] = useState<number>(2); // Default on Object Detection

  const activeStage = ARCHITECTURE_STAGES[selectedStageIdx];

  return (
    <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border-subtle/70 pb-3">
        <div>
          <h4 className="text-base font-bold text-text-primary">
            End-to-End System Architectures: AV vs. Smart City ITS
          </h4>
          <p className="text-xs text-text-secondary mt-0.5">
            Compare algorithmic stacks across mobile vehicular agents and fixed municipal infrastructure.
          </p>
        </div>
        <span className="text-xs font-mono text-cyan bg-cyan/10 px-2 py-0.5 rounded border border-cyan/20">
          Cross-Domain Systems Engineering
        </span>
      </div>

      {/* 7-Stage Horizontal Pipeline Stepper */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {ARCHITECTURE_STAGES.map((st, idx) => {
          const isActive = idx === selectedStageIdx;
          return (
            <button
              key={st.id}
              onClick={() => setSelectedStageIdx(idx)}
              className={`p-2.5 rounded-xl border text-left flex flex-col justify-between h-22 transition-all ${
                isActive
                  ? 'bg-cyan/20 border-cyan text-text-primary shadow-[0_0_12px_rgba(0,217,255,0.25)] ring-1 ring-cyan/50'
                  : 'bg-surface-dark border-border-subtle text-text-secondary hover:text-text-primary'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-[10px] font-bold font-mono text-cyan">
                  0{idx + 1}
                </span>
                <span
                  className={`text-[8px] uppercase tracking-wider font-semibold px-1 rounded ${
                    st.aiMethod === 'Deep Learning'
                      ? 'bg-purple-500/20 text-purple-300'
                      : st.aiMethod === 'Hybrid (DL + Rules)'
                      ? 'bg-cyan/20 text-cyan'
                      : 'bg-surface-card text-text-muted'
                  }`}
                >
                  {st.aiMethod === 'Deep Learning' ? 'DL' : st.aiMethod === 'Hybrid (DL + Rules)' ? 'HYBRID' : 'RULES'}
                </span>
              </div>
              <div className="text-[11px] font-bold leading-tight line-clamp-2 mt-1">
                {st.name.replace(/^\d+\.\s*/, '')}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detailed Comparison Card */}
      <div className="bg-surface-dark rounded-xl p-4 border border-border-subtle space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border-subtle/50 pb-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-text-primary">{activeStage.name}</span>
            <span className="text-xs text-text-muted">({activeStage.category.toUpperCase()})</span>
          </div>

          <span
            className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
              activeStage.aiMethod === 'Deep Learning'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                : activeStage.aiMethod === 'Hybrid (DL + Rules)'
                ? 'bg-cyan/20 text-cyan border border-cyan/30'
                : 'bg-surface-card text-text-muted border border-border-subtle'
            }`}
          >
            Algorithmic Paradigm: {activeStage.aiMethod}
          </span>
        </div>

        <p className="text-xs text-text-secondary leading-relaxed">
          {activeStage.description}
        </p>

        {/* Side-by-Side Context Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          {/* Autonomous Vehicle Side */}
          <div className="bg-surface-card p-3 rounded-lg border border-border-subtle/50 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-cyan uppercase tracking-wider">
              <span>Autonomous Vehicle Implementation</span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              {activeStage.avContext}
            </p>
          </div>

          {/* Smart Traffic Management Side */}
          <div className="bg-surface-card p-3 rounded-lg border border-border-subtle/50 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 uppercase tracking-wider">
              <span>Smart City Traffic System Implementation</span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              {activeStage.trafficContext}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
