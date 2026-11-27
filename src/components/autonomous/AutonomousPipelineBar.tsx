import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  Eye,
  Compass,
  TrendingUp,
  GitFork,
  Brain,
  Sliders,
  Car,
} from 'lucide-react';

const PIPELINE_STAGES = [
  {
    id: 'perception',
    name: '1. Perception',
    icon: Eye,
    input: 'RGB Camera & LiDAR Frames',
    process: 'YOLOv8 & 3D Bounding Box Extraction',
    output: 'Perceived Entities with Track IDs & Distances',
    example: 'Detected Car TRK-01 at 6.2m, Pedestrian at crosswalk',
  },
  {
    id: 'localization',
    name: '2. Localization',
    icon: Compass,
    input: 'RTK-GNSS, 6-DoF IMU & Odometry',
    process: 'Extended Kalman Filter Pose Estimation',
    output: 'Vehicle Global Coordinates [X, Y, θ]',
    example: 'Pose: X=320.4m, Y=240.1m, Heading=90°, Lane 1',
  },
  {
    id: 'prediction',
    name: '3. Prediction',
    icon: TrendingUp,
    input: 'Perceived Objects & Map Network',
    process: '3.0s Kinematic & Intent Forecasting',
    output: 'Future Trajectory Arrays & Conflict Zones',
    example: 'Lead bus projected to decelerate at stop line',
  },
  {
    id: 'planning',
    name: '4. Path Planning',
    icon: GitFork,
    input: 'Destination Maneuver & Occupancy Grid',
    process: 'Cubic Bezier Spline Waypoint Fitting',
    output: 'Collision-Free Parametric Waypoints',
    example: 'Straight transit path (24 waypoints, total 180m)',
  },
  {
    id: 'decision',
    name: '5. Decision Making',
    icon: Brain,
    input: 'Signal State, VRU Presence, Speed Limit',
    process: 'Hierarchical Finite State Machine Evaluator',
    output: 'Driving State Command & Speed Envelope',
    example: 'State: SLOWING_DOWN (Target: 18 km/h for yellow signal)',
  },
  {
    id: 'control',
    name: '6. Vehicle Control',
    icon: Sliders,
    input: 'Target Speed & Steering Waypoint Angle',
    process: 'PID / Pure Pursuit Steering Actuation',
    output: 'Throttle %, Brake Pressure %, Steering Angle',
    example: 'Throttle: 45%, Brake: 0%, Steer: +2°',
  },
  {
    id: 'movement',
    name: '7. Vehicle Movement',
    icon: Car,
    input: 'Tire Forces & Drive Torque',
    process: 'Bicycle Kinematic Physics Update',
    output: 'Updated Vehicle Position on Roadway',
    example: 'Displaced +1.2m along lane centerline',
  },
];

export const AutonomousPipelineBar: React.FC = () => {
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isPlaying) {
      timer = setInterval(() => {
        setActiveStageIdx((prev) => (prev + 1) % PIPELINE_STAGES.length);
      }, 2000);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const activeStage = PIPELINE_STAGES[activeStageIdx];
  const IconComponent = activeStage.icon;

  return (
    <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border-subtle/70 pb-3">
        <div>
          <h4 className="text-base font-bold text-text-primary">
            Autonomous Driving Pipeline Flow
          </h4>
          <p className="text-xs text-text-secondary mt-0.5">
            Perception → Localization → Prediction → Planning → Decision → Control → Movement
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
              isPlaying
                ? 'bg-amber-500 text-surface-dark border-amber-400'
                : 'bg-cyan/15 text-cyan border-cyan/40 hover:bg-cyan/25'
            }`}
          >
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            <span>{isPlaying ? 'Pause Flow' : 'Play Pipeline'}</span>
          </button>
        </div>
      </div>

      {/* 7-Stage Horizontal Pipeline Blocks */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {PIPELINE_STAGES.map((st, idx) => {
          const isActive = idx === activeStageIdx;
          const StageIcon = st.icon;
          return (
            <button
              key={st.id}
              onClick={() => {
                setIsPlaying(false);
                setActiveStageIdx(idx);
              }}
              className={`p-2.5 rounded-xl border text-left flex flex-col justify-between h-20 transition-all ${
                isActive
                  ? 'bg-cyan/20 border-cyan text-text-primary shadow-[0_0_12px_rgba(0,217,255,0.25)] ring-1 ring-cyan/50'
                  : 'bg-surface-dark/70 border-border-subtle text-text-secondary hover:text-text-primary'
              }`}
            >
              <div className="flex items-center justify-between">
                <StageIcon size={14} className={isActive ? 'text-cyan' : 'text-text-muted'} />
                <span className="text-[9px] font-mono font-bold text-text-muted">0{idx + 1}</span>
              </div>
              <div className="text-[11px] font-bold truncate mt-1">{st.name.split('. ')[1]}</div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail Card */}
      <div className="bg-surface-dark rounded-xl p-3.5 border border-border-subtle space-y-2 text-xs">
        <div className="flex items-center justify-between border-b border-border-subtle/50 pb-2">
          <div className="flex items-center gap-2">
            <IconComponent size={16} className="text-cyan" />
            <span className="font-bold text-text-primary">{activeStage.name} Details</span>
          </div>
          <span className="font-mono text-cyan text-[11px]">Active Inspection</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
          <div>
            <span className="text-[10px] text-text-muted font-bold uppercase block">Input Stream</span>
            <p className="text-text-secondary mt-0.5">{activeStage.input}</p>
          </div>
          <div>
            <span className="text-[10px] text-text-muted font-bold uppercase block">Core Computation</span>
            <p className="text-text-secondary mt-0.5">{activeStage.process}</p>
          </div>
          <div>
            <span className="text-[10px] text-text-muted font-bold uppercase block">Output Artifact</span>
            <p className="text-emerald-400 font-mono mt-0.5">{activeStage.output}</p>
          </div>
        </div>

        <div className="bg-surface-card p-2 rounded-lg border border-border-subtle/50 text-[11px] text-cyan font-mono">
          Live Example: {activeStage.example}
        </div>
      </div>
    </div>
  );
};
