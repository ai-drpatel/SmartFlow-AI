import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Radio,
  ScanSearch,
  Brain,
  FlaskConical,
  Car,
  BookOpen,
  Info,
  Presentation,
  Compass,
  ArrowRight,
  Activity,
  Layers,
  Camera,
  CheckCircle2,
  Sparkles,
  LucideIcon,
} from 'lucide-react';
import { usePageTitle } from '@/hooks/usePageTitle';
import StatusBadge from '@/components/StatusBadge';
import { getSharedSimulationEngine } from '@/engine/SimulationEngine';
import { useAutonomousStore } from '@/stores/autonomousStore';
import { useGuidedDemoStore } from '@/stores/guidedDemoStore';
import { SimStats } from '@/types/simulation';
import { ScenarioDemonstrations } from '@/components/scenarios/ScenarioDemonstrations';

interface ModuleCardInfo {
  id: string;
  name: string;
  description: string;
  capabilities: string[];
  path: string;
  status: string;
  statusVariant: 'success' | 'info' | 'warning';
  icon: LucideIcon;
  color: string;
}

const MODULE_CARDS: ModuleCardInfo[] = [
  {
    id: 'simulation',
    name: 'Live Simulation',
    description: 'Realistic 60 FPS 2D top-down simulation of a 4-way urban intersection with multi-class vehicles and pedestrian crosswalks.',
    capabilities: ['Dynamic vehicle spawning', 'Queuing physics', 'Pedestrian zebra crossing', 'Emergency preemption'],
    path: '/simulation',
    status: 'Core Engine Active',
    statusVariant: 'success',
    icon: Radio,
    color: 'text-cyan',
  },
  {
    id: 'detection',
    name: 'Object Detection',
    description: 'Interactive YOLO-style perception visualizer displaying bounding boxes, multi-class tags, and confidence scores.',
    capabilities: ['Single-stage bounding boxes', 'Confidence thresholding', 'NMS overlap suppression', 'Telemetry table'],
    path: '/detection',
    status: 'CV Pipeline Live',
    statusVariant: 'success',
    icon: ScanSearch,
    color: 'text-purple-400',
  },
  {
    id: 'traffic',
    name: 'Traffic Intelligence',
    description: 'Demand-responsive signal optimization system that dynamically adjusts green split durations based on queue lengths.',
    capabilities: ['Directional queue estimation', 'Adaptive green splits', 'Webster delay model', 'Emergency corridor clearing'],
    path: '/traffic',
    status: 'Optimization Active',
    statusVariant: 'success',
    icon: Brain,
    color: 'text-emerald-400',
  },
  {
    id: 'deep-learning',
    name: 'Deep Learning Lab',
    description: 'Interactive educational laboratory demonstrating CNN spatial feature extraction, YOLO grids, and multi-sensor fusion.',
    capabilities: ['Convolution layer visualizer', 'Anchor box regression', 'Sensor fusion matrices', 'Activation heatmaps'],
    path: '/deep-learning',
    status: 'Educational Modules',
    statusVariant: 'info',
    icon: FlaskConical,
    color: 'text-blue-400',
  },
  {
    id: 'autonomous',
    name: 'Autonomous Vehicles',
    description: 'Autonomous ego-vehicle navigation module featuring perception integration, path planning, and pedestrian yielding.',
    capabilities: ['State machine planning', 'Pedestrian safety envelope', 'Signal phase obedience', 'PID / MPC control'],
    path: '/autonomous',
    status: 'AV Agent Running',
    statusVariant: 'success',
    icon: Car,
    color: 'text-amber-400',
  },
  {
    id: 'case-studies',
    name: 'Case Studies',
    description: 'Comparative industry research on Tesla (pure vision), Waymo (sensor fusion), and NVIDIA (DRIVE Thor platform).',
    capabilities: ['8-dimension matrix', 'Multi-modal sensor studio', 'Interactive quiz', 'Peer-reviewed references'],
    path: '/case-studies',
    status: 'Research Portal',
    statusVariant: 'info',
    icon: BookOpen,
    color: 'text-red-400',
  },
  {
    id: 'project-info',
    name: 'Project Documentation',
    description: 'Complete university capstone report, verified technology stack, 5-layer system architecture, and academic limitations.',
    capabilities: ['5-layer architecture', 'Academic disclosures', 'Technology stack audit', 'Future roadmap'],
    path: '/project-info',
    status: 'Technical Report',
    statusVariant: 'info',
    icon: Info,
    color: 'text-cyan',
  },
  {
    id: 'presentation',
    name: 'Academic Presentation',
    description: 'Full-screen 17-slide defense presentation with keyboard controls, architecture diagrams, and scenario demonstrations.',
    capabilities: ['17 defense slides', 'Arrow key navigation', 'Embedded visualizations', 'University curriculum'],
    path: '/presentation',
    status: 'Defense Ready',
    statusVariant: 'success',
    icon: Presentation,
    color: 'text-purple-400',
  },
];

