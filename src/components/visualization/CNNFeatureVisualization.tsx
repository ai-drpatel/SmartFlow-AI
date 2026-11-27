import React, { useState } from 'react';
import {
  Layers,
  Sliders,
  Grid,
} from 'lucide-react';
import { CNNFeatureStageInfo } from '@/types/detection';

const CNN_STAGES: CNNFeatureStageInfo[] = [
  {
    id: 'layer-edges',
    title: 'Stage 1: Low-Level Edge & Gradient Kernels',
    layerType: 'Conv2D (3×3) + BatchNorm + SiLU',
    description:
      'The initial convolutional layers convolve 3×3 spatial kernels across the RGB input to detect sudden luminance gradients, lane boundary lines, vehicle silhouettes, and asphalt edges.',
    kernelInfo: 'Sobel Horizontal [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]] & Vertical [[-1, -2, -1], [0, 0, 0], [1, 2, 1]]',
    purpose: 'Isolates high-frequency boundary information while discarding lighting and color noise.',
    featureMapCount: 32,
  },
  {
    id: 'layer-textures',
    title: 'Stage 2: Texture & Corner Activations',
    layerType: 'Conv2D + MaxPool2D (Stride 2)',
    description:
      'Intermediate filters capture repetitive textures and corner junctions such as crosswalk zebra stripes, asphalt tarmac grain, vehicle grilles, and windshield glass reflections.',
    kernelInfo: 'Gabor Spatial Frequency Kernels (orientations 0°, 45°, 90°, 135°)',
    purpose: 'Builds translation-invariant micro-feature detectors across downsampled grid cells.',
    featureMapCount: 64,
  },
  {
    id: 'layer-shapes',
    title: 'Stage 3: Mid-Level Part & Shape Features',
    layerType: 'Residual Blocks + Cross-Stage Partial Fusion',
    description:
      'Higher-order combinations of edges and textures synthesize identifiable automotive components: circular tires, rectangular license plates, windshield arches, and pedestrian limbs.',
    kernelInfo: 'Composite Receptive Field (~32×32 pixel effective receptive field)',
    purpose: 'Enables the network to distinguish vehicle wheelbases from rectangular road markings.',
    featureMapCount: 128,
  },
  {
    id: 'layer-semantics',
    title: 'Stage 4: High-Level Semantic Heatmaps',
    layerType: 'Spatial Pyramid Pooling + Deep Conv Bottleneck',
    description:
      'Deep feature maps with broad receptive fields represent complete object concepts and spatial attention heatmaps. The network recognizes entire cars, buses, trucks, and auto-rickshaws regardless of color or viewing angle.',
    kernelInfo: 'Global Context Pooling + Multi-Head Self-Attention Modules',
    purpose: 'Generates category-specific confidence activation centroids across the intersection scene.',
    featureMapCount: 256,
  },
];

// Interactive 3x3 kernel presets
const KERNEL_PRESETS = [
  {
    name: 'Sobel Horizontal (Vertical Edges)',
    matrix: [
      [-1, 0, 1],
      [-2, 0, 2],
      [-1, 0, 1],
    ],
  },
  {
    name: 'Sobel Vertical (Horizontal Edges)',
    matrix: [
      [-1, -2, -1],
      [0, 0, 0],
      [1, 2, 1],
    ],
  },
  {
    name: 'Laplacian (Omni-Directional Edges)',
    matrix: [
      [0, 1, 0],
      [1, -4, 1],
      [0, 1, 0],
    ],
  },
  {
    name: 'Gaussian Blur (Noise Reduction)',
    matrix: [
      [1 / 16, 2 / 16, 1 / 16],
      [2 / 16, 4 / 16, 2 / 16],
      [1 / 16, 2 / 16, 1 / 16],
    ],
  },
];

