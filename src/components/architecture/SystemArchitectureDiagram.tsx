import React, { useState } from 'react';
import {
  Layers,
  Camera,
  Scan,
  Brain,
  Sliders,
  Monitor,
  CheckCircle2,
  ArrowDown,
  LucideIcon,
} from 'lucide-react';

interface LayerInfo {
  number: number;
  name: string;
  tagline: string;
  icon: LucideIcon;
  color: string;
  borderCol: string;
  bgCol: string;
  modules: {
    name: string;
    description: string;
    paradigm: 'Simulation Physics' | 'Deep Learning' | 'Rule-Based Logic' | 'Hybrid (DL + Rules)' | 'User Interface';
  }[];
  summary: string;
}

const SYSTEM_LAYERS: LayerInfo[] = [
  {
    number: 1,
    name: 'Input Layer',
    tagline: 'Physical Environment & Multi-Modal Sensor Data',
    icon: Camera,
    color: 'text-blue-400',
    borderCol: 'border-blue-500/30',
    bgCol: 'bg-blue-500/5',
    modules: [
      { name: '4-Way Intersection Environment', description: '2D urban geometry with 8 lanes, pedestrian crosswalks, and signal heads.', paradigm: 'Simulation Physics' },
      { name: 'Synthetic Traffic Generator', description: 'Vehicle spawns with varying acceleration limits, speeds, and driver headway.', paradigm: 'Simulation Physics' },
      { name: 'Pedestrian Flow Generator', description: 'Sidewalk walking agents with crosswalk push-button requests.', paradigm: 'Simulation Physics' },
      { name: 'Camera & Image Sensor Input', description: 'Simulated bird-eye view telemetry and external image file ingestion.', paradigm: 'Simulation Physics' },
    ],
    summary: 'Captures raw environmental spatial-temporal states, vehicle telemetry, and visual feeds providing ground-truth data.',
  },
  {
    number: 2,
    name: 'Perception Layer',
    tagline: 'Computer Vision & Deep Learning Object Recognition',
    icon: Scan,
    color: 'text-purple-400',
    borderCol: 'border-purple-500/30',
    bgCol: 'bg-purple-500/5',
    modules: [
      { name: 'YOLO Multi-Class Detector', description: 'Single-stage bounding box regression predicting [x, y, w, h, class, conf].', paradigm: 'Deep Learning' },
      { name: 'Non-Maximum Suppression (NMS)', description: 'Geometric IoU thresholding eliminating redundant candidate boxes.', paradigm: 'Rule-Based Logic' },
      { name: 'Lane Boundary Tracker', description: 'Polynomial curve fitting detecting lane markings and travel corridors.', paradigm: 'Hybrid (DL + Rules)' },
      { name: 'Pedestrian & VRU Recognition', description: 'Detects vulnerable road users approaching crosswalk boundaries.', paradigm: 'Deep Learning' },
      { name: 'Traffic Sign & Signal Classifier', description: 'Classifies regulatory stop, speed limit, and active signal colors.', paradigm: 'Deep Learning' },
    ],
    summary: 'Transforms raw pixels and spatial coordinates into categorized, located road agents with confidence probabilities.',
  },
  {
    number: 3,
    name: 'Intelligence Layer',
    tagline: 'State Estimation, Predictive Modeling & Optimization',
    icon: Brain,
    color: 'text-cyan',
    borderCol: 'border-cyan/30',
    bgCol: 'bg-cyan/5',
    modules: [
      { name: 'Queue Length Estimator', description: 'Counts stopped vehicles per approach direction behind stop lines.', paradigm: 'Rule-Based Logic' },
      { name: 'Dynamic Density Calculator', description: 'Computes occupancy percentage across North-South vs. East-West axes.', paradigm: 'Rule-Based Logic' },
      { name: 'Webster Delay Minimizer', description: 'Calculates optimal cycle split timings using saturation flow ratios.', paradigm: 'Rule-Based Logic' },
      { name: 'Trajectory & Intent Predictor', description: 'Forecasts 3-5 second future positions of moving vehicles and pedestrians.', paradigm: 'Hybrid (DL + Rules)' },
      { name: 'Behavior & Path Planner', description: 'Generates collision-free splines and safe speed profiles for the ego-vehicle.', paradigm: 'Hybrid (DL + Rules)' },
    ],
    summary: 'Analyzes spatial perception outputs, predicts participant movements, and calculates mathematically optimal control policies.',
  },
  {
    number: 4,
    name: 'Action Layer',
    tagline: 'Physical Actuation & System Orchestration',
    icon: Sliders,
    color: 'text-emerald-400',
    borderCol: 'border-emerald-500/30',
    bgCol: 'bg-emerald-500/5',
    modules: [
      { name: 'Adaptive Signal Phase Controller', description: 'Actuates 4-phase signal states (Green, Yellow, All-Red, Red).', paradigm: 'Rule-Based Logic' },
      { name: 'Emergency Preemption Dispatcher', description: 'Overrides active phase cycle to clear uninterrupted emergency corridor.', paradigm: 'Rule-Based Logic' },
      { name: 'Pedestrian Crossing Actuator', description: 'Allocates dedicated pedestrian walk intervals when buttons pressed.', paradigm: 'Rule-Based Logic' },
      { name: 'Autonomous Vehicle PID / MPC', description: 'Translates trajectory goals into steering angle, throttle, and brake force.', paradigm: 'Rule-Based Logic' },
    ],
    summary: 'Executes safe, verified physical decisions: switches traffic signal phases, halts conflicting flows, and controls vehicle actuators.',
  },
  {
    number: 5,
    name: 'User Interface & Presentation Layer',
    tagline: 'Visual Analytics, Simulation Sandbox & Academic Reports',
    icon: Monitor,
    color: 'text-amber-400',
    borderCol: 'border-amber-500/30',
    bgCol: 'bg-amber-500/5',
    modules: [
      { name: 'Command Centre Overview', description: 'Executive summary with live metrics streaming and scenario quick-links.', paradigm: 'User Interface' },
      { name: 'Interactive Live Simulation', description: 'Full-viewport 60 FPS Canvas 2D simulation with speed and density controls.', paradigm: 'User Interface' },
      { name: 'YOLO Detection Studio', description: 'Real-time bounding box visualizer with confidence filters and telemetry log.', paradigm: 'User Interface' },
      { name: 'Traffic Intelligence Dashboard', description: 'Adaptive signal timing charts, queue analytics, and comparison view.', paradigm: 'User Interface' },
      { name: 'Deep Learning Laboratory', description: 'Educational interactive visualizer for CNN layers and sensor fusion.', paradigm: 'User Interface' },
      { name: 'Autonomous Vehicle Cockpit', description: 'First-person ego-vehicle telemetry, trajectory paths, and driving modes.', paradigm: 'User Interface' },
      { name: 'Industry Case Studies & Quiz', description: 'Tesla, Waymo, NVIDIA analyses and 9-question knowledge check.', paradigm: 'User Interface' },
      { name: 'Academic Presentation Mode', description: 'Full-screen 17-slide defense presentation with keyboard controls.', paradigm: 'User Interface' },
    ],
    summary: 'Renders comprehensive telemetry, visualizes neural activations, and provides interactive control surfaces for academic demonstration.',
  },
];

