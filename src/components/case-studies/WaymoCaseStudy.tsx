import React, { useState } from 'react';
import {
  ExternalLink,
  Shield,
  Info,
} from 'lucide-react';
import { CASE_STUDIES_DATA } from '@/data/caseStudiesData';

type WaymoSensor = 'lidar' | 'camera' | 'radar' | 'audio' | 'all';

export const WaymoCaseStudy: React.FC = () => {
  const [activeSensor, setActiveSensor] = useState<WaymoSensor>('all');
  const [activeTab, setActiveTab] = useState<'fusion_demo' | 'architecture' | 'safety_odd'>('fusion_demo');

  const data = CASE_STUDIES_DATA.waymo;

  return (
    <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-6">
      {/* Header & Brand Treatment */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border-subtle/70 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan/20 text-cyan flex items-center justify-center font-black text-xl border border-cyan/30">
            W
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-xl font-bold text-text-primary">Waymo Case Study</h3>
              <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-cyan/10 text-cyan border border-cyan/25">
                Multi-Modal Sensor Fusion (SAE Level 4)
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

      {/* Autonomy Level Highlight Badge */}
      <div className="bg-cyan/10 rounded-xl p-4 border border-cyan/30 flex items-start gap-3">
        <Shield size={20} className="text-cyan flex-shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs">
          <span className="font-bold text-cyan uppercase tracking-wider block">
            Commercial Driverless Robotaxi Operations (SAE Level 4)
          </span>
          <p className="text-text-secondary leading-relaxed">
            Waymo operates commercial, fully driverless passenger ride-hailing services (Waymo One) across Phoenix, San Francisco, Los Angeles, and Austin. The system drives without human safety drivers inside pre-mapped Operational Design Domains (ODDs).
          </p>
        </div>
      </div>

      {/* Section Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-border-subtle pb-2">
        <button
          onClick={() => setActiveTab('fusion_demo')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'fusion_demo'
              ? 'bg-cyan/20 text-cyan border border-cyan/40'
              : 'text-text-muted hover:text-text-secondary'
          }`}
        >
          Interactive Sensor Fusion Visualizer
        </button>
        <button
          onClick={() => setActiveTab('architecture')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'architecture'
              ? 'bg-cyan/20 text-cyan border border-cyan/40'
              : 'text-text-muted hover:text-text-secondary'
          }`}
        >
          System Architecture (5 Layers)
        </button>
        <button
          onClick={() => setActiveTab('safety_odd')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'safety_odd'
              ? 'bg-cyan/20 text-cyan border border-cyan/40'
              : 'text-text-muted hover:text-text-secondary'
          }`}
        >
          ODD & Hardware Redundancy
        </button>
      </div>

      {/* TAB 1: SENSOR FUSION VISUALIZER */}
      {activeTab === 'fusion_demo' && (
        <div className="space-y-4">
          {/* Sensor Modality Selector Pills */}
          <div className="flex items-center justify-between text-xs flex-wrap gap-2">
            <span className="text-text-muted">Select sensor modality to inspect contribution:</span>
            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'Fused System' },
                  { id: 'lidar', label: '360° LiDAR' },
                  { id: 'camera', label: 'HDR Cameras' },
                  { id: 'radar', label: 'Imaging Radar' },
                  { id: 'audio', label: 'Audio Detection' },
                ] as { id: WaymoSensor; label: string }[]
              ).map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveSensor(s.id)}
                  className={`px-2.5 py-1 rounded text-xs font-medium border transition-all ${
                    activeSensor === s.id
                      ? 'bg-cyan text-surface-dark border-cyan font-bold shadow-[0_0_8px_rgba(0,217,255,0.3)]'
                      : 'bg-surface-dark border-border-subtle text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* SVG Vehicle & Multi-Spectral Coverage Diagram */}
          <div className="relative w-full aspect-[16/9] bg-[#070b14] rounded-xl border border-border-subtle overflow-hidden flex items-center justify-center">
            <svg className="w-full h-full" viewBox="0 0 600 360">
              {/* Radial Distance Rings (50m, 100m, 150m, 200m) */}
              {[60, 110, 150, 180].map((r, i) => (
                <circle
                  key={i}
                  cx="300"
                  cy="180"
                  r={r}
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="0.8"
                  strokeDasharray="4, 4"
                />
              ))}

              {/* Modality Overlays */}
              {(activeSensor === 'all' || activeSensor === 'lidar') && (
                <circle
                  cx="300"
                  cy="180"
                  r="150"
                  fill="rgba(168, 85, 247, 0.12)"
                  stroke="#A855F7"
                  strokeWidth="1.5"
                  strokeDasharray="5, 3"
                />
              )}

              {(activeSensor === 'all' || activeSensor === 'camera') && (
                <g>
                  {/* Front Long-Range Camera Cone (up to 500m) */}
                  <polygon points="300,180 180,30 420,30" fill="rgba(0, 217, 255, 0.12)" stroke="#00D9FF" strokeWidth="1.2" />
                  {/* 360 Surround Camera Perimeter */}
                  <circle cx="300" cy="180" r="110" fill="none" stroke="#00D9FF" strokeWidth="0.8" opacity="0.5" />
                </g>
              )}

              {(activeSensor === 'all' || activeSensor === 'radar') && (
                <g>
                  {/* Front Radar Long-Range Beam */}
                  <polygon points="300,180 240,20 360,20" fill="rgba(34, 197, 94, 0.15)" stroke="#22C55E" strokeWidth="1.5" />
                  {/* Corner Radars */}
                  <polygon points="300,180 140,90 100,150" fill="rgba(34, 197, 94, 0.08)" />
                  <polygon points="300,180 460,90 500,150" fill="rgba(34, 197, 94, 0.08)" />
                </g>
              )}

              {(activeSensor === 'all' || activeSensor === 'audio') && (
                <g>
                  {/* Audio Microphone Acoustic Sensing Arcs */}
                  <circle cx="300" cy="180" r="170" fill="none" stroke="#F59E0B" strokeWidth="1" strokeDasharray="6, 6" opacity="0.6" />
                </g>
              )}

              {/* Waymo Vehicle Silhouette (Jaguar I-PACE / Zeekr with Roof Pod) */}
              <g transform="translate(300, 180)">
                {/* Wheels */}
                <rect x="-25" y="-36" width="8" height="18" rx="2" fill="#000000" />
                <rect x="17" y="-36" width="8" height="18" rx="2" fill="#000000" />
                <rect x="-25" y="18" width="8" height="18" rx="2" fill="#000000" />
                <rect x="17" y="18" width="8" height="18" rx="2" fill="#000000" />

                {/* Chassis Body */}
                <rect x="-20" y="-42" width="40" height="84" rx="8" fill="#0f172a" stroke="#00D9FF" strokeWidth="2" />
                <rect x="-14" y="-24" width="28" height="16" rx="2" fill="#080D18" />

                {/* Distinctive Waymo Roof-Mounted Sensor Dome */}
                <circle cx="0" cy="0" r="9" fill="#1e293b" stroke="#A855F7" strokeWidth="2" />
                <circle cx="0" cy="0" r="4" fill="#00D9FF" className="animate-ping" />
                <circle cx="0" cy="0" r="3" fill="#ffffff" />

                {/* Perimeter LiDAR pucks on mirrors */}
                <circle cx="-21" cy="-16" r="3" fill="#A855F7" />
                <circle cx="21" cy="-16" r="3" fill="#A855F7" />

                {/* Heading label */}
                <text x="0" y="-48" textAnchor="middle" fill="#00D9FF" fontSize="8" fontWeight="bold" fontFamily="monospace">
                  WAYMO DRIVER (5TH GEN)
                </text>
              </g>

              {/* Surrounding Detected Objects with Fused 3D Bounding Cuboids */}
              <g transform="translate(210, 80)">
                <rect x="-16" y="-20" width="32" height="40" fill="rgba(0, 217, 255, 0.15)" stroke="#00D9FF" strokeWidth="1.5" />
                <text x="0" y="-24" textAnchor="middle" fill="#00D9FF" fontSize="8" fontFamily="monospace">
                  VEHICLE [24.1m]
                </text>
              </g>

              <g transform="translate(410, 110)">
                <rect x="-10" y="-12" width="20" height="24" fill="rgba(239, 68, 68, 0.15)" stroke="#EF4444" strokeWidth="1.5" />
                <text x="0" y="-16" textAnchor="middle" fill="#EF4444" fontSize="8" fontFamily="monospace">
                  PEDESTRIAN [18.5m]
                </text>
              </g>
            </svg>

            {/* Inset Sensor Details Card */}
            <div className="absolute top-3 left-3 bg-surface-card/90 backdrop-blur-md p-3 rounded-xl border border-border-subtle max-w-xs text-xs space-y-1">
              <span className="font-bold text-cyan uppercase tracking-wider block text-[10px]">
                {activeSensor === 'all'
                  ? 'Fused Multi-Modal Perception'
                  : activeSensor === 'lidar'
                  ? 'Roof & Perimeter 3D LiDAR'
                  : activeSensor === 'camera'
                  ? 'High-Dynamic-Range Cameras'
                  : activeSensor === 'radar'
                  ? 'Imaging Radar Modality'
                  : 'Acoustic Audio Detection'}
              </span>
              <p className="text-[11px] text-text-secondary leading-relaxed">
                {activeSensor === 'all' && 'All sensor streams synchronized at microsecond precision, eliminating single points of physical perception failure.'}
                {activeSensor === 'lidar' && 'Generates direct metric 3D point clouds independent of sunlight, providing millimeter-accurate object boundaries up to 200m.'}
                {activeSensor === 'camera' && 'Long-range HDR cameras capture street signs, lane colors, and traffic lights up to 500 meters ahead.'}
                {activeSensor === 'radar' && 'Operates in heavy rain and fog, instantly extracting Doppler relative velocity vectors in a single radio frequency pulse.'}
                {activeSensor === 'audio' && 'Microphone array localizes siren frequencies of approaching emergency ambulances and police cars from hundreds of meters away.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SYSTEM ARCHITECTURE */}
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
                <span className="text-[10px] font-mono font-bold text-cyan bg-cyan/10 px-2 py-1 rounded border border-cyan/20 whitespace-nowrap self-start sm:self-auto">
                  {layer.tech}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ODD & REDUNDANCY */}
      {activeTab === 'safety_odd' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-1">
            <span className="text-[10px] text-text-muted uppercase font-bold block">Operational Design Domain</span>
            <div className="text-xs font-mono font-bold text-text-primary mt-1">
              Geofenced Urban Metro Areas
            </div>
            <p className="text-[11px] text-text-secondary leading-snug mt-1">
              Commercial operation active across Phoenix (225+ sq miles), San Francisco, Los Angeles, and Austin, operating 24/7 in day and night conditions.
            </p>
          </div>

          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-1">
            <span className="text-[10px] text-text-muted uppercase font-bold block">Redundant Safety Fallback</span>
            <div className="text-xs font-mono font-bold text-cyan mt-1">
              Dual Computing & Dual Braking
            </div>
            <p className="text-[11px] text-text-secondary leading-snug mt-1">
              Independent secondary compute stacks, dual electric steering motors, and redundant hydraulic braking execute safe stop if primary system faults.
            </p>
          </div>

          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-1">
            <span className="text-[10px] text-text-muted uppercase font-bold block">Fleet Remote Fleet Support</span>
            <div className="text-xs font-mono font-bold text-emerald-400 mt-1">
              High-Level Fleet Guidance
            </div>
            <p className="text-[11px] text-text-secondary leading-snug mt-1">
              Remote operators do not joystick-drive vehicles; they provide confirmation guidance when encountering blocked construction detours.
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
