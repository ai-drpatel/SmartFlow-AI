import React, { useState, useEffect } from 'react';
import {
  Zap,
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Info,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { YOLO_PIPELINE_STEPS } from '@/data/lab/yoloStages';
import { YOLOPipelineStep } from '@/types/lab';

export const YOLOExplorer: React.FC = () => {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const currentStep: YOLOPipelineStep = YOLO_PIPELINE_STEPS[activeStepIdx];

  // Auto-play timer stepping through pipeline
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isPlaying) {
      timer = setInterval(() => {
        setActiveStepIdx((prev) => {
          if (prev >= YOLO_PIPELINE_STEPS.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 2200);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handlePrev = () => {
    setIsPlaying(false);
    if (activeStepIdx > 0) setActiveStepIdx(activeStepIdx - 1);
  };

  const handleNext = () => {
    setIsPlaying(false);
    if (activeStepIdx < YOLO_PIPELINE_STEPS.length - 1) setActiveStepIdx(activeStepIdx + 1);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setActiveStepIdx(0);
  };

  return (
    <div className="space-y-6">
      {/* Title Card & Global Controls */}
      <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse shadow-[0_0_8px_#3b82f6]" />
              <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
                Module 02 — Single-Stage Object Detection
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-text-primary mt-1">
              YOLO Perception Pipeline (10-Stage Architecture)
            </h3>
            <p className="text-sm text-text-secondary mt-1">
              Deconstruct how single-pass You Only Look Once detectors predict bounding boxes and classes across dense spatial anchor grids simultaneously.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`px-3.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                isPlaying
                  ? 'bg-amber-500 text-surface-dark border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.3)]'
                  : 'bg-cyan/15 text-cyan border-cyan/40 hover:bg-cyan/25'
              }`}
            >
              {isPlaying ? <Pause size={13} /> : <Play size={13} />}
              <span>{isPlaying ? 'Pause Auto-Play' : 'Play Pipeline'}</span>
            </button>

            <button
              onClick={handleReset}
              className="px-3 py-1.5 rounded-xl border border-border-subtle bg-surface-dark hover:bg-surface-dark/80 text-text-secondary hover:text-text-primary text-xs flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw size={13} />
              <span>Reset</span>
            </button>

            <Link
              to="/detection"
              className="px-3.5 py-1.5 rounded-xl bg-surface-dark hover:bg-surface-card border border-border-subtle text-text-primary text-xs font-medium flex items-center gap-1.5 transition-all"
            >
              <span>Perception Studio</span>
              <ExternalLink size={13} />
            </Link>
          </div>
        </div>

        {/* 10-Step Interactive Stepper Matrix */}
        <div className="mt-6 pt-5 border-t border-border-subtle/70">
          <div className="flex items-center justify-between mb-3 text-xs text-text-muted">
            <span>Perception Stages (Single-Pass Forward Flow)</span>
            <span>
              Stage {activeStepIdx + 1} of {YOLO_PIPELINE_STEPS.length}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
            {YOLO_PIPELINE_STEPS.map((step, idx) => {
              const isActive = idx === activeStepIdx;
              const isPast = idx < activeStepIdx;

              return (
                <button
                  key={step.id}
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveStepIdx(idx);
                  }}
                  className={`p-2 rounded-xl text-left border transition-all duration-200 flex flex-col justify-between h-24 ${
                    isActive
                      ? 'bg-blue-500/20 border-blue-400 text-text-primary shadow-[0_0_12px_rgba(59,130,246,0.3)] ring-1 ring-blue-400/50'
                      : isPast
                      ? 'bg-surface-dark/90 border-emerald-500/30 text-text-secondary'
                      : 'bg-surface-dark/40 border-border-subtle/50 text-text-muted hover:border-border-subtle hover:text-text-secondary'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`text-[9px] font-bold px-1 rounded ${
                        isActive
                          ? 'bg-blue-400 text-surface-dark'
                          : isPast
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-surface-dark text-text-muted'
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <span className="text-[8px] uppercase tracking-wider text-text-muted">
                      {step.stageGroup}
                    </span>
                  </div>

                  <div className="text-[10px] font-semibold leading-tight line-clamp-2 mt-1">
                    {step.title.replace(/^\d+\.\s*/, '')}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Split: Stage Details & Single-Stage Architectural Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Detailed Stage Inspection (7 cols) */}
        <div className="lg:col-span-7 bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                <Zap size={18} />
              </div>
              <div>
                <h4 className="text-base font-bold text-text-primary">
                  {currentStep.title}
                </h4>
                <div className="text-xs text-text-muted">{currentStep.subtitle}</div>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] uppercase text-text-muted font-semibold block">
                Tensor Representation
              </span>
              <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                {currentStep.tensorShape}
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-text-secondary leading-relaxed">
            {currentStep.description}
          </p>

          {/* Technical Specifications */}
          <div className="bg-surface-dark rounded-xl p-4 border border-border-subtle space-y-2.5">
            <div className="text-xs font-bold text-text-muted uppercase tracking-wider">
              Technical Implementation Details
            </div>
            <ul className="space-y-2">
              {currentStep.technicalDetails.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-text-secondary leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Concept Box */}
          <div className="bg-blue-500/10 rounded-xl p-3.5 border border-blue-500/20">
            <div className="text-[11px] font-bold text-blue-300 uppercase tracking-wide">
              Core Architectural Concept
            </div>
            <p className="text-xs text-blue-100 mt-1">
              {currentStep.keyConcept}
            </p>
          </div>

          {/* Stepper Navigation Buttons */}
          <div className="flex items-center justify-between pt-2 border-t border-border-subtle/60">
            <button
              onClick={handlePrev}
              disabled={activeStepIdx === 0}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeStepIdx === 0
                  ? 'opacity-40 cursor-not-allowed bg-surface-dark text-text-muted border border-border-subtle'
                  : 'bg-surface-dark hover:bg-surface-card text-text-primary border border-border-subtle hover:border-blue-400'
              }`}
            >
              <ChevronLeft size={15} />
              <span>Previous</span>
            </button>

            <button
              onClick={handleNext}
              disabled={activeStepIdx === YOLO_PIPELINE_STEPS.length - 1}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeStepIdx === YOLO_PIPELINE_STEPS.length - 1
                  ? 'opacity-40 cursor-not-allowed bg-surface-dark text-text-muted border border-border-subtle'
                  : 'bg-blue-500 text-white hover:bg-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.3)]'
              }`}
            >
              <span>Next</span>
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        {/* Right: YOLO Family & Engineering Insights (5 cols) */}
        <div className="lg:col-span-5 bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-text-muted uppercase tracking-wider">
              <Info size={14} className="text-blue-400" />
              <span>YOLO Detector Principles</span>
            </div>

            {/* Single-Stage vs Two-Stage Explanation */}
            <div className="bg-surface-dark rounded-xl p-3.5 border border-border-subtle space-y-2">
              <div className="text-xs font-bold text-text-primary">
                Single-Stage vs. Two-Stage (R-CNN)
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                Traditional two-stage detectors (Faster R-CNN) first generate Region Proposals before classifying crops in a second pass (slower, ~10 FPS). YOLO reframes detection as a <strong>single regression task</strong> directly from full-image pixels to bounding boxes and class logits (60–120 FPS).
              </p>
            </div>

            {/* Architectural Evolution Note */}
            <div className="bg-surface-dark rounded-xl p-3.5 border border-border-subtle space-y-2">
              <div className="text-xs font-bold text-text-primary">
                YOLO Evolution (v5 / v8 / v11)
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                Modern versions transition from manually tuned anchor boxes to <strong>Anchor-Free</strong> decoupled heads, reducing hyperparameter sensitivity and delivering superior detection of pedestrians, auto-rickshaws, and motorcycles.
              </p>
            </div>

            {/* End-to-End Latency Budget */}
            <div className="bg-surface-dark rounded-xl p-3.5 border border-blue-500/20 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-text-primary">Automotive Latency Budget</span>
                <span className="font-mono text-blue-400 font-bold">&lt; 30 ms</span>
              </div>
              <div className="w-full bg-surface-card h-2 rounded-full overflow-hidden">
                <div className="bg-blue-400 h-full w-[45%]" />
              </div>
              <div className="flex items-center justify-between text-[10px] text-text-muted">
                <span>Inference: ~12 ms</span>
                <span>Post-NMS: ~4 ms</span>
                <span>Margin: ~14 ms</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-border-subtle/50 text-[11px] text-text-muted italic flex items-center gap-1.5">
            <Sparkles size={12} className="text-blue-400 flex-shrink-0" />
            <span>Demonstration pipeline for university computer vision curriculum.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
