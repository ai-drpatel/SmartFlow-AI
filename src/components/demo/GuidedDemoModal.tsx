import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Compass,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { GUIDED_DEMO_STEPS } from '@/data/guidedDemoData';

interface GuidedDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuidedDemoModal: React.FC<GuidedDemoModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);

  if (!isOpen) return null;

  const currentStep = GUIDED_DEMO_STEPS[currentStepIdx];
  const isFirst = currentStepIdx === 0;
  const isLast = currentStepIdx === GUIDED_DEMO_STEPS.length - 1;

  const handleNavigateToPage = () => {
    navigate(currentStep.targetPage);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
      <div className="bg-surface-dark border border-cyan/40 rounded-2xl max-w-2xl w-full p-6 shadow-2xl shadow-cyan/20 space-y-6 relative">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-border-subtle pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan/15 flex items-center justify-center text-cyan">
              <Compass size={18} />
            </div>
            <div>
              <span className="text-xs font-mono font-bold text-cyan uppercase tracking-wider block">
                Guided Demonstration Tour • Step {currentStep.step} of {GUIDED_DEMO_STEPS.length}
              </span>
              <h3 className="text-lg font-bold text-text-primary mt-0.5">
                {currentStep.title}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-card transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Progress Stepper Pills */}
        <div className="grid grid-cols-5 gap-1.5">
          {GUIDED_DEMO_STEPS.map((step, idx) => (
            <button
              key={step.step}
              onClick={() => setCurrentStepIdx(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === currentStepIdx
                  ? 'bg-cyan shadow-[0_0_8px_rgba(0,217,255,0.6)]'
                  : idx < currentStepIdx
                  ? 'bg-emerald-500'
                  : 'bg-surface-card'
              }`}
              title={step.title}
            />
          ))}
        </div>

        {/* Step Content */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20">
              Module: {currentStep.moduleName} ({currentStep.badge})
            </span>
            <span className="text-xs text-text-muted font-mono">
              Target: {currentStep.targetPage}
            </span>
          </div>

          <div className="bg-surface-card p-3.5 rounded-xl border border-border-subtle/50 space-y-1">
            <span className="text-xs font-bold text-text-primary uppercase tracking-wider block text-cyan">
              Demonstration Objective
            </span>
            <p className="text-xs text-text-secondary leading-relaxed">
              {currentStep.objective}
            </p>
          </div>

          <p className="text-xs text-text-secondary leading-relaxed">
            {currentStep.description}
          </p>

          {/* Suggested Interactive Actions */}
          <div className="bg-surface-card p-3.5 rounded-xl border border-border-subtle/50 space-y-2">
            <span className="text-xs font-bold text-text-primary flex items-center gap-1.5">
              <Sparkles size={13} className="text-amber-400" />
              Suggested Hands-On Actions to Perform
            </span>
            <div className="space-y-1.5 text-xs text-text-secondary">
              {currentStep.suggestedActions.map((action, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-cyan font-mono font-bold text-[10px] mt-0.5">•</span>
                  <span>{action}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Context */}
          <div className="bg-primary/5 p-3 rounded-lg border border-primary/20 text-xs text-text-muted">
            <strong className="text-primary font-semibold">Academic Context: </strong>
            {currentStep.academicContext}
          </div>
        </div>

        {/* Actions & Navigation Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border-subtle pt-4">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setCurrentStepIdx((prev) => Math.max(0, prev - 1))}
              disabled={isFirst}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                isFirst
                  ? 'opacity-40 cursor-not-allowed text-text-muted bg-surface-card'
                  : 'bg-surface-card text-text-primary hover:bg-surface-card-hover border border-border-subtle'
              }`}
            >
              <ChevronLeft size={14} />
              Previous
            </button>

            <button
              onClick={() => setCurrentStepIdx((prev) => Math.min(GUIDED_DEMO_STEPS.length - 1, prev + 1))}
              disabled={isLast}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                isLast
                  ? 'opacity-40 cursor-not-allowed text-text-muted bg-surface-card'
                  : 'bg-surface-card text-text-primary hover:bg-surface-card-hover border border-border-subtle'
              }`}
            >
              Next
              <ChevronRight size={14} />
            </button>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg text-xs text-text-muted hover:text-text-primary"
            >
              Close
            </button>
            <button
              onClick={handleNavigateToPage}
              className="px-4 py-2 rounded-lg text-xs font-bold bg-cyan text-surface-dark font-black hover:bg-cyan/90 transition-all flex items-center gap-1.5 shadow-[0_0_12px_rgba(0,217,255,0.3)]"
            >
              Launch Step {currentStep.step} ({currentStep.moduleName})
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