export const SystemArchitectureDiagram: React.FC = () => {
  const [selectedLayerNum, setSelectedLayerNum] = useState<number>(3); // Default on Intelligence Layer

  const activeLayer = SYSTEM_LAYERS.find((l) => l.number === selectedLayerNum) || SYSTEM_LAYERS[2];

  return (
    <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border-subtle/70 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan/10 flex items-center justify-center text-cyan">
            <Layers size={18} />
          </div>
          <div>
            <h4 className="text-base font-bold text-text-primary">
              Complete 5-Layer End-to-End System Architecture
            </h4>
            <p className="text-xs text-text-secondary mt-0.5">
              Data flow from raw environmental sensors through Deep Learning perception to physical actuation and UI.
            </p>
          </div>
        </div>
        <span className="text-xs font-mono text-cyan bg-cyan/10 px-2.5 py-1 rounded-lg border border-cyan/20">
          Architecture Reference
        </span>
      </div>

      {/* Layer Stack Visualization */}
      <div className="space-y-2">
        {SYSTEM_LAYERS.map((layer, idx) => {
          const isSelected = layer.number === selectedLayerNum;
          const Icon = layer.icon;

          return (
            <React.Fragment key={layer.number}>
              <button
                onClick={() => setSelectedLayerNum(layer.number)}
                className={`w-full p-3.5 rounded-xl border text-left transition-all flex flex-col md:flex-row md:items-center justify-between gap-3 ${
                  isSelected
                    ? `${layer.bgCol} ${layer.borderCol} ring-1 ring-cyan/40 shadow-[0_0_15px_rgba(0,217,255,0.15)]`
                    : 'bg-surface-dark border-border-subtle hover:bg-surface-card hover:border-border-subtle/80'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${layer.bgCol} border ${layer.borderCol} ${layer.color} flex-shrink-0 font-bold font-mono text-sm`}>
                    L{layer.number}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-sm font-bold ${isSelected ? 'text-text-primary' : 'text-text-secondary'}`}>
                        {layer.name}
                      </span>
                      <span className="text-[11px] text-text-muted hidden sm:inline">•</span>
                      <span className="text-xs text-text-muted">{layer.tagline}</span>
                    </div>
                    <div className="text-[11px] text-text-muted mt-0.5 line-clamp-1">
                      {layer.summary}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0 self-end md:self-center">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-card border border-border-subtle text-text-muted">
                    {layer.modules.length} Modules
                  </span>
                  <Icon size={16} className={layer.color} />
                </div>
              </button>

              {idx < SYSTEM_LAYERS.length - 1 && (
                <div className="flex justify-center py-0.5">
                  <ArrowDown size={14} className="text-text-muted opacity-40 animate-pulse" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Layer Detail Inspector */}
      <div className={`p-4 rounded-xl border ${activeLayer.borderCol} ${activeLayer.bgCol} space-y-4`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border-subtle/60 pb-2">
          <div className="flex items-center gap-2">
            <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded bg-surface-card border ${activeLayer.borderCol} ${activeLayer.color}`}>
              Layer 0{activeLayer.number} Detailed Breakdown
            </span>
            <span className="text-sm font-bold text-text-primary">{activeLayer.name}</span>
          </div>
          <span className="text-xs text-text-muted italic">{activeLayer.tagline}</span>
        </div>

        <p className="text-xs text-text-secondary leading-relaxed">
          {activeLayer.summary}
        </p>

        {/* Submodules Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
          {activeLayer.modules.map((mod, i) => (
            <div
              key={i}
              className="bg-surface-dark p-3 rounded-xl border border-border-subtle flex flex-col justify-between space-y-2"
            >
              <div>
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-xs font-bold text-text-primary leading-tight">{mod.name}</span>
                </div>
                <p className="text-[11px] text-text-secondary leading-snug">{mod.description}</p>
              </div>

              <div className="pt-2 border-t border-border-subtle/50 flex items-center justify-between">
                <span
                  className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                    mod.paradigm === 'Deep Learning'
                      ? 'bg-purple-500/20 text-purple-300'
                      : mod.paradigm === 'Simulation Physics'
                      ? 'bg-blue-500/20 text-blue-300'
                      : mod.paradigm === 'Hybrid (DL + Rules)'
                      ? 'bg-cyan/20 text-cyan'
                      : mod.paradigm === 'User Interface'
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'bg-emerald-500/20 text-emerald-300'
                  }`}
                >
                  {mod.paradigm}
                </span>
                <CheckCircle2 size={12} className="text-text-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
