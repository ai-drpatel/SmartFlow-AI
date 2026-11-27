import React, { useState } from 'react';
import {
  Cpu,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Database,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { TRAINING_LIFECYCLE_STAGES, ML_CONCEPTS_GLOSSARY } from '@/data/lab/trainingStages';
import { TrainingLifecycleStage } from '@/types/lab';

export const TrainingLifecycle: React.FC = () => {
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [trainSplit, setTrainSplit] = useState<number>(70);
  const [valSplit, setValSplit] = useState<number>(15);

  const testSplit = Math.max(0, 100 - trainSplit - valSplit);

  const currentStage: TrainingLifecycleStage = TRAINING_LIFECYCLE_STAGES[activeStageIdx];

  const handlePrev = () => {
    if (activeStageIdx > 0) setActiveStageIdx(activeStageIdx - 1);
  };

  const handleNext = () => {
    if (activeStageIdx < TRAINING_LIFECYCLE_STAGES.length - 1) setActiveStageIdx(activeStageIdx + 1);
  };

  const handleReset = () => {
    setActiveStageIdx(0);
    setTrainSplit(70);
    setValSplit(15);
  };

  return (
    <div className="space-y-6">
      {/* Title Card */}
      <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-pink-500 animate-pulse shadow-[0_0_8px_#ec4899]" />
              <span className="text-xs font-semibold text-pink-400 uppercase tracking-wider">
                Module 08 — Machine Learning Engineering (MLOps)
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-text-primary mt-1">
              Deep Learning Model Training & Deployment Lifecycle
            </h3>
            <p className="text-sm text-text-secondary mt-1">
              Trace the end-to-end development cycle from raw multi-camera data ingestion to loss backpropagation, evaluation benchmarks, and edge TensorRT inference.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleReset}
              className="px-3 py-1.5 rounded-xl border border-border-subtle bg-surface-dark hover:bg-surface-dark/80 text-text-secondary hover:text-text-primary text-xs flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw size={13} />
              <span>Reset</span>
            </button>
            <Link
              to="/project-info"
              className="px-3.5 py-1.5 rounded-xl bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/30 text-pink-300 text-xs font-medium flex items-center gap-1.5 transition-all"
            >
              <span>Project Information</span>
              <ExternalLink size={13} />
            </Link>
          </div>
        </div>

        {/* 10-Stage Interactive Timeline Grid */}
        <div className="mt-6 pt-5 border-t border-border-subtle/70">
          <div className="flex items-center justify-between mb-3 text-xs text-text-muted">
            <span>Development Lifecycle Sequence</span>
            <span>
              Stage {activeStageIdx + 1} of {TRAINING_LIFECYCLE_STAGES.length}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
            {TRAINING_LIFECYCLE_STAGES.map((st, idx) => {
              const isActive = idx === activeStageIdx;
              const isPast = idx < activeStageIdx;
              return (
                <button
                  key={st.id}
                  onClick={() => setActiveStageIdx(idx)}
                  className={`p-2 rounded-xl text-left border transition-all duration-200 flex flex-col justify-between h-22 ${
                    isActive
                      ? 'bg-pink-500/20 border-pink-400 text-text-primary shadow-[0_0_12px_rgba(236,72,153,0.3)] ring-1 ring-pink-400/50'
                      : isPast
                      ? 'bg-surface-dark/90 border-emerald-500/30 text-text-secondary'
                      : 'bg-surface-dark/40 border-border-subtle/50 text-text-muted hover:border-border-subtle hover:text-text-secondary'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`text-[9px] font-bold px-1 rounded ${
                        isActive
                          ? 'bg-pink-400 text-surface-dark'
                          : isPast
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-surface-dark text-text-muted'
                      }`}
                    >
                      {st.stageNumber}
                    </span>
                    {isPast && <CheckCircle2 size={12} className="text-emerald-400" />}
                  </div>

                  <div className="text-[10px] font-semibold leading-tight line-clamp-2 mt-1">
                    {st.title.replace(/^\d+\.\s*/, '')}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Split: Stage Detail & Dataset Splitting + ML Concepts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Active Stage Specification (7 cols) */}
        <div className="lg:col-span-7 bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-pink-500/10 flex items-center justify-center text-pink-400">
                <Cpu size={18} />
              </div>
              <div>
                <h4 className="text-base font-bold text-text-primary">{currentStage.title}</h4>
                <div className="text-xs text-text-muted">Engineering Milestone {currentStage.stageNumber}</div>
              </div>
            </div>
            <span className="text-xs font-mono text-pink-400 bg-pink-500/10 px-2 py-0.5 rounded border border-pink-500/20">
              Stage 0{currentStage.stageNumber}
            </span>
          </div>

          {/* Primary Objective */}
          <div className="space-y-1">
            <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">
              Core Technical Objective
            </span>
            <p className="text-sm text-text-primary leading-relaxed font-medium">
              {currentStage.objective}
            </p>
          </div>

          {/* Why It Is Required */}
          <div className="bg-surface-dark rounded-xl p-3.5 border border-border-subtle space-y-1">
            <span className="text-xs font-bold text-pink-300 uppercase tracking-wider block">
              Why This Stage Is Critical
            </span>
            <p className="text-xs text-text-secondary leading-relaxed">
              {currentStage.whyRequired}
            </p>
          </div>

          {/* Autonomous Vehicle Real-World Example */}
          <div className="bg-surface-dark rounded-xl p-3.5 border border-border-subtle space-y-1">
            <span className="text-xs font-bold text-cyan uppercase tracking-wider block">
              Autonomous Transportation Case Study
            </span>
            <p className="text-xs text-text-secondary leading-relaxed">
              {currentStage.avExample}
            </p>
          </div>

          {/* Key Output Artifact & Tools */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-surface-dark p-3 rounded-xl border border-border-subtle space-y-1">
              <span className="text-[10px] text-text-muted uppercase font-bold block">
                Primary Output Artifact
              </span>
              <div className="text-xs font-mono text-emerald-400 font-bold">
                {currentStage.keyOutput}
              </div>
            </div>

            <div className="bg-surface-dark p-3 rounded-xl border border-border-subtle space-y-1">
              <span className="text-[10px] text-text-muted uppercase font-bold block">
                Industry Standard Tools
              </span>
              <div className="flex flex-wrap gap-1 mt-1">
                {currentStage.toolsUsed.map((tool, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] bg-surface-card px-2 py-0.5 rounded text-text-secondary border border-border-subtle/50"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Prev/Next Controls */}
          <div className="flex items-center justify-between pt-2 border-t border-border-subtle/60">
            <button
              onClick={handlePrev}
              disabled={activeStageIdx === 0}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeStageIdx === 0
                  ? 'opacity-40 cursor-not-allowed bg-surface-dark text-text-muted border border-border-subtle'
                  : 'bg-surface-dark hover:bg-surface-card text-text-primary border border-border-subtle hover:border-pink-400'
              }`}
            >
              <ChevronLeft size={15} />
              <span>Previous Stage</span>
            </button>

            <button
              onClick={handleNext}
              disabled={activeStageIdx === TRAINING_LIFECYCLE_STAGES.length - 1}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeStageIdx === TRAINING_LIFECYCLE_STAGES.length - 1
                  ? 'opacity-40 cursor-not-allowed bg-surface-dark text-text-muted border border-border-subtle'
                  : 'bg-pink-500 text-white hover:bg-pink-400 shadow-[0_0_12px_rgba(236,72,153,0.3)]'
              }`}
            >
              <span>Next Stage</span>
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        {/* Right: Dataset Splitting Simulator & Core ML Concepts (5 cols) */}
        <div className="lg:col-span-5 bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
            <div className="flex items-center gap-2">
              <Database size={16} className="text-pink-400" />
              <h4 className="text-base font-bold text-text-primary">
                Dataset Splitting Architecture
              </h4>
            </div>
            <span className="text-xs font-mono text-cyan">70 / 15 / 15 Standard</span>
          </div>

          {/* Visual Partition Bar */}
          <div className="space-y-2">
            <div className="w-full h-4 rounded-full overflow-hidden flex bg-surface-dark border border-border-subtle">
              <div
                className="bg-cyan flex items-center justify-center text-[9px] text-surface-dark font-black transition-all"
                style={{ width: `${trainSplit}%` }}
              >
                {trainSplit > 15 ? `${trainSplit}% Train` : ''}
              </div>
              <div
                className="bg-purple-500 flex items-center justify-center text-[9px] text-white font-black transition-all"
                style={{ width: `${valSplit}%` }}
              >
                {valSplit > 10 ? `${valSplit}% Val` : ''}
              </div>
              <div
                className="bg-emerald-400 flex items-center justify-center text-[9px] text-surface-dark font-black transition-all"
                style={{ width: `${testSplit}%` }}
              >
                {testSplit > 10 ? `${testSplit}% Test` : ''}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-text-muted font-mono">
              <span className="text-cyan font-semibold">● Training ({trainSplit}%)</span>
              <span className="text-purple-400 font-semibold">● Validation ({valSplit}%)</span>
              <span className="text-emerald-400 font-semibold">● Testing ({testSplit}%)</span>
            </div>
          </div>

          {/* Interactive Split Sliders */}
          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-text-muted">Training Set Ratio</span>
                <span className="font-mono text-cyan font-bold">{trainSplit}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="85"
                value={trainSplit}
                onChange={(e) => setTrainSplit(parseInt(e.target.value))}
                className="w-full accent-cyan"
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-text-muted">Validation Set Ratio</span>
                <span className="font-mono text-purple-400 font-bold">{valSplit}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="30"
                value={valSplit}
                onChange={(e) => setValSplit(parseInt(e.target.value))}
                className="w-full accent-purple-400"
              />
            </div>
          </div>

          {/* Deep Learning Concepts Glossary */}
          <div className="space-y-2 pt-2 border-t border-border-subtle/60">
            <div className="text-xs font-bold text-text-muted uppercase tracking-wider">
              Core Deep Learning Concepts
            </div>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {ML_CONCEPTS_GLOSSARY.map((concept, idx) => (
                <div key={idx} className="bg-surface-dark p-2.5 rounded-lg border border-border-subtle text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-text-primary text-[11px]">{concept.term}</span>
                    <span className="text-[10px] text-pink-400 font-mono">{concept.shortDef}</span>
                  </div>
                  <p className="text-[10px] text-text-secondary leading-relaxed">{concept.explanation}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Disclaimer */}
          <div className="text-[11px] text-text-muted italic flex items-center gap-1.5 pt-2 border-t border-border-subtle/60">
            <Sparkles size={12} className="text-pink-400 flex-shrink-0" />
            <span>Educational lifecycle overview; SmartFlow AI does not run cloud model training within this browser sandbox.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
