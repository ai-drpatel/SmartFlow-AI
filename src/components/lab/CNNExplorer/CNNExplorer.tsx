import React, { useState } from 'react';
import {
  Layers,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sparkles,
  Info,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CNN_PIPELINE_STAGES } from '@/data/lab/cnnStages';
import { CNNPipelineStage } from '@/types/lab';

export const CNNExplorer: React.FC = () => {
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [reluInputVal, setReluInputVal] = useState<number>(-1.5);
  const [activeKernelPreset, setActiveKernelPreset] = useState<'edge' | 'blur' | 'sharpen'>('edge');

  const currentStage: CNNPipelineStage = CNN_PIPELINE_STAGES[activeStageIdx];

  const handlePrev = () => {
    if (activeStageIdx > 0) setActiveStageIdx(activeStageIdx - 1);
  };

  const handleNext = () => {
    if (activeStageIdx < CNN_PIPELINE_STAGES.length - 1) setActiveStageIdx(activeStageIdx + 1);
  };

  const handleReset = () => {
    setActiveStageIdx(0);
    setReluInputVal(-1.5);
    setActiveKernelPreset('edge');
  };

  return (
    <div className="space-y-6">
      {/* Module Title Card */}
      <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan animate-pulse shadow-[0_0_8px_#00D9FF]" />
              <span className="text-xs font-semibold text-cyan uppercase tracking-wider">
                Module 01 — Computer Vision Backbone
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-text-primary mt-1">
              CNN Architecture & Layer Explorer
            </h3>
            <p className="text-sm text-text-secondary mt-1">
              Follow how Convolutional Neural Networks transform unstructured camera pixels into high-level spatial perception.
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
              to="/detection"
              className="px-3.5 py-1.5 rounded-xl bg-cyan/10 hover:bg-cyan/20 border border-cyan/30 text-cyan text-xs font-medium flex items-center gap-1.5 transition-all"
            >
              <span>Inspect Live YOLO Stream</span>
              <ExternalLink size={13} />
            </Link>
          </div>
        </div>

        {/* 8-Stage Interactive Stepper Bar */}
        <div className="mt-6 pt-5 border-t border-border-subtle/70">
          <div className="flex items-center justify-between mb-3 text-xs text-text-muted">
            <span>Pipeline Progression</span>
            <span>
              Stage {activeStageIdx + 1} of {CNN_PIPELINE_STAGES.length} (
              {Math.round(((activeStageIdx + 1) / CNN_PIPELINE_STAGES.length) * 100)}%)
            </span>
          </div>

          {/* Progress Bar Line */}
          <div className="w-full bg-surface-dark h-1.5 rounded-full overflow-hidden mb-4 border border-border-subtle/40">
            <div
              className="h-full bg-gradient-to-r from-cyan via-blue-500 to-purple-500 transition-all duration-300"
              style={{
                width: `${((activeStageIdx + 1) / CNN_PIPELINE_STAGES.length) * 100}%`,
              }}
            />
          </div>

          {/* Clickable Stage Blocks */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {CNN_PIPELINE_STAGES.map((stage, idx) => {
              const isActive = idx === activeStageIdx;
              const isPast = idx < activeStageIdx;
              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStageIdx(idx)}
                  className={`p-2 rounded-xl text-left border transition-all duration-200 flex flex-col justify-between h-20 ${
                    isActive
                      ? 'bg-cyan/15 border-cyan text-text-primary shadow-[0_0_12px_rgba(0,217,255,0.2)] ring-1 ring-cyan/50'
                      : isPast
                      ? 'bg-surface-dark/90 border-emerald-500/30 text-text-secondary hover:border-border-subtle'
                      : 'bg-surface-dark/40 border-border-subtle/50 text-text-muted hover:border-border-subtle hover:text-text-secondary'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`text-[10px] font-bold px-1 rounded ${
                        isActive
                          ? 'bg-cyan text-surface-dark'
                          : isPast
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-surface-dark text-text-muted'
                      }`}
                    >
                      {stage.stepNumber}
                    </span>
                    {isPast && <CheckCircle2 size={12} className="text-emerald-400" />}
                  </div>

                  <div className="text-[11px] font-semibold leading-tight line-clamp-2">
                    {stage.shortName}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Stage Interactive Viewport & Explanatory Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Stage Visualizer (7 cols) */}
        <div className="lg:col-span-7 bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-cyan/10 flex items-center justify-center text-cyan">
                <Layers size={18} />
              </div>
              <div>
                <h4 className="text-base font-bold text-text-primary">
                  {currentStage.name}
                </h4>
                <div className="text-xs text-text-muted">{currentStage.operation}</div>
              </div>
            </div>

            {/* Stage Tensor Dimensions Badge */}
            <div className="text-right">
              <span className="text-[10px] uppercase text-text-muted font-semibold block">
                Tensor Dimensions
              </span>
              <span className="text-xs font-mono font-bold text-cyan bg-cyan/10 px-2 py-0.5 rounded border border-cyan/20">
                {currentStage.outputDim}
              </span>
            </div>
          </div>

          {/* Interactive Canvas / Visual Representation */}
          <div className="bg-surface-dark rounded-xl p-4 border border-border-subtle min-h-[300px] flex flex-col justify-center items-center">
            {/* Visualizer Renderer Switch based on demoType */}
            {currentStage.demoType === 'input' && (
              <div className="w-full max-w-md space-y-3 text-center">
                <div className="relative mx-auto w-56 h-40 rounded-xl overflow-hidden border border-cyan/30 shadow-lg bg-slate-900 flex flex-col justify-between p-3">
                  <div className="flex items-center justify-between text-[11px] text-cyan font-mono">
                    <span>CAM_FRONT_01</span>
                    <span>640×640×3</span>
                  </div>
                  {/* Stylized camera intersection scene */}
                  <div className="space-y-1">
                    <div className="h-6 w-16 mx-auto bg-cyan/20 border border-cyan/50 rounded flex items-center justify-center text-[9px] text-cyan font-bold">
                      CAR
                    </div>
                    <div className="w-full h-1 bg-yellow-400/40 rounded" />
                    <div className="w-full h-1 bg-white/20 rounded" />
                  </div>
                  <div className="text-[10px] text-text-muted font-mono">RGB uint8 [0..255]</div>
                </div>
                <div className="text-xs text-text-secondary leading-relaxed">
                  Raw camera RGB frame normalized into float32 values: $X \in [0.0, 1.0]$.
                </div>
              </div>
            )}

            {currentStage.demoType === 'conv' && (
              <div className="w-full space-y-4">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-xs text-text-secondary">Kernel Preset:</span>
                  {(['edge', 'blur', 'sharpen'] as const).map((preset) => (
                    <button
                      key={preset}
                      onClick={() => setActiveKernelPreset(preset)}
                      className={`px-2.5 py-1 rounded text-xs capitalize font-medium border transition-all ${
                        activeKernelPreset === preset
                          ? 'bg-cyan text-surface-dark border-cyan font-bold'
                          : 'bg-surface-card border-border-subtle text-text-muted hover:text-text-primary'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4 items-center max-w-md mx-auto">
                  {/* 3x3 Kernel Matrix */}
                  <div className="bg-surface-card p-3 rounded-xl border border-cyan/30 text-center space-y-1">
                    <div className="text-[10px] uppercase font-bold text-cyan tracking-wider">
                      3×3 Conv Kernel ($K$)
                    </div>
                    <div className="grid grid-cols-3 gap-1 font-mono text-xs text-text-primary bg-surface-dark p-2 rounded">
                      {activeKernelPreset === 'edge' && (
                        <>
                          <div className="text-red-400">-1</div><div>0</div><div className="text-emerald-400">+1</div>
                          <div className="text-red-400">-2</div><div>0</div><div className="text-emerald-400">+2</div>
                          <div className="text-red-400">-1</div><div>0</div><div className="text-emerald-400">+1</div>
                        </>
                      )}
                      {activeKernelPreset === 'blur' && (
                        <>
                          <div>1/9</div><div>1/9</div><div>1/9</div>
                          <div>1/9</div><div>1/9</div><div>1/9</div>
                          <div>1/9</div><div>1/9</div><div>1/9</div>
                        </>
                      )}
                      {activeKernelPreset === 'sharpen' && (
                        <>
                          <div>0</div><div className="text-red-400">-1</div><div>0</div>
                          <div className="text-red-400">-1</div><div className="text-emerald-400">+5</div><div className="text-red-400">-1</div>
                          <div>0</div><div className="text-red-400">-1</div><div>0</div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Operation Output */}
                  <div className="bg-surface-card p-3 rounded-xl border border-border-subtle text-center space-y-1">
                    <div className="text-[10px] uppercase font-bold text-text-muted tracking-wider">
                      Dot Product Feature
                    </div>
                    <div className="font-mono text-sm font-bold text-cyan bg-surface-dark py-4 rounded border border-border-subtle/50">
                      $(I * K) = \sum I \cdot K$
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentStage.demoType === 'feature_maps' && (
              <div className="w-full space-y-3">
                <div className="text-center text-xs text-text-secondary">
                  32 Parallel Channels Dissecting Spatial Cues
                </div>
                <div className="grid grid-cols-4 gap-2.5 max-w-lg mx-auto">
                  {[
                    { label: 'Ch 01: Horizontal Edges', color: 'border-cyan text-cyan' },
                    { label: 'Ch 02: Vertical Gradients', color: 'border-blue-400 text-blue-400' },
                    { label: 'Ch 03: Zebra Crosswalks', color: 'border-emerald-400 text-emerald-400' },
                    { label: 'Ch 04: Tire Circular Arches', color: 'border-purple-400 text-purple-400' },
                  ].map((ch, idx) => (
                    <div
                      key={idx}
                      className={`bg-surface-card p-2.5 rounded-lg border ${ch.color} text-center space-y-1.5`}
                    >
                      <div className="h-10 rounded bg-surface-dark border border-white/5 flex items-center justify-center">
                        <div className="w-6 h-6 border-t-2 border-r-2 border-current rounded-sm opacity-80" />
                      </div>
                      <div className="text-[10px] font-semibold leading-tight">{ch.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentStage.demoType === 'relu' && (
              <div className="w-full max-w-md space-y-4">
                <div className="text-center">
                  <span className="text-xs font-semibold text-text-secondary">
                    Interactive Activation: $f(x) = \max(0, x)$
                  </span>
                </div>

                <div className="bg-surface-card p-4 rounded-xl border border-border-subtle space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-text-muted">Input Activation ($x$):</span>
                    <span className={reluInputVal >= 0 ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
                      {reluInputVal.toFixed(2)}
                    </span>
                  </div>

                  <input
                    type="range"
                    min="-4.0"
                    max="4.0"
                    step="0.1"
                    value={reluInputVal}
                    onChange={(e) => setReluInputVal(parseFloat(e.target.value))}
                    className="w-full accent-cyan"
                  />

                  <div className="flex items-center justify-between text-xs font-mono pt-2 border-t border-border-subtle/70">
                    <span className="text-text-muted">ReLU Output $f(x)$:</span>
                    <span className="text-cyan font-bold text-sm">
                      {Math.max(0, reluInputVal).toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="text-[11px] text-text-muted text-center leading-relaxed">
                  Negative values (inhibited features) are zeroed out, preventing linear degeneration and allowing the network to isolate complex automotive silhouettes.
                </div>
              </div>
            )}

            {currentStage.demoType === 'pooling' && (
              <div className="w-full max-w-md space-y-3">
                <div className="text-center text-xs text-text-secondary">
                  2×2 Max Pooling Window Downsampling
                </div>
                <div className="grid grid-cols-2 gap-4 items-center">
                  {/* Input 4x4 sample matrix */}
                  <div className="bg-surface-card p-3 rounded-xl border border-border-subtle text-center">
                    <div className="text-[10px] text-text-muted uppercase mb-1">
                      Input Window (2×2)
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 font-mono text-xs">
                      <div className="bg-surface-dark p-2 rounded text-text-secondary">1.2</div>
                      <div className="bg-cyan/20 border border-cyan/40 p-2 rounded text-cyan font-bold">
                        4.8
                      </div>
                      <div className="bg-surface-dark p-2 rounded text-text-secondary">0.4</div>
                      <div className="bg-surface-dark p-2 rounded text-text-secondary">2.1</div>
                    </div>
                  </div>

                  {/* Output single max scalar */}
                  <div className="bg-surface-card p-3 rounded-xl border border-cyan/40 text-center">
                    <div className="text-[10px] text-cyan font-bold uppercase mb-1">
                      MaxPool Output
                    </div>
                    <div className="bg-cyan/15 text-cyan font-mono font-bold text-lg py-3 rounded-lg border border-cyan/30">
                      4.8
                    </div>
                  </div>
                </div>
                <div className="text-[11px] text-text-muted text-center">
                  Reduces spatial width & height by 50% ($640 \to 320$) while maintaining maximum feature response.
                </div>
              </div>
            )}

            {currentStage.demoType === 'deep_features' && (
              <div className="w-full max-w-md space-y-3 text-center">
                <div className="relative w-48 h-32 mx-auto rounded-xl bg-gradient-to-tr from-purple-900/40 via-cyan-900/20 to-blue-900/40 border border-purple-500/30 flex items-center justify-center p-3">
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-purple-300">
                      Semantic Heatmap (P5 Scale)
                    </div>
                    <div className="text-[10px] text-cyan font-mono">
                      Receptive Field: ~128×128 px
                    </div>
                    <div className="w-20 h-2 bg-gradient-to-r from-cyan to-purple-500 rounded-full mx-auto mt-2" />
                  </div>
                </div>
                <div className="text-xs text-text-secondary">
                  Hierarchical feature combination constructs whole vehicle semantics from earlier edge primitives.
                </div>
              </div>
            )}

            {currentStage.demoType === 'head' && (
              <div className="w-full max-w-md space-y-3">
                <div className="text-center text-xs text-text-secondary">
                  Decoupled Detection Heads
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-surface-card p-3 rounded-xl border border-blue-500/30 text-center space-y-1">
                    <div className="text-[10px] font-bold text-blue-400 uppercase">
                      Box Regression Branch
                    </div>
                    <div className="text-xs font-mono text-text-primary bg-surface-dark py-2 rounded">
                      [x_c, y_c, w, h]
                    </div>
                  </div>
                  <div className="bg-surface-card p-3 rounded-xl border border-emerald-500/30 text-center space-y-1">
                    <div className="text-[10px] font-bold text-emerald-400 uppercase">
                      Class Probability Branch
                    </div>
                    <div className="text-xs font-mono text-text-primary bg-surface-dark py-2 rounded">
                      P(car, bus, ped...)
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentStage.demoType === 'output' && (
              <div className="w-full max-w-md space-y-3 text-center">
                <div className="bg-surface-card p-4 rounded-xl border border-emerald-500/40 space-y-2">
                  <div className="text-xs font-bold text-emerald-400 uppercase tracking-wide">
                    Final Filtered Bounding Box Tensor
                  </div>
                  <div className="text-xs font-mono text-cyan bg-surface-dark p-2.5 rounded border border-border-subtle text-left space-y-1">
                    <div>Box #1: [x:120, y:240, w:180, h:90] Class: car (0.94)</div>
                    <div>Box #2: [x:380, y:190, w:60, h:110] Class: ped (0.89)</div>
                  </div>
                </div>
                <div className="text-xs text-text-secondary">
                  Output predictions streamed directly to vehicle trajectory planning & intersection signal controllers.
                </div>
              </div>
            )}
          </div>

          {/* Stepper Navigation Buttons */}
          <div className="flex items-center justify-between pt-2 border-t border-border-subtle/60">
            <button
              onClick={handlePrev}
              disabled={activeStageIdx === 0}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeStageIdx === 0
                  ? 'opacity-40 cursor-not-allowed bg-surface-dark text-text-muted border border-border-subtle'
                  : 'bg-surface-dark hover:bg-surface-card text-text-primary border border-border-subtle hover:border-cyan/40'
              }`}
            >
              <ChevronLeft size={15} />
              <span>Previous Stage</span>
            </button>

            <button
              onClick={handleNext}
              disabled={activeStageIdx === CNN_PIPELINE_STAGES.length - 1}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeStageIdx === CNN_PIPELINE_STAGES.length - 1
                  ? 'opacity-40 cursor-not-allowed bg-surface-dark text-text-muted border border-border-subtle'
                  : 'bg-cyan text-surface-dark hover:bg-cyan-300 shadow-[0_0_12px_rgba(0,217,255,0.3)]'
              }`}
            >
              <span>Next Stage</span>
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        {/* Right: Technical Explanation & Educational Concepts (5 cols) */}
        <div className="lg:col-span-5 bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-text-muted uppercase tracking-wider">
              <Info size={14} className="text-cyan" />
              <span>Architectural Explanation</span>
            </div>

            <p className="text-sm text-text-secondary leading-relaxed">
              {currentStage.description}
            </p>

            {/* Kernel & Hyperparameter Specs */}
            <div className="bg-surface-dark rounded-xl p-3.5 border border-border-subtle space-y-2">
              <div className="text-[11px] font-bold text-text-muted uppercase tracking-wide">
                Kernel & Layer Specification
              </div>
              <div className="text-xs text-text-primary font-mono bg-surface-card p-2 rounded border border-border-subtle/50">
                {currentStage.kernelDetails}
              </div>
            </div>

            {/* Mathematical Formula Callout */}
            {currentStage.mathematicalFormula && (
              <div className="bg-surface-dark rounded-xl p-3.5 border border-cyan/20 space-y-1.5">
                <div className="text-[11px] font-bold text-cyan uppercase tracking-wide">
                  Mathematical Formulation
                </div>
                <div className="text-xs text-cyan font-mono bg-cyan/5 p-2 rounded border border-cyan/15 overflow-x-auto">
                  {currentStage.mathematicalFormula}
                </div>
              </div>
            )}

            {/* Key Takeaway */}
            <div className="bg-emerald-500/5 rounded-xl p-3.5 border border-emerald-500/20">
              <div className="text-[11px] font-bold text-emerald-400 uppercase tracking-wide">
                Key Educational Takeaway
              </div>
              <p className="text-xs text-emerald-200 mt-1 leading-relaxed">
                {currentStage.keyTakeaway}
              </p>
            </div>
          </div>

          {/* Academic Disclaimer */}
          <div className="pt-3 border-t border-border-subtle/50 text-[11px] text-text-muted italic flex items-center gap-1.5">
            <Sparkles size={12} className="text-cyan flex-shrink-0" />
            <span>Conceptual visual demonstration for university deep learning instruction.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
