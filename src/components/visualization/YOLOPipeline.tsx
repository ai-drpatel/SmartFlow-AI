import React, { useState } from 'react';
import {
  Zap,
  Info,
  CheckCircle,
} from 'lucide-react';
import { YOLOStageInfo } from '@/types/detection';

const YOLO_STAGES: YOLOStageInfo[] = [
  {
    id: 'stage-input',
    title: '1. Input Image',
    subtitle: 'High-Resolution Camera Feed',
    tensorShape: '[1, 3, 640, 640]',
    description:
      'Raw RGB image captured from autonomous vehicle camera or traffic management infrastructure, standardized to a uniform square resolution.',
    technicalDetails: [
      'Letterbox padding preserves native aspect ratio without distortion.',
      'Dimensions normalized to multiples of 32 (stride constraint of deep downsampling backbones).',
      'Pixel values scaled from [0, 255] uint8 to [0.0, 1.0] float32 tensor.',
    ],
    keyConcept: 'Resolution standardization enables high-throughput batch tensor processing on AI accelerators.',
  },
  {
    id: 'stage-backbone',
    title: '2. CNN Backbone',
    subtitle: 'CSPDarknet Feature Extractor',
    tensorShape: 'Multi-scale: P3(80×80), P4(40×40), P5(20×20)',
    description:
      'Deep convolutional neural network composed of Cross-Stage Partial (CSP) blocks that extract hierarchical spatial representations from low-level edges to complex semantic silhouettes.',
    technicalDetails: [
      'Early layers capture high-resolution edges, textures, and lane boundaries.',
      'Intermediate layers encode vehicle contours, wheels, and pedestrian silhouettes.',
      'Deep layers output low-resolution, semantically rich feature maps with large receptive fields.',
    ],
    keyConcept: 'Cross-Stage Partial connections reduce redundant gradient computations by 20% while boosting inference FPS.',
  },
  {
    id: 'stage-neck',
    title: '3. Feature Pyramid Neck',
    subtitle: 'PANet / BiFPN Multi-Scale Fusion',
    tensorShape: '3 Unified Pyramidal Scales',
    description:
      'Combines top-down and bottom-up feature pyramids to enrich deep semantic features with fine-grained positional cues from earlier layers.',
    technicalDetails: [
      'Small objects (pedestrians, bikes) detected via high-res P3 feature map (80×80).',
      'Medium objects (cars, auto-rickshaws) detected via P4 feature map (40×40).',
      'Large objects (buses, trucks) detected via low-res P5 feature map (20×20).',
    ],
    keyConcept: 'Multi-scale fusion resolves the spatial resolution vs semantic depth trade-off for varying object distances.',
  },
  {
    id: 'stage-head',
    title: '4. Decoupled Detection Head',
    subtitle: 'Separate Box Regression & Class Heads',
    tensorShape: '[1, 84, 8400] Candidate Tensor',
    description:
      'Decoupled convolutional heads predict bounding box coordinates, distribution focal loss parameters, and class probabilities simultaneously across all grid anchors.',
    technicalDetails: [
      'Independent branches prevent conflicting gradients between classification and localization.',
      'Direct anchor-free center offset prediction eliminates manual anchor box tuning.',
      'Outputs 8,400 raw candidate bounding boxes spanning the entire input field.',
    ],
    keyConcept: 'Single-pass dense grid prediction allows YOLO to achieve 60-120 FPS on modern edge GPUs.',
  },
  {
    id: 'stage-nms',
    title: '5. Non-Maximum Suppression',
    subtitle: 'IoU Redundancy Filtering (NMS)',
    tensorShape: '[N, 6] Filtered Detections Matrix',
    description:
      'Iterative post-processing algorithm that eliminates multiple overlapping candidate bounding boxes representing the same physical vehicle or pedestrian.',
    technicalDetails: [
      'Ranks all candidates descending by confidence score.',
      'Calculates Intersection over Union: IoU(A, B) = Area(A ∩ B) / Area(A ∪ B).',
      'Discards candidate boxes having IoU ≥ threshold against the highest-scoring prediction.',
    ],
    keyConcept: 'NMS ensures that each detected vehicle receives exactly one clean bounding box.',
  },
  {
    id: 'stage-output',
    title: '6. Final Detections',
    subtitle: 'Classified Objects with BBoxes',
    tensorShape: 'Active Objects Array [x, y, w, h, class, conf]',
    description:
      'Final filtered predictions rendered on the live perception screen with category colors, persistent tracking IDs, and confidence percentages.',
    technicalDetails: [
      'Coordinates re-scaled from normalized 640×640 space back to native camera aspect ratio.',
      'Passed to downstream autonomous path planning, collision avoidance, and adaptive signal modules.',
    ],
    keyConcept: 'Perception outputs serve as the spatial inputs for intelligent transportation decision engines.',
  },
];

