import React, { useState } from 'react';
import {
  ExternalLink,
  Info,
  Cpu,
} from 'lucide-react';
import { CASE_STUDIES_DATA } from '@/data/caseStudiesData';

const NVIDIA_WORKFLOW_STAGES = [
  {
    step: 1,
    title: 'Data Collection & Ingestion',
    tech: 'NVIDIA DRIVE Hyperion',
    description: 'Vehicle fleet sensor suites log petabytes of raw synchronized GMSL camera, LiDAR, and radar logs onto high-speed NVMe storage arrays.',
    output: 'Raw uncompressed sensor traces & synchronized calibration files',
  },
  {
    step: 2,
    title: 'Model Development & World Models',
    tech: 'NVIDIA Cosmos & PyTorch',
    description: 'Engineers build generative physical AI foundation models (Cosmos) that synthesize realistic driving video physics and multimodal representations.',
    output: 'PyTorch deep model graphs & cross-attention transformers',
  },
  {
    step: 3,
    title: 'GPU Supercluster Training',
    tech: 'DGX Cloud & Tensor Core GPUs',
    description: 'Distributed training across thousands of NVIDIA H100/Blackwell GPUs optimizing loss functions over hundreds of dataset epochs.',
    output: 'Trained FP32 model checkpoint weights (.pt / .onnx)',
  },
  {
    step: 4,
    title: 'Digital Twin Simulation',
    tech: 'NVIDIA Omniverse & DRIVE Sim',
    description: 'Photorealistic, physics-accurate simulation validates software over billions of virtual miles with real-time RTX ray-tracing for sensor reflections.',
    output: 'Virtual sensor streams testing rare hazardous edge cases',
  },
  {
    step: 5,
    title: 'Hardware-in-the-Loop (HIL) Testing',
    tech: 'HIL Server Validation Racks',
    description: 'Synthetic sensor feeds are injected directly into physical automotive DRIVE Thor ECU chips to guarantee deterministic latency and ASIL-D safety.',
    output: 'Automotive functional safety benchmark certificate',
  },
  {
    step: 6,
    title: 'Edge Vehicle Deployment',
    tech: 'NVIDIA DRIVE Thor & TensorRT',
    description: 'Models are quantized into INT8/FP16 TensorRT engines and executed in real-time inside production autonomous vehicles at <15ms latency.',
    output: 'Live in-vehicle perception and motion planner execution',
  },
];

