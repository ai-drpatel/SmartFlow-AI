import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Info,
  Target,
  Lightbulb,
  Code,
  AlertTriangle,
  Layers,
  Brain,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Presentation,
  Compass,
} from 'lucide-react';
import { usePageTitle } from '@/hooks/usePageTitle';
import PageHeader from '@/components/PageHeader';
import SectionCard from '@/components/SectionCard';
import { SystemArchitectureDiagram } from '@/components/architecture/SystemArchitectureDiagram';
import { useGuidedDemoStore } from '@/stores/guidedDemoStore';

const PROJECT_OBJECTIVES = [
  'Demonstrate how Deep Learning, Computer Vision, and neural networks optimize municipal traffic flow.',
  'Simulate real-time single-stage object detection (YOLO) across vehicles, pedestrians, and signals.',
  'Implement demand-responsive adaptive traffic signal control using Webster delay minimization.',
  'Visualize autonomous vehicle perception, trajectory generation, and pedestrian yielding kinematics.',
  'Provide interactive educational sandboxes for CNN feature maps, anchor boxes, and sensor fusion.',
  'Conduct rigorous comparative case studies evaluating Tesla (Vision-only), Waymo (LiDAR fusion), and NVIDIA (DRIVE Thor).',
];

const EXPECTED_OUTCOMES = [
  'Quantitative delay reduction: ~35% lower vehicle waiting times through adaptive green wave allocation.',
  'Multi-modal environmental awareness: 100% collision-free pedestrian crosswalk yielding in simulated tests.',
  'Transparent academic explainability: Clear visual separation between DL inference, heuristics, and simulations.',
  'Unified presentation suite: Defense-ready 17-slide presentation mode and 5-step guided interactive tour.',
];

const VERIFIED_TECH_STACK = [
  { category: 'Core Framework', tech: 'React 19 (Functional Components & Hooks)', note: 'Modular UI architecture' },
  { category: 'Language', tech: 'TypeScript 5.8 (Strict Mode)', note: 'Strict compile-time type verification' },
  { category: 'Build & Bundling', tech: 'Vite 6 (ESM & Fast HMR)', note: 'Sub-2s production bundle compilation' },
  { category: 'Styling & Tokens', tech: 'Tailwind CSS (Custom Dark Palette)', note: 'Hardware command centre design system' },
  { category: 'Physics & Rendering', tech: 'HTML5 Canvas 2D (60 FPS Game Loop)', note: 'Microscopic vehicle kinematics & collision buffers' },
  { category: 'Global State', tech: 'Zustand (Multi-Store Architecture)', note: 'Telemetry subscriptions across simulation & UI' },
  { category: 'Motion & Transitions', tech: 'Framer Motion', note: 'Hardware-accelerated route and card animations' },
  { category: 'Data Visualization', tech: 'Recharts & Custom SVG Canvas', note: 'Responsive time-series and distribution charts' },
  { category: 'Iconography', tech: 'Lucide React', note: 'Consistent semantic vector iconography' },
];

const TECHNICAL_CONCEPTS = [
  {
    title: 'Deep Learning (DL)',
    description: 'A subset of Machine Learning utilizing multi-layered artificial neural networks to learn representations with multiple levels of abstraction directly from raw sensory inputs.',
  },
  {
    title: 'Convolutional Neural Networks (CNN)',
    description: 'Neural network architectures leveraging 2D convolution kernels, pooling layers, and weight sharing to capture translation-invariant spatial hierarchies from image pixels.',
  },
  {
    title: 'YOLO (You Only Look Once)',
    description: 'Single-stage object detection formulation predicting bounding box coordinates and class probabilities across a uniform S×S spatial grid in a single forward pass (60+ FPS).',
  },
  {
    title: 'Computer Vision (CV)',
    description: 'Algorithmic field dedicated to acquiring, processing, and understanding digital images to extract high-dimensional semantic data from physical traffic scenes.',
  },
  {
    title: 'Sensor Fusion',
    description: 'Combining disparate multi-modal sensor streams (LiDAR point clouds, Radar Doppler vectors, optical cameras) to achieve higher accuracy and redundancy than individual sensors.',
  },
  {
    title: 'Adaptive Signal Optimization',
    description: 'Replacing rigid pre-timed clockwork signal cycles with demand-actuated split allocation dynamically calculated from real-time queue lengths and Webster delay models.',
  },
  {
    title: 'Autonomous Vehicle Architecture',
    description: 'End-to-end 6-stage autonomous driving stack: Perception → Localization → Prediction → Behavior Planning → Trajectory Generation → Actuator Control (PID/MPC).',
  },
];