const WORKFLOW_STEPS = [
  {
    step: 1,
    name: 'Road Cameras & Sensors',
    description: 'Raw video stream & synthetic physical state',
    path: '/simulation',
    icon: Camera,
    color: 'text-blue-400',
  },
  {
    step: 2,
    name: 'Computer Vision',
    description: 'Multi-scale spatial feature extraction',
    path: '/deep-learning',
    icon: Layers,
    color: 'text-purple-400',
  },
  {
    step: 3,
    name: 'Object Detection',
    description: 'YOLO bounding boxes & classification',
    path: '/detection',
    icon: ScanSearch,
    color: 'text-cyan',
  },
  {
    step: 4,
    name: 'Traffic Analysis',
    description: 'Queue length & density estimation',
    path: '/traffic',
    icon: Activity,
    color: 'text-amber-400',
  },
  {
    step: 5,
    name: 'Intelligent Decisions',
    description: 'Adaptive Webster optimization & green waves',
    path: '/traffic',
    icon: Brain,
    color: 'text-emerald-400',
  },
  {
    step: 6,
    name: 'Control Actions',
    description: 'Signal actuation & AV vehicle throttle/steering',
    path: '/autonomous',
    icon: Car,
    color: 'text-red-400',
  },
];

const Overview: React.FC = () => {
  usePageTitle('Command Centre Overview — SmartFlow AI');
  const engine = getSharedSimulationEngine();
  const [stats, setStats] = useState<SimStats>(engine.getStats());
  const drivingMode = useAutonomousStore((s) => s.drivingMode);
  const selectedVehicleId = useAutonomousStore((s) => s.selectedVehicleId);
  const isDriving = Boolean(selectedVehicleId);
  const { openDemo } = useGuidedDemoStore();

  useEffect(() => {
    const unsub = engine.subscribeStats((newStats) => {
      setStats(newStats);
    });
    return () => unsub();
  }, [engine]);

  return (
    <div className="space-y-8 pb-10">
      {/* HERO SECTION */}
      <div className="relative rounded-3xl p-6 sm:p-8 md:p-10 bg-gradient-to-br from-[#0B1528] via-[#0E1C38] to-[#0A1324] border border-cyan/20 shadow-2xl overflow-hidden">
        {/* Ambient background glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-5 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-mono font-bold text-cyan bg-cyan/10 border border-cyan/25 px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_10px_rgba(0,217,255,0.2)]">
              <Sparkles size={13} className="text-cyan animate-pulse" />
              University Capstone Project • Part B
            </span>
            <StatusBadge label="All Systems Operational" variant="success" pulse size="sm" />
            <span className="text-xs font-mono text-text-muted bg-surface-card px-2.5 py-0.5 rounded-full border border-border-subtle">
              v1.0 Academic Prototype
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-text-primary tracking-tight">
              Smart<span className="text-cyan">Flow</span> <span className="text-cyan">AI</span>
            </h1>
            <h2 className="text-lg sm:text-xl font-bold text-text-secondary">
              AI-Powered Autonomous Transportation & Smart Traffic Management System
            </h2>
          </div>

          <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-3xl">
            An interactive educational platform demonstrating how Deep Learning, Computer Vision, autonomous vehicle technologies, and intelligent traffic management can contribute to smarter urban transportation.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/simulation"
              className="px-5 py-3 rounded-xl font-bold text-sm bg-cyan text-surface-dark font-black hover:bg-cyan/90 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(0,217,255,0.4)]"
            >
              <Radio size={16} />
              Launch Live Simulation
            </Link>

            <Link
              to="/presentation"
              className="px-5 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-primary to-cyan text-white hover:opacity-95 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(71,112,254,0.3)]"
            >
              <Presentation size={16} />
              Start Presentation Mode
            </Link>

            <button
              onClick={openDemo}
              className="px-4 py-3 rounded-xl font-semibold text-sm bg-surface-card hover:bg-surface-card-hover border border-border-subtle text-text-secondary hover:text-text-primary transition-all flex items-center gap-2"
            >
              <Compass size={16} className="text-amber-400" />
              Guided Tour (5 Steps)
            </button>
          </div>
        </div>
      </div>

      {/* LIVE PROJECT METRICS */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity size={18} className="text-cyan" />
            <h3 className="text-base font-bold text-text-primary">
              Live Application State Telemetry
            </h3>
          </div>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20">
            Real-Time Engine Stream
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {/* Total vehicles */}
          <div className="bg-glass-card p-4 rounded-xl border border-border-subtle flex flex-col justify-between">
            <span className="text-[10px] font-mono text-text-muted uppercase">Simulation Vehicles</span>
            <div className="my-1">
              <span className="text-2xl font-black text-text-primary">{stats.vehicles}</span>
              <span className="text-xs text-text-muted ml-1">active</span>
            </div>
            <span className="text-[10px] text-emerald-400 font-mono">Live Simulation</span>
          </div>

          {/* Active detections */}
          <div className="bg-glass-card p-4 rounded-xl border border-border-subtle flex flex-col justify-between">
            <span className="text-[10px] font-mono text-text-muted uppercase">Active Detections</span>
            <div className="my-1">
              <span className="text-2xl font-black text-cyan">{stats.vehicles + stats.peds}</span>
              <span className="text-xs text-text-muted ml-1">BBoxes</span>
            </div>
            <span className="text-[10px] text-cyan font-mono">YOLO Perception</span>
          </div>

          {/* Traffic Density */}
          <div className="bg-glass-card p-4 rounded-xl border border-border-subtle flex flex-col justify-between">
            <span className="text-[10px] font-mono text-text-muted uppercase">Traffic Load</span>
            <div className="my-1">
              <span className="text-2xl font-black text-amber-400 capitalize">{stats.level}</span>
            </div>
            <span className="text-[10px] text-amber-300 font-mono">Density Level</span>
          </div>

          {/* Average Waiting Time */}
          <div className="bg-glass-card p-4 rounded-xl border border-border-subtle flex flex-col justify-between">
            <span className="text-[10px] font-mono text-text-muted uppercase">Avg Waiting Time</span>
            <div className="my-1">
              <span className="text-2xl font-black text-purple-400">{stats.avgWait.toFixed(1)}s</span>
            </div>
            <span className="text-[10px] text-purple-300 font-mono">Queue Delay</span>
          </div>

          {/* Active Traffic Phase */}
          <div className="bg-glass-card p-4 rounded-xl border border-border-subtle flex flex-col justify-between">
            <span className="text-[10px] font-mono text-text-muted uppercase">Signal Phase</span>
            <div className="my-1 truncate">
              <span className="text-xs font-bold text-text-primary truncate block">{stats.phase}</span>
              <span className="text-[11px] text-emerald-400 font-mono">Cycle Active</span>
            </div>
            <span className="text-[10px] text-text-muted font-mono capitalize">{stats.mode} Mode</span>
          </div>

          {/* Autonomous Vehicle Status */}
          <div className="bg-glass-card p-4 rounded-xl border border-border-subtle flex flex-col justify-between">
            <span className="text-[10px] font-mono text-text-muted uppercase">Autonomous Vehicle</span>
            <div className="my-1">
              <span className={`text-sm font-bold block ${isDriving ? 'text-emerald-400' : 'text-text-secondary'}`}>
                {isDriving ? 'ACTIVE DRIVING' : 'STANDBY READY'}
              </span>
              <span className="text-[10px] text-text-muted capitalize">Mode: {drivingMode}</span>
            </div>
            <span className="text-[10px] text-primary-light font-mono">Ego-Agent Stack</span>
          </div>
        </div>
      </div>

      {/* SYSTEM OVERVIEW: VISUAL WORKFLOW PIPELINE */}
      <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border-subtle/70 pb-3">
          <div>
            <h3 className="text-base font-bold text-text-primary">
              End-to-End System Workflow
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Click any stage below to navigate directly to its dedicated system module.
            </p>
          </div>
          <span className="text-xs font-mono text-cyan bg-cyan/10 px-2.5 py-1 rounded border border-cyan/20">
            Clickable Pipeline
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {WORKFLOW_STEPS.map((wf) => {
            const Icon = wf.icon;
            return (
              <Link
                key={wf.step}
                to={wf.path}
                className="group p-3.5 rounded-xl bg-surface-dark border border-border-subtle hover:border-cyan/60 hover:bg-surface-card transition-all flex flex-col justify-between space-y-3 hover:shadow-[0_0_15px_rgba(0,217,255,0.15)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold text-cyan">
                      0{wf.step}
                    </span>
                    <Icon size={16} className={`${wf.color} group-hover:scale-110 transition-transform`} />
                  </div>
                  <h4 className="text-xs font-bold text-text-primary group-hover:text-cyan transition-colors leading-tight">
                    {wf.name}
                  </h4>
                  <p className="text-[11px] text-text-muted mt-1 leading-snug">
                    {wf.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-border-subtle/50 flex items-center justify-between text-[10px] text-text-muted group-hover:text-text-primary">
                  <span>Open Module</span>
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* END-TO-END SCENARIO DEMONSTRATIONS */}
      <ScenarioDemonstrations />

      {/* MODULE CARDS (ALL 8 APPLICATION MODULES) */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border-subtle/70 pb-3">
          <div>
            <h3 className="text-base font-bold text-text-primary">
              System Modules Directory
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Comprehensive exploration of all 8 integrated modules comprising SmartFlow AI.
            </p>
          </div>
          <span className="text-xs font-mono text-text-muted">8 Modules Verified</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {MODULE_CARDS.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.id}
                className="bg-glass-card rounded-2xl p-5 border border-border-subtle shadow-lg flex flex-col justify-between space-y-4 hover:border-border-subtle/90 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-9 h-9 rounded-xl bg-surface-card border border-border-subtle flex items-center justify-center ${mod.color}`}>
                      <Icon size={18} />
                    </div>
                    <StatusBadge label={mod.status} variant={mod.statusVariant} size="sm" />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-text-primary">{mod.name}</h4>
                    <p className="text-xs text-text-secondary mt-1 leading-relaxed">
                      {mod.description}
                    </p>
                  </div>

                  <div className="space-y-1 pt-1">
                    <span className="text-[10px] font-mono text-text-muted uppercase">Key Capabilities:</span>
                    <div className="space-y-1">
                      {mod.capabilities.map((cap, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-[11px] text-text-secondary">
                          <CheckCircle2 size={11} className="text-cyan flex-shrink-0" />
                          <span className="truncate">{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-border-subtle/50">
                  <Link
                    to={mod.path}
                    className="w-full py-2 px-3 rounded-xl bg-surface-card hover:bg-surface-card-hover border border-border-subtle hover:border-cyan/40 text-xs font-bold text-text-primary flex items-center justify-between transition-all group"
                  >
                    <span>Explore {mod.name}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 text-cyan transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Overview;