export const NvidiaCaseStudy: React.FC = () => {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'pipeline' | 'silicon' | 'omniverse'>('pipeline');

  const data = CASE_STUDIES_DATA.nvidia;
  const currentStep = NVIDIA_WORKFLOW_STAGES[activeStepIdx];

  return (
    <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-6">
      {/* Header & Brand Treatment */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border-subtle/70 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black text-xl border border-emerald-500/30">
            NV
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-xl font-bold text-text-primary">NVIDIA Case Study</h3>
              <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                AI Computing & Simulation Platform
              </span>
            </div>
            <p className="text-xs text-text-secondary mt-0.5">{data.tagline}</p>
          </div>
        </div>

        <a
          href={data.officialSourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-dark hover:bg-surface-card border border-border-subtle text-xs text-text-secondary hover:text-text-primary transition-colors self-start md:self-auto"
        >
          <span>{data.officialSourceLabel}</span>
          <ExternalLink size={12} />
        </a>
      </div>

      {/* Role Distinction Banner */}
      <div className="bg-emerald-500/10 rounded-xl p-4 border border-emerald-500/30 flex items-start gap-3">
        <Cpu size={20} className="text-emerald-400 flex-shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs">
          <span className="font-bold text-emerald-300 uppercase tracking-wider block">
            Automotive AI Platform Provider (Not a Fleet Operator)
          </span>
          <p className="text-text-secondary leading-relaxed">
            NVIDIA does not operate commercial consumer taxi services or consumer vehicle brands. Instead, NVIDIA powers the global transportation ecosystem by providing centralized AI computing silicon (DRIVE Thor / Orin), simulation platforms (Omniverse / DRIVE Sim), and developer SDKs.
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-border-subtle pb-2">
        <button
          onClick={() => setActiveTab('pipeline')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'pipeline'
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
              : 'text-text-muted hover:text-text-secondary'
          }`}
        >
          AV Development Workflow (6 Stages)
        </button>
        <button
          onClick={() => setActiveTab('silicon')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'silicon'
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
              : 'text-text-muted hover:text-text-secondary'
          }`}
        >
          DRIVE Thor Central Compute
        </button>
        <button
          onClick={() => setActiveTab('omniverse')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'omniverse'
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
              : 'text-text-muted hover:text-text-secondary'
          }`}
        >
          Omniverse Digital Twins & Cosmos
        </button>
      </div>

      {/* TAB 1: INTERACTIVE WORKFLOW PIPELINE */}
      {activeTab === 'pipeline' && (
        <div className="space-y-4">
          <div className="text-xs text-text-muted">
            Click each stage to inspect NVIDIA’s end-to-end autonomous vehicle toolchain:
          </div>

          {/* Interactive Stepper Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {NVIDIA_WORKFLOW_STAGES.map((st, idx) => {
              const isActive = idx === activeStepIdx;
              return (
                <button
                  key={st.step}
                  onClick={() => setActiveStepIdx(idx)}
                  className={`p-3 rounded-xl border text-left flex flex-col justify-between h-24 transition-all ${
                    isActive
                      ? 'bg-emerald-500/20 border-emerald-500 text-text-primary shadow-[0_0_12px_rgba(34,197,94,0.25)] ring-1 ring-emerald-500/50'
                      : 'bg-surface-dark border-border-subtle text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-surface-card text-emerald-400 font-mono">
                      0{st.step}
                    </span>
                    <span className="text-[8px] uppercase tracking-wider text-text-muted truncate">
                      {st.tech.split(' ')[1] || 'DRIVE'}
                    </span>
                  </div>
                  <div className="text-xs font-bold leading-tight line-clamp-2 mt-1">
                    {st.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Inspection Card */}
          <div className="bg-surface-dark rounded-xl p-4 border border-border-subtle space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-border-subtle/60 pb-2">
              <div className="flex items-center gap-2">
                <span className="font-bold text-text-primary text-sm">{currentStep.title}</span>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  {currentStep.tech}
                </span>
              </div>
              <span className="text-text-muted font-mono text-[11px]">
                Stage 0{currentStep.step} of 06
              </span>
            </div>

            <p className="text-text-secondary leading-relaxed">
              {currentStep.description}
            </p>

            <div className="bg-surface-card p-2.5 rounded-lg border border-border-subtle/50 flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-text-muted">Primary Stage Deliverable:</span>
              <span className="text-emerald-400 font-mono text-[11px] font-semibold">{currentStep.output}</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DRIVE THOR HARDWARE SILICON */}
      {activeTab === 'silicon' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-1">
            <span className="text-[10px] text-text-muted uppercase font-bold block">Inference Compute Silicon</span>
            <div className="text-xs font-mono font-bold text-emerald-400 mt-1">
              NVIDIA DRIVE Thor (2,000 TFLOPS FP4)
            </div>
            <p className="text-[11px] text-text-secondary leading-snug mt-1">
              Centralized automotive architecture merging autonomous driving, digital cluster, and in-cabin generative AI on a single chip.
            </p>
          </div>

          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-1">
            <span className="text-[10px] text-text-muted uppercase font-bold block">Deep Learning Compiler</span>
            <div className="text-xs font-mono font-bold text-text-primary mt-1">
              NVIDIA TensorRT
            </div>
            <p className="text-[11px] text-text-secondary leading-snug mt-1">
              Quantizes neural network models from FP32 to INT8/FP16, fusing layers to achieve 4× higher throughput at sub-15ms latencies.
            </p>
          </div>

          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-1">
            <span className="text-[10px] text-text-muted uppercase font-bold block">Safety Integrity Standard</span>
            <div className="text-xs font-mono font-bold text-cyan mt-1">
              ISO 26262 ASIL-D Certified
            </div>
            <p className="text-[11px] text-text-secondary leading-snug mt-1">
              Hardware lockstep processors and functional safety monitors built into the silicon silicon fabric.
            </p>
          </div>
        </div>
      )}

      {/* TAB 3: OMNIVERSE DIGITAL TWINS & COSMOS */}
      {activeTab === 'omniverse' && (
        <div className="bg-surface-dark rounded-xl p-4 border border-border-subtle space-y-3 text-xs">
          <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
            NVIDIA Omniverse Digital Twin Simulation & Cosmos World Models
          </div>
          <p className="text-text-secondary leading-relaxed">
            Physical road testing alone is statistically insufficient to validate safety-critical Level 4 systems. NVIDIA DRIVE Sim on Omniverse uses physically based ray tracing to generate photorealistic synthetic sensor data for cameras, LiDAR, and radars.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="bg-surface-card p-3 rounded-lg border border-border-subtle/50 space-y-1">
              <span className="font-bold text-text-primary block">NVIDIA Omniverse DRIVE Sim</span>
              <p className="text-[11px] text-text-secondary leading-snug">
                Simulates real-world physics, lighting transitions, weather, and traffic agents with deterministic software-in-the-loop repeatability.
              </p>
            </div>
            <div className="bg-surface-card p-3 rounded-lg border border-border-subtle/50 space-y-1">
              <span className="font-bold text-cyan block">NVIDIA Cosmos World Foundation Models</span>
              <p className="text-[11px] text-text-secondary leading-snug">
                Generative AI models trained on massive multimodal video datasets that generate novel edge-case scenarios for autonomous policy training.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Educational Learning Takeaway */}
      <div className="bg-surface-dark rounded-xl p-4 border border-border-subtle space-y-1.5">
        <div className="text-xs font-bold text-cyan uppercase tracking-wider flex items-center gap-1.5">
          <Info size={14} />
          <span>Core Educational Takeaway</span>
        </div>
        <p className="text-xs text-text-secondary leading-relaxed">
          {data.educationalTakeaway}
        </p>
      </div>
    </div>
  );
};