export const YOLOPipeline: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<string>(YOLO_STAGES[0].id);
  const activeStage =
    YOLO_STAGES.find((s) => s.id === activeStageId) || YOLO_STAGES[0];

  return (
    <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-border-subtle/70">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan/10 flex items-center justify-center text-cyan">
            <Zap size={18} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-text-primary">
              YOLO Single-Stage Detection Pipeline Architecture
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Click any stage below to inspect internal neural network operations, tensor dimensions, and mathematical concepts.
            </p>
          </div>
        </div>

        <span className="text-[11px] bg-cyan/10 text-cyan px-2.5 py-1 rounded-full border border-cyan/25 font-mono self-start sm:self-auto">
          Single-Stage Deep Learning
        </span>
      </div>

      {/* Interactive Horizontal Pipeline Steps */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {YOLO_STAGES.map((stage, idx) => {
          const isActive = stage.id === activeStageId;

          return (
            <button
              key={stage.id}
              onClick={() => setActiveStageId(stage.id)}
              className={`text-left p-3 rounded-xl border transition-all relative ${
                isActive
                  ? 'bg-cyan/15 border-cyan shadow-glow-cyan-sm text-text-primary'
                  : 'bg-surface-dark/70 hover:bg-surface-card border-border-subtle text-text-secondary hover:text-text-primary'
              }`}
            >
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider mb-1 text-cyan">
                Step 0{idx + 1}
              </div>
              <div className="text-xs font-semibold truncate">{stage.title.split('. ')[1]}</div>
              <div className="text-[10px] text-text-muted truncate mt-0.5">{stage.subtitle}</div>

              {isActive && (
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-cyan rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Stage Detailed Breakdown Panel */}
      <div className="bg-surface-dark/80 rounded-xl p-5 border border-border-subtle space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-3 border-b border-border-subtle/50">
          <div>
            <span className="text-xs font-mono font-bold text-cyan uppercase tracking-wider">
              Selected Stage
            </span>
            <h4 className="text-lg font-bold text-text-primary mt-0.5">{activeStage.title}</h4>
            <p className="text-xs text-text-secondary">{activeStage.subtitle}</p>
          </div>

          <div className="flex items-center gap-2 bg-surface-card px-3 py-1.5 rounded-lg border border-border-subtle">
            <span className="text-[11px] text-text-muted">Tensor Shape:</span>
            <span className="text-xs font-mono font-bold text-cyan">{activeStage.tensorShape}</span>
          </div>
        </div>

        <p className="text-sm text-text-secondary leading-relaxed">{activeStage.description}</p>

        {/* Technical Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
          {activeStage.technicalDetails.map((detail, idx) => (
            <div
              key={idx}
              className="bg-surface-card/60 p-3 rounded-xl border border-border-subtle/70 text-xs flex items-start gap-2.5"
            >
              <CheckCircle size={15} className="text-traffic-green flex-shrink-0 mt-0.5" />
              <span className="text-text-secondary leading-relaxed">{detail}</span>
            </div>
          ))}
        </div>

        {/* Key Architectural Concept */}
        <div className="p-3.5 rounded-xl bg-cyan/5 border border-cyan/20 flex items-start gap-2.5 text-xs">
          <Info size={16} className="text-cyan flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-cyan">Why this matters: </span>
            <span className="text-text-secondary leading-relaxed">{activeStage.keyConcept}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
