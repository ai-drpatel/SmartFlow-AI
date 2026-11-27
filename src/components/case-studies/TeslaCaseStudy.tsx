import React, { useState } from 'react';
import {
  ExternalLink,
  ShieldAlert,
  Sparkles,
  Info,
} from 'lucide-react';
import { CASE_STUDIES_DATA } from '@/data/caseStudiesData';

export const TeslaCaseStudy: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'hardware' | 'hud'>('hud');
  const [showOccupancyVoxels, setShowOccupancyVoxels] = useState<boolean>(true);
  const [showVisionRays, setShowVisionRays] = useState<boolean>(true);

  const data = CASE_STUDIES_DATA.tesla;

  return (
    <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-6">
      {/* Header & Brand Treatment */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border-subtle/70 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/20 text-red-500 flex items-center justify-center font-black text-xl border border-red-500/30">
            T
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-xl font-bold text-text-primary">Tesla Case Study</h3>
              <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/25">
                Vision-First Deep Learning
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

      {/* Critical Educational & Regulatory Disclaimer */}
      <div className="bg-red-500/10 rounded-xl p-4 border border-red-500/30 flex items-start gap-3">
        <ShieldAlert size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs">
          <span className="font-bold text-red-300 uppercase tracking-wider block">
            Important Autonomy Classification Distinction (SAE Level 2)
          </span>
          <p className="text-text-secondary leading-relaxed">
            Tesla Autopilot and Full Self-Driving (Supervised) are driver assistance features that require active, continuous driver supervision. The human driver remains legally in control and responsible for immediate intervention. This is distinct from fully driverless (SAE Level 4/5) robotaxi operations.
          </p>
        </div>
      </div>

      {/* Section Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-border-subtle pb-2">
        <button
          onClick={() => setActiveTab('hud')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'hud'
              ? 'bg-red-500/20 text-red-400 border border-red-500/40'
              : 'text-text-muted hover:text-text-secondary'
          }`}
        >
          Interactive Vision & Occupancy HUD
        </button>
        <button
          onClick={() => setActiveTab('architecture')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'architecture'
              ? 'bg-red-500/20 text-red-400 border border-red-500/40'
              : 'text-text-muted hover:text-text-secondary'
          }`}
        >
          Neural Architecture (5 Layers)
        </button>
        <button
          onClick={() => setActiveTab('hardware')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'hardware'
              ? 'bg-red-500/20 text-red-400 border border-red-500/40'
              : 'text-text-muted hover:text-text-secondary'
          }`}
        >
          FSD Computer Silicon Specs
        </button>
      </div>

      {/* TAB 1: INTERACTIVE VISION & OCCUPANCY HUD */}
      {activeTab === 'hud' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-text-muted">
              Conceptual visualization of camera perception converted into 3D vector space and voxel occupancy.
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowOccupancyVoxels(!showOccupancyVoxels)}
                className={`px-2 py-1 rounded text-xs border transition-all ${
                  showOccupancyVoxels
                    ? 'bg-red-500/20 border-red-400 text-red-300 font-bold'
                    : 'bg-surface-dark border-border-subtle text-text-muted'
                }`}
              >
                Occupancy Voxels
              </button>
              <button
                onClick={() => setShowVisionRays(!showVisionRays)}
                className={`px-2 py-1 rounded text-xs border transition-all ${
                  showVisionRays
                    ? 'bg-cyan/20 border-cyan text-cyan font-bold'
                    : 'bg-surface-dark border-border-subtle text-text-muted'
                }`}
              >
                8-Camera FOV Rays
              </button>
            </div>
          </div>

          {/* SVG Stylized Tesla Perception Screen */}
          <div className="relative w-full aspect-[16/9] bg-[#070b14] rounded-xl border border-border-subtle overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 600 360">
              {/* Road Asphalt */}
              <polygon points="200,60 400,60 550,360 50,360" fill="#0d1525" stroke="#1e293b" />

              {/* Lane Markings (Neural Spline Trajectories) */}
              <line x1="300" y1="60" x2="300" y2="360" stroke="#facc15" strokeWidth="2.5" strokeDasharray="14, 12" />
              <line x1="240" y1="60" x2="160" y2="360" stroke="#38bdf8" strokeWidth="3" opacity="0.8" />
              <line x1="360" y1="60" x2="440" y2="360" stroke="#38bdf8" strokeWidth="3" opacity="0.8" />

              {/* Occupancy Grid Voxels (Conceptual Free-Space Decomposition) */}
              {showOccupancyVoxels && (
                <g opacity="0.45">
                  {/* Surrounding 3D Voxel Cubes */}
                  {[
                    { x: 180, y: 150, color: '#EF4444' },
                    { x: 210, y: 180, color: '#3B82F6' },
                    { x: 380, y: 140, color: '#EF4444' },
                    { x: 420, y: 220, color: '#3B82F6' },
                    { x: 140, y: 260, color: '#10B981' },
                    { x: 460, y: 280, color: '#10B981' },
                  ].map((vox, i) => (
                    <g key={i}>
                      <rect x={vox.x} y={vox.y} width="16" height="12" fill={vox.color} rx="1" />
                      <line x1={vox.x} y1={vox.y} x2={vox.x + 4} y2={vox.y - 4} stroke={vox.color} strokeWidth="1" />
                      <line x1={vox.x + 16} y1={vox.y} x2={vox.x + 20} y2={vox.y - 4} stroke={vox.color} strokeWidth="1" />
                    </g>
                  ))}
                </g>
              )}

              {/* Surrounding Detected Vehicle Box */}
              <g transform="translate(300, 150)">
                <rect x="-20" y="-30" width="40" height="55" rx="4" fill="#3B82F6" stroke="#ffffff" strokeWidth="1.5" />
                <rect x="-14" y="-22" width="28" height="12" rx="2" fill="#080D18" />
                <text x="0" y="-34" textAnchor="middle" fill="#38BDF8" fontSize="8" fontFamily="monospace" fontWeight="bold">
                  CAR [22.4m]
                </text>
              </g>

              {/* Pedestrian on Crosswalk Curb */}
              <g transform="translate(190, 110)">
                <circle cx="0" cy="0" r="4" fill="#EF4444" />
                <line x1="0" y1="4" x2="0" y2="14" stroke="#EF4444" strokeWidth="2" />
                <rect x="-8" y="-6" width="16" height="24" fill="none" stroke="#EF4444" strokeWidth="1" />
                <text x="0" y="-10" textAnchor="middle" fill="#EF4444" fontSize="7" fontFamily="monospace" fontWeight="bold">
                  VRU [34m]
                </text>
              </g>

              {/* Ego Vehicle (Bottom Center) */}
              <g transform="translate(300, 310)">
                <rect x="-24" y="-40" width="48" height="75" rx="6" fill="#e82127" stroke="#ffffff" strokeWidth="2" />
                <rect x="-18" y="-25" width="36" height="16" rx="2" fill="#080D18" />
                <rect x="-16" y="15" width="32" height="10" rx="2" fill="#080D18" />

                {/* 8 Optical Camera Perception Rays */}
                {showVisionRays && (
                  <g stroke="#00D9FF" strokeWidth="1" strokeDasharray="3, 3" opacity="0.6">
                    {/* Front Main, Wide, Narrow */}
                    <line x1="0" y1="-40" x2="-60" y2="-180" />
                    <line x1="0" y1="-40" x2="0" y2="-220" />
                    <line x1="0" y1="-40" x2="60" y2="-180" />
                    {/* Side Repeaters & B-Pillar */}
                    <line x1="-24" y1="-20" x2="-180" y2="-60" />
                    <line x1="24" y1="-20" x2="180" y2="-60" />
                    <line x1="-24" y1="10" x2="-180" y2="100" />
                    <line x1="24" y1="10" x2="180" y2="100" />
                    {/* Rear Camera */}
                    <line x1="0" y1="35" x2="0" y2="100" />
                  </g>
                )}

                <text x="0" y="-46" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="monospace">
                  TESLA VISION EGO
                </text>
              </g>

              {/* Traffic Light Perception Pill */}
              <g transform="translate(420, 90)">
                <rect x="-8" y="-18" width="16" height="36" rx="3" fill="#080D18" stroke="#334155" />
                <circle cx="0" cy="-10" r="3.5" fill="#22c55e" className="animate-pulse" />
                <circle cx="0" cy="0" r="3.5" fill="#334155" />
                <circle cx="0" cy="10" r="3.5" fill="#334155" />
                <text x="14" y="2" fill="#22c55e" fontSize="8" fontFamily="monospace" fontWeight="bold">
                  SIGNAL GREEN
                </text>
              </g>
            </svg>

            {/* Inset Conceptual Disclaimer */}
            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[10px] text-text-muted bg-surface-card/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-border-subtle/50">
              <span className="flex items-center gap-1.5">
                <Sparkles size={11} className="text-red-400" />
                <span>Conceptual demonstration of vision vector reconstruction; not proprietary Tesla software.</span>
              </span>
              <span className="font-mono text-cyan">Inference: 36 FPS</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: NEURAL ARCHITECTURE LAYERS */}
      {activeTab === 'architecture' && (
        <div className="space-y-3">
          <div className="text-xs font-bold text-text-muted uppercase tracking-wider">
            {data.systemArchitecture.title}
          </div>
          <p className="text-xs text-text-secondary leading-relaxed">
            {data.systemArchitecture.description}
          </p>

          <div className="space-y-2.5 pt-2">
            {data.systemArchitecture.layers.map((layer, idx) => (
              <div
                key={idx}
                className="bg-surface-dark p-3 rounded-xl border border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div className="space-y-0.5">
                  <span className="font-bold text-text-primary block">{layer.name}</span>
                  <p className="text-text-secondary text-[11px] leading-relaxed">{layer.detail}</p>
                </div>
                <span className="text-[10px] font-mono font-bold text-red-400 bg-red-500/10 px-2 py-1 rounded border border-red-500/20 whitespace-nowrap self-start sm:self-auto">
                  {layer.tech}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: HARDWARE COMPUTING SPECIFICATIONS */}
      {activeTab === 'hardware' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-1">
            <span className="text-[10px] text-text-muted uppercase font-bold block">Inference Compute Silicon</span>
            <div className="text-xs font-mono font-bold text-text-primary mt-1">
              {data.hardwarePlatform.computeUnit}
            </div>
            <p className="text-[11px] text-text-secondary leading-snug mt-1">
              Dual redundant System-on-Chip (SoC) designed for simultaneous lock-step neural inference.
            </p>
          </div>

          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-1">
            <span className="text-[10px] text-text-muted uppercase font-bold block">Sensor Suite Configuration</span>
            <div className="text-xs font-mono font-bold text-red-400 mt-1">
              {data.hardwarePlatform.sensorSuite}
            </div>
            <p className="text-[11px] text-text-secondary leading-snug mt-1">
              Relies entirely on optical photometric data; radar sensors removed in favor of pure vision models.
            </p>
          </div>

          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-1">
            <span className="text-[10px] text-text-muted uppercase font-bold block">Power & Performance Envelope</span>
            <div className="text-xs font-mono font-bold text-emerald-400 mt-1">
              {data.hardwarePlatform.powerAndPerformance}
            </div>
            <p className="text-[11px] text-text-secondary leading-snug mt-1">
              Engineered within strict consumer vehicle 12V battery and heat dissipation envelopes.
            </p>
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
