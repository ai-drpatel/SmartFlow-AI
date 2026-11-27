import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { BENEFITS_DATA, CHALLENGES_DATA } from '@/data/caseStudiesData';
import { ChallengeItem } from '@/types/caseStudies';

export const BenefitsChallenges: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'benefits' | 'challenges'>('benefits');
  const [selectedChallengeId, setSelectedChallengeId] = useState<string>('challenge-1');

  const selectedChallenge: ChallengeItem =
    CHALLENGES_DATA.find((c) => c.id === selectedChallengeId) || CHALLENGES_DATA[0];

  return (
    <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-6">
      {/* Header & Tab Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border-subtle/70 pb-3">
        <div>
          <h4 className="text-base font-bold text-text-primary">
            Societal Benefits & Core Technical Challenges
          </h4>
          <p className="text-xs text-text-secondary mt-0.5">
            Objective evaluation of empirical advantages and critical open obstacles in autonomous transportation.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('benefits')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'benefits'
                ? 'bg-emerald-500 text-surface-dark font-black shadow-[0_0_12px_rgba(34,197,94,0.3)]'
                : 'bg-surface-dark border border-border-subtle text-text-muted hover:text-text-primary'
            }`}
          >
            Benefits (07)
          </button>
          <button
            onClick={() => setActiveTab('challenges')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'challenges'
                ? 'bg-amber-500 text-surface-dark font-black shadow-[0_0_12px_rgba(245,158,11,0.3)]'
                : 'bg-surface-dark border border-border-subtle text-text-muted hover:text-text-primary'
            }`}
          >
            Challenges & Edge Cases (10)
          </button>
        </div>
      </div>

      {/* TAB 1: BENEFITS */}
      {activeTab === 'benefits' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {BENEFITS_DATA.map((b) => (
            <div
              key={b.id}
              className="bg-surface-dark p-4 rounded-xl border border-border-subtle flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    {b.impactArea}
                  </span>
                  <CheckCircle2 size={14} className="text-emerald-400" />
                </div>
                <h5 className="text-xs font-bold text-text-primary mt-1">{b.title}</h5>
                <p className="text-[11px] text-text-secondary leading-relaxed">{b.description}</p>
              </div>

              <div className="pt-2 border-t border-border-subtle/50 text-[10px] text-text-muted italic">
                {b.realWorldEvidence}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: CHALLENGES & OPEN PROBLEMS */}
      {activeTab === 'challenges' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Challenge List on Left (5 cols) */}
          <div className="lg:col-span-5 space-y-2 max-h-96 overflow-y-auto pr-1">
            {CHALLENGES_DATA.map((c, idx) => {
              const isSelected = c.id === selectedChallenge.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedChallengeId(c.id)}
                  className={`w-full p-2.5 rounded-xl border text-left text-xs transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-amber-500/15 border-amber-400 text-text-primary font-bold shadow-[0_0_10px_rgba(245,158,11,0.2)]'
                      : 'bg-surface-dark border-border-subtle text-text-secondary hover:text-text-primary hover:bg-surface-card'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <span className="text-[10px] font-mono text-text-muted">0{idx + 1}</span>
                    <span className="truncate">{c.title}</span>
                  </div>
                  <span className="text-[9px] uppercase px-1.5 py-0.2 rounded bg-surface-card text-text-muted flex-shrink-0 ml-1">
                    {c.category}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Challenge In-Depth Inspector (7 cols) */}
          <div className="lg:col-span-7 bg-surface-dark rounded-xl p-4 border border-border-subtle space-y-3.5 text-xs">
            <div className="flex items-center justify-between border-b border-border-subtle/60 pb-2">
              <span className="font-bold text-amber-400 text-sm">{selectedChallenge.title}</span>
              <span className="text-[10px] font-mono text-text-muted bg-surface-card px-2 py-0.5 rounded border border-border-subtle">
                {selectedChallenge.category}
              </span>
            </div>

            <p className="text-text-secondary leading-relaxed">
              {selectedChallenge.description}
            </p>

            <div className="space-y-2 pt-1">
              <div className="bg-surface-card p-3 rounded-lg border border-border-subtle/50 space-y-1">
                <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider block">
                  Why This Matters for Safety
                </span>
                <p className="text-[11px] text-text-secondary leading-snug">
                  {selectedChallenge.whyItMatters}
                </p>
              </div>

              <div className="bg-surface-card p-3 rounded-lg border border-border-subtle/50 space-y-1">
                <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider block">
                  Transportation Scenario Example
                </span>
                <p className="text-[11px] text-text-secondary leading-snug">
                  {selectedChallenge.transportationExample}
                </p>
              </div>

              <div className="bg-emerald-500/5 p-3 rounded-lg border border-emerald-500/20 space-y-1">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">
                  Engineering & Algorithmic Mitigation
                </span>
                <p className="text-[11px] text-emerald-200 leading-snug">
                  {selectedChallenge.potentialMitigation}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