const SYSTEM_MODULES_OVERVIEW = [
  { id: '1', name: 'Overview', route: '/', role: 'Executive Command Centre, live application metrics stream, workflow stepper, and module index.' },
  { id: '2', name: 'Live Simulation', route: '/simulation', role: 'Interactive 4-way intersection simulation running 60 FPS physics with vehicle/pedestrian spawning.' },
  { id: '3', name: 'Object Detection', route: '/detection', role: 'YOLO bounding box visualizer with confidence filtering, class toggling, and telemetry logging.' },
  { id: '4', name: 'Traffic Intelligence', route: '/traffic', role: 'Adaptive signal controller, queue length estimation, Webster optimization, and emergency preemption.' },
  { id: '5', name: 'Deep Learning Lab', route: '/deep-learning', role: 'Interactive visualizer for CNN layers, YOLO grid mechanisms, and multi-sensor fusion matrices.' },
  { id: '6', name: 'Autonomous Vehicles', route: '/autonomous', role: 'Ego-vehicle cockpit with driving modes, pedestrian safety envelopes, and Model Predictive Control.' },
  { id: '7', name: 'Case Studies', route: '/case-studies', role: 'Comparative industry analyses of Tesla, Waymo, NVIDIA, and municipal smart city ITS deployments.' },
  { id: '8', name: 'Academic Presentation', route: '/presentation', role: 'Full-screen 17-slide academic defense presentation with keyboard shortcuts and embedded demos.' },
];

const LIMITATIONS_AND_DISCLOSURES = [
  {
    category: 'Actual Inference vs. Simulation',
    detail: 'The primary traffic viewport runs on microscopic 2D car-following physics. Object detection overlays stream directly from the simulated ground truth and optionally demonstrate a real client-side pre-trained TensorFlow.js model on uploaded static imagery.',
  },
  {
    category: 'Rule-Based Deterministic Logic',
    detail: 'Safety-critical traffic signal transitions, yellow buffer intervals, all-red clearance, emergency preemption, and vehicle collision headway prevention use deterministic rule-based algorithms rather than unconstrained black-box models to guarantee fail-safe operation.',
  },
  {
    category: 'Conceptual Visualizations',
    detail: 'CNN activation heatmaps, feature extraction filters, and synthetic LiDAR/Radar range rings in the Deep Learning Lab and Case Studies modules are pedagogical visual models designed for conceptual clarity rather than physical hardware captures.',
  },
  {
    category: 'Academic Prototype Scope',
    detail: 'SmartFlow AI is an educational research simulation built for university capstone evaluation. It is not connected to physical municipal actuators, certified automotive ECUs, or public safety networks.',
  },
];