export const CNNFeatureVisualization: React.FC = () => {
  const [selectedStageIdx, setSelectedStageIdx] = useState(0);
  const [selectedKernelIdx, setSelectedKernelIdx] = useState(0);

  const stage = CNN_STAGES[selectedStageIdx];
  const kernel = KERNEL_PRESETS[selectedKernelIdx];

  return (
    <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-border-subtle/70">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
            <Layers size={18} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-text-primary">
              CNN Hierarchical Feature Map & Activation Visualizer
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Explore how convolutional filter kernels transform raw road pixels into abstract semantic vehicle activations.
            </p>
          </div>
        </div>

        <span className="text-[11px] bg-purple-500/15 text-purple-300 px-2.5 py-1 rounded-full border border-purple-500/30 font-mono self-start sm:self-auto">
          Feature Hierarchy
        </span>
      </div>

      {/* Layer Hierarchy Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {CNN_STAGES.map((s, idx) => {
          const isActive = idx === selectedStageIdx;

          return (
            <button
              key={s.id}
              onClick={() => setSelectedStageIdx(idx)}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                isActive
                  ? 'bg-purple-500/15 border-purple-500/60 shadow-sm text-text-primary'
                  : 'bg-surface-dark/70 hover:bg-surface-card border-border-subtle text-text-secondary hover:text-text-primary'
              }`}
            >
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-400 mb-1">
                Level 0{idx + 1}
              </div>
              <div className="text-xs font-semibold">{s.title.split(': ')[1]}</div>
              <div className="text-[10px] text-text-muted mt-1 font-mono">{s.layerType}</div>
            </button>
          );
        })}
      </div>

      {/* Selected Stage Explanation & Simulated Feature Maps Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Details & Conceptual Feature Map Grid */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-surface-dark/80 p-4 rounded-xl border border-border-subtle space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-text-primary">{stage.title}</h4>
              <span className="text-xs font-mono bg-surface-card px-2 py-0.5 rounded text-purple-300">
                {stage.featureMapCount} Channels
              </span>
            </div>

            <p className="text-xs text-text-secondary leading-relaxed">{stage.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs">
              <div className="p-2.5 rounded-lg bg-surface-card/60 border border-border-subtle/60">
                <span className="text-text-muted block text-[10px] uppercase font-bold">
                  Kernel Mechanism:
                </span>
                <span className="text-text-primary font-mono text-[11px] mt-0.5 block">
                  {stage.kernelInfo}
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-surface-card/60 border border-border-subtle/60">
                <span className="text-text-muted block text-[10px] uppercase font-bold">
                  Representational Purpose:
                </span>
                <span className="text-text-secondary text-[11px] mt-0.5 block leading-relaxed">
                  {stage.purpose}
                </span>
              </div>
            </div>
          </div>

          {/* Conceptual Feature Maps Mosaic */}
          <div className="bg-surface-dark/80 p-4 rounded-xl border border-border-subtle space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-text-primary flex items-center gap-1.5">
                <Grid size={13} className="text-purple-400" /> Synthetic Feature Activation Mosaic (8 of {stage.featureMapCount})
              </span>
              <span className="text-[10px] text-text-muted font-mono">ReLU Activations</span>
            </div>

            {/* Simulated 8-Tile Feature Activation Grid */}
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-lg border border-border-subtle bg-black/60 flex items-center justify-center p-1.5 relative overflow-hidden group"
                >
                  <div
                    className="w-full h-full rounded opacity-80"
                    style={{
                      background:
                        selectedStageIdx === 0
                          ? `linear-gradient(${i * 45}deg, #00D9FF 0%, transparent 60%)`
                          : selectedStageIdx === 1
                          ? `radial-gradient(circle at ${(i % 3) * 35}% 50%, #A855F7 0%, transparent 70%)`
                          : selectedStageIdx === 2
                          ? `conic-gradient(from ${i * 40}deg at 50% 50%, #22C55E 0%, transparent 80%)`
                          : `radial-gradient(ellipse at 50% 50%, #F59E0B 0%, transparent 85%)`,
                    }}
                  />
                  <span className="absolute bottom-1 right-1 text-[8px] font-mono text-white/50">
                    f_{i + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Interactive 3x3 Convolution Matrix Inspector */}
        <div className="bg-surface-dark/80 p-4 rounded-xl border border-border-subtle space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-border-subtle/60">
              <Sliders size={15} className="text-cyan" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-text-primary">
                3×3 Convolution Matrix
              </h4>
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] text-text-muted">Preset Kernel:</span>
              <div className="space-y-1">
                {KERNEL_PRESETS.map((k, idx) => (
                  <button
                    key={k.name}
                    onClick={() => setSelectedKernelIdx(idx)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                      idx === selectedKernelIdx
                        ? 'bg-cyan/15 text-cyan border border-cyan/30 font-medium'
                        : 'text-text-secondary hover:bg-surface-card'
                    }`}
                  >
                    {k.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Matrix Weight Grid */}
            <div className="pt-2">
              <span className="text-[10px] uppercase font-bold text-text-muted block mb-1.5">
                Weight Values:
              </span>
              <div className="grid grid-cols-3 gap-1.5 max-w-[190px] mx-auto bg-surface-card p-2 rounded-xl border border-border-subtle">
                {kernel.matrix.flat().map((val, idx) => (
                  <div
                    key={idx}
                    className="aspect-square rounded-lg bg-surface-dark flex items-center justify-center font-mono text-xs font-bold text-text-primary border border-border-subtle"
                  >
                    {typeof val === 'number' && val % 1 !== 0 ? val.toFixed(2) : val}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-surface-card border border-border-subtle text-[11px] text-text-muted leading-relaxed">
            <span className="font-semibold text-text-secondary">Math Formulation: </span>
            <span>y[i, j] = ∑ ∑ x[i+m, j+n] · W[m, n] + b</span>
          </div>
        </div>
      </div>
    </div>
  );
};