const ProjectInfo: React.FC = () => {
  usePageTitle('Project Information & Documentation — SmartFlow AI');
  const { openDemo } = useGuidedDemoStore();

  return (
    <div className="space-y-8 pb-10">
      <PageHeader
        title="Project Documentation & System Report"
        description="Comprehensive academic report, verified architecture, and technical audit of SmartFlow AI"
        icon={Info}
      />

      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-[#0B1528] via-[#0E1C38] to-[#0A1324] border border-cyan/25 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle/70 pb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-cyan bg-cyan/10 px-3 py-1 rounded-full border border-cyan/20 uppercase tracking-wider">
              University Capstone Project • Part B
            </span>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20">
              Verified Complete
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={openDemo}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-surface-card hover:bg-surface-card-hover border border-border-subtle text-text-secondary hover:text-text-primary transition-all flex items-center gap-1.5"
            >
              <Compass size={14} className="text-amber-400" />
              Start Guided Tour
            </button>
            <Link
              to="/presentation"
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan text-surface-dark font-black hover:bg-cyan/90 transition-all flex items-center gap-1.5 shadow-[0_0_10px_rgba(0,217,255,0.3)]"
            >
              <Presentation size={14} />
              Launch Presentation
            </Link>
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl sm:text-4xl font-black text-text-primary tracking-tight">
            Smart<span className="text-cyan">Flow</span> <span className="text-cyan">AI</span>
          </h2>
          <p className="text-base sm:text-lg text-text-secondary font-medium">
            AI-Powered Autonomous Transportation & Smart Traffic Management System
          </p>
        </div>

        <p className="text-sm text-text-secondary leading-relaxed max-w-4xl">
          SmartFlow AI is an interactive educational simulation platform developed for university-level deep learning coursework. It demonstrates how modern Artificial Intelligence, Computer Vision, and autonomous vehicle technologies converge to transform urban transportation—from edge camera perception to dynamic signal optimization and collision-free vehicle navigation.
        </p>
      </motion.div>

      {/* Problem Statement, Objectives & Outcomes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Problem & Objectives */}
        <div className="space-y-6">
          <SectionCard title="Problem Statement" icon={Target} iconColor="text-red-400">
            <div className="space-y-3 text-xs md:text-sm text-text-secondary leading-relaxed">
              <p>
                Urban traffic congestion imposes severe global economic and environmental burdens, causing billions of hours in lost productivity and contributing significantly to greenhouse gas emissions. Conventional traffic control relies primarily on static, pre-timed signal controllers or rudimentary inductive loop sensors that lack the spatial awareness required to handle dynamic, asymmetric traffic surges.
              </p>
              <p>
                Simultaneously, over 90% of global vehicle fatalities stem from human driver error, fatigue, or impairment. Bridging these crises requires an integrated approach that connects autonomous vehicular perception agents with intelligent, demand-responsive municipal infrastructure.
              </p>
            </div>
          </SectionCard>

          <SectionCard title="Core Project Objectives" icon={Lightbulb} iconColor="text-amber-400">
            <div className="space-y-2.5 text-xs text-text-secondary">
              {PROJECT_OBJECTIVES.map((obj, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-amber-500/10 text-amber-400 font-mono font-bold text-[11px] flex items-center justify-center flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{obj}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Right Column: Outcomes & Tech Stack */}
        <div className="space-y-6">
          <SectionCard title="Verified Expected Outcomes" icon={CheckCircle2} iconColor="text-emerald-400">
            <div className="space-y-2.5 text-xs text-text-secondary">
              {EXPECTED_OUTCOMES.map((out, idx) => (
                <div key={idx} className="flex items-start gap-2.5 bg-surface-dark p-3 rounded-xl border border-border-subtle/60">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 font-mono font-bold text-[11px] flex items-center justify-center flex-shrink-0 mt-0.5">
                    ✓
                  </span>
                  <span className="leading-relaxed">{out}</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Verified Technology Stack" icon={Code} iconColor="text-cyan">
            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {VERIFIED_TECH_STACK.map((item, idx) => (
                <div key={idx} className="bg-surface-dark p-2.5 rounded-lg border border-border-subtle/50 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
                  <div>
                    <span className="font-bold text-text-primary block">{item.category}</span>
                    <span className="text-cyan font-mono text-[11px]">{item.tech}</span>
                  </div>
                  <span className="text-[10px] text-text-muted italic sm:text-right">{item.note}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>

      {/* COMPLETE SYSTEM ARCHITECTURE DIAGRAM */}
      <SystemArchitectureDiagram />

      {/* CORE TECHNICAL CONCEPTS */}
      <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
          <div className="flex items-center gap-2">
            <Brain size={18} className="text-purple-400" />
            <h3 className="text-base font-bold text-text-primary">
              Core Technical Concepts Explored
            </h3>
          </div>
          <span className="text-xs font-mono text-text-muted">7 Concepts Evaluated</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {TECHNICAL_CONCEPTS.map((concept, idx) => (
            <div
              key={idx}
              className="bg-surface-dark p-4 rounded-xl border border-border-subtle space-y-2 flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-cyan uppercase tracking-wider block">
                  Concept 0{idx + 1}
                </span>
                <h4 className="text-sm font-bold text-text-primary mt-0.5">{concept.title}</h4>
                <p className="text-xs text-text-secondary mt-1.5 leading-relaxed">
                  {concept.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SYSTEM MODULES AUDIT */}
      <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
          <div className="flex items-center gap-2">
            <Layers size={18} className="text-cyan" />
            <h3 className="text-base font-bold text-text-primary">
              Integrated System Modules (8 Total)
            </h3>
          </div>
          <span className="text-xs font-mono text-emerald-400">100% Implemented</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SYSTEM_MODULES_OVERVIEW.map((mod) => (
            <Link
              key={mod.id}
              to={mod.route}
              className="p-3.5 rounded-xl bg-surface-dark border border-border-subtle hover:border-cyan/50 hover:bg-surface-card transition-all flex flex-col justify-between space-y-2 group"
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono font-bold text-cyan">Module {mod.id}</span>
                  <span className="text-[10px] text-text-muted font-mono">{mod.route}</span>
                </div>
                <h4 className="text-xs font-bold text-text-primary group-hover:text-cyan transition-colors">{mod.name}</h4>
                <p className="text-[11px] text-text-secondary mt-1 leading-snug">{mod.role}</p>
              </div>

              <div className="pt-2 border-t border-border-subtle/40 flex items-center justify-between text-[10px] text-text-muted group-hover:text-cyan">
                <span>View Page</span>
                <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ACADEMIC DISCLAIMERS, RIGOR & LIMITATIONS */}
      <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-amber-500/30 shadow-xl space-y-4 bg-amber-500/5">
        <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
          <div className="flex items-center gap-2">
            <AlertTriangle size={18} className="text-amber-400" />
            <h3 className="text-base font-bold text-text-primary">
              Academic Disclaimers & Technical Limitations
            </h3>
          </div>
          <span className="text-xs font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
            Methodological Rigor
          </span>
        </div>

        <p className="text-xs text-text-secondary leading-relaxed">
          In accordance with strict academic engineering principles, SmartFlow AI explicitly differentiates real model inference, simulated physics data, rule-based algorithms, and conceptual pedagogical visualizations:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          {LIMITATIONS_AND_DISCLOSURES.map((item, idx) => (
            <div key={idx} className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-1.5">
              <span className="text-xs font-bold text-amber-300 block">
                {idx + 1}. {item.category}
              </span>
              <p className="text-xs text-text-secondary leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FUTURE IMPROVEMENTS & ROADMAP */}
      <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-3">
        <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-cyan" />
            <h3 className="text-base font-bold text-text-primary">
              Future Improvements & Research Roadmap
            </h3>
          </div>
          <span className="text-xs font-mono text-text-muted">Post-Capstone Expansion</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-text-secondary">
          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-1">
            <span className="font-bold text-cyan block">1. 5G V2X Telemetry Integration</span>
            <p className="text-text-muted leading-relaxed">
              Connect vehicle-to-infrastructure (V2I) communication protocols to stream real-time phase change timers directly into vehicle dashboards.
            </p>
          </div>

          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-1">
            <span className="font-bold text-emerald-400 block">2. Multi-Agent Reinforcement Learning</span>
            <p className="text-text-muted leading-relaxed">
              Replace single-junction Webster optimization with cooperative multi-agent deep Q-networks (MADQN) coordinating green waves across consecutive intersections.
            </p>
          </div>

          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-1">
            <span className="font-bold text-purple-400 block">3. Edge Hardware In-The-Loop</span>
            <p className="text-text-muted leading-relaxed">
              Deploy lightweight quantized TensorRT models onto embedded NVIDIA Jetson platforms running directly within traffic signal cabinet enclosures.
            </p>
          </div>
        </div>
      </div>

      {/* University Credits & Academic Footer */}
      <div className="p-4 rounded-xl bg-surface-dark border border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-muted font-mono">
        <div>
          <span>SmartFlow AI • University Deep Learning Curriculum • Part B</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/presentation" className="text-cyan hover:underline flex items-center gap-1 font-bold">
            <Presentation size={12} />
            Academic Presentation Mode
          </Link>
          <span>•</span>
          <span>Open Source Academic Prototype</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectInfo;
