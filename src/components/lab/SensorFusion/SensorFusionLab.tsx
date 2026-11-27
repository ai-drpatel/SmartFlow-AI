import React, { useState } from 'react';
import {
  Radio,
  CheckCircle2,
  AlertTriangle,
  Info,
  Sparkles,
  ExternalLink,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SENSOR_SUITE_SPECS } from '@/data/lab/sensorData';
import { SensorType, SensorSpec } from '@/types/lab';

export const SensorFusionLab: React.FC = () => {
  const [selectedSensorId, setSelectedSensorId] = useState<SensorType>('lidar');

  const selectedSensor: SensorSpec =
    SENSOR_SUITE_SPECS.find((s) => s.id === selectedSensorId) || SENSOR_SUITE_SPECS[0];

  return (
    <div className="space-y-6">
      {/* Title Card */}
      <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan animate-pulse shadow-[0_0_8px_#00d9ff]" />
              <span className="text-xs font-semibold text-cyan uppercase tracking-wider">
                Module 07 — Multi-Modal Perception & Sensor Fusion
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-text-primary mt-1">
              Sensor Fusion Laboratory (Camera, LiDAR, Radar, Ultrasonic, GPS/IMU)
            </h3>
            <p className="text-sm text-text-secondary mt-1">
              Analyze how complementary sensory modalities overcome individual sensor failure modes to build an unbroken 360° environmental understanding.
            </p>
          </div>

          <Link
            to="/autonomous"
            className="px-3.5 py-1.5 rounded-xl bg-cyan/10 hover:bg-cyan/20 border border-cyan/30 text-cyan text-xs font-medium flex items-center gap-1.5 transition-all self-start md:self-auto"
          >
            <span>Autonomous Vehicles View</span>
            <ExternalLink size={13} />
          </Link>
        </div>

        {/* 4-Stage Sensor Fusion Pipeline */}
        <div className="mt-6 pt-5 border-t border-border-subtle/70">
          <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">
            Multi-Modal Sensor Fusion Workflow
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {[
              {
                step: 1,
                title: 'Raw Sensor Streams',
                detail: 'Camera RGB + LiDAR Points + Radar Doppler + IMU',
              },
              {
                step: 2,
                title: 'Sensor Data Processing',
                detail: 'Spatial Calibration, PTP Time Sync & Coordinate Projections',
              },
              {
                step: 3,
                title: 'Multi-Modal Fusion Engine',
                detail: 'BEVFormer Cross-Attention & Extended Kalman Filter',
              },
              {
                step: 4,
                title: 'Vehicle Decision Support',
                detail: 'Occupancy Grid, Trajectory Planning & Emergency Stop',
              },
            ].map((st, idx) => (
              <div
                key={idx}
                className="bg-surface-dark p-3 rounded-xl border border-border-subtle space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-cyan uppercase">
                    Stage 0{st.step}
                  </span>
                  {idx < 3 && <ArrowRight size={12} className="text-text-muted" />}
                </div>
                <div className="text-xs font-bold text-text-primary">{st.title}</div>
                <div className="text-[11px] text-text-secondary leading-snug">{st.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Interactive Vehicle Diagram & Sensor Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Top-Down Sensor Coverage Vehicle Diagram (7 cols) */}
        <div className="lg:col-span-7 bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
            <div className="flex items-center gap-2">
              <Radio size={18} className="text-cyan" />
              <h4 className="text-base font-bold text-text-primary">
                360° Sensor Coverage Viewport
              </h4>
            </div>
            <span className="text-xs font-mono text-cyan">
              Active: {selectedSensor.shortName}
            </span>
          </div>

          {/* Interactive Sensor Suite Selection Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {SENSOR_SUITE_SPECS.map((s) => {
              const isSelected = s.id === selectedSensorId;
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedSensorId(s.id)}
                  className={`p-2 rounded-xl text-center border transition-all ${
                    isSelected
                      ? 'bg-cyan/20 border-cyan text-text-primary shadow-[0_0_12px_rgba(0,217,255,0.25)] font-bold ring-1 ring-cyan/50'
                      : 'bg-surface-dark border-border-subtle text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <div className="text-xs truncate">{s.shortName}</div>
                  <div className="text-[9px] text-text-muted mt-0.5">{s.rangeMeters}m</div>
                </button>
              );
            })}
          </div>

          {/* SVG Vehicle Sensor Diagram */}
          <div className="relative w-full aspect-[16/10] bg-surface-dark rounded-xl border border-border-subtle overflow-hidden flex items-center justify-center">
            <svg className="w-full h-full" viewBox="0 0 600 380">
              {/* Radial Distance Rings (50m, 100m, 150m, 200m) */}
              {[60, 110, 150, 180].map((r, i) => (
                <circle
                  key={i}
                  cx="300"
                  cy="190"
                  r={r}
                  fill="none"
                  stroke="#334155"
                  strokeWidth="0.8"
                  strokeDasharray="4, 4"
                  opacity="0.5"
                />
              ))}

              {/* Sensor FOV Overlays based on selectedSensorId */}
              {selectedSensorId === 'lidar' && (
                <circle
                  cx="300"
                  cy="190"
                  r="160"
                  fill="rgba(168, 85, 247, 0.12)"
                  stroke="#A855F7"
                  strokeWidth="1.5"
                />
              )}

              {selectedSensorId === 'camera' && (
                <polygon
                  points="300,190 190,40 410,40"
                  fill="rgba(0, 217, 255, 0.18)"
                  stroke="#00D9FF"
                  strokeWidth="1.5"
                />
              )}

              {selectedSensorId === 'radar' && (
                <polygon
                  points="300,190 240,20 360,20"
                  fill="rgba(34, 197, 94, 0.18)"
                  stroke="#22C55E"
                  strokeWidth="1.5"
                />
              )}

              {selectedSensorId === 'ultrasonic' && (
                <g>
                  {/* Front and rear ultrasonic bubble arcs */}
                  <path d="M 270,140 Q 300,110 330,140" fill="none" stroke="#F59E0B" strokeWidth="3" />
                  <path d="M 270,240 Q 300,270 330,240" fill="none" stroke="#F59E0B" strokeWidth="3" />
                  <circle cx="300" cy="190" r="60" fill="rgba(245, 158, 11, 0.08)" />
                </g>
              )}

              {selectedSensorId === 'gps_imu' && (
                <g>
                  {/* Global coordinate axes crosshair */}
                  <line x1="300" y1="20" x2="300" y2="360" stroke="#3B82F6" strokeWidth="1" strokeDasharray="3, 3" />
                  <line x1="120" y1="190" x2="480" y2="190" stroke="#3B82F6" strokeWidth="1" strokeDasharray="3, 3" />
                  <circle cx="300" cy="190" r="15" fill="none" stroke="#3B82F6" strokeWidth="2" />
                </g>
              )}

              {/* Central Autonomous Vehicle Body */}
              <g transform="translate(300, 190)">
                {/* Wheels */}
                <rect x="-24" y="-35" width="8" height="16" rx="2" fill="#000000" />
                <rect x="16" y="-35" width="8" height="16" rx="2" fill="#000000" />
                <rect x="-24" y="20" width="8" height="16" rx="2" fill="#000000" />
                <rect x="16" y="20" width="8" height="16" rx="2" fill="#000000" />

                {/* Car Chassis */}
                <rect
                  x="-18"
                  y="-40"
                  width="36"
                  height="80"
                  rx="7"
                  fill="#1e293b"
                  stroke="#38bdf8"
                  strokeWidth="2"
                />

                {/* Windshield */}
                <rect x="-13" y="-22" width="26" height="14" rx="2" fill="#0c1322" />

                {/* Roof LiDAR Puck */}
                <circle cx="0" cy="0" r="6" fill="#A855F7" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="2" fill="#ffffff" />

                {/* Front Radar Unit */}
                <rect x="-6" y="-42" width="12" height="4" rx="1" fill="#22C55E" />

                {/* Forward Camera */}
                <circle cx="0" cy="-28" r="2.5" fill="#00D9FF" />
              </g>

              {/* Heading Indicator */}
              <text x="300" y="370" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="sans-serif">
                Forward Vehicle Heading (0°)
              </text>
            </svg>

            {/* Inset Sensor Quick Specs Badge */}
            <div className="absolute top-3 left-3 bg-surface-card/90 backdrop-blur-sm p-2.5 rounded-lg border border-border-subtle text-xs space-y-1">
              <div className="text-[10px] uppercase font-bold text-cyan">
                {selectedSensor.name}
              </div>
              <div className="text-text-muted font-mono text-[11px]">
                Range: {selectedSensor.rangeMeters}m | FOV: {selectedSensor.fovDegrees}° | Rate: {selectedSensor.refreshRateHz} Hz
              </div>
            </div>
          </div>

          {/* Key Metric Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
              <div className="text-[10px] text-text-muted uppercase">Spatial Resolution</div>
              <div className="text-sm font-bold text-text-primary mt-0.5">
                {selectedSensor.spatialResolution}
              </div>
            </div>
            <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
              <div className="text-[10px] text-text-muted uppercase">Weather Tolerance</div>
              <div className="text-xs font-semibold text-text-secondary mt-0.5 truncate">
                {selectedSensor.weatherTolerance}
              </div>
            </div>
            <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
              <div className="text-[10px] text-text-muted uppercase">Hardware Cost Tier</div>
              <div className="text-sm font-bold text-amber-400 font-mono mt-0.5">
                {selectedSensor.estimatedCost}
              </div>
            </div>
            <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
              <div className="text-[10px] text-text-muted uppercase">Output Format</div>
              <div className="text-xs font-mono text-cyan mt-0.5 truncate">
                {selectedSensor.sampleDataFormat.split('[')[0]}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Sensor Deep-Dive & Fusion Paradigms (5 cols) */}
        <div className="lg:col-span-5 bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
            <div className="flex items-center gap-2">
              <Info size={16} className="text-cyan" />
              <h4 className="text-base font-bold text-text-primary">
                Sensor Modality Strengths & Limits
              </h4>
            </div>
            <span className="text-xs font-mono text-cyan">Analysis</span>
          </div>

          {/* Primary Role */}
          <div className="bg-surface-dark rounded-xl p-3.5 border border-cyan/20 space-y-1">
            <div className="text-[10px] font-bold text-cyan uppercase tracking-wider">
              Primary Role in AV Stack
            </div>
            <p className="text-xs text-text-primary leading-relaxed">
              {selectedSensor.primaryRole}
            </p>
          </div>

          {/* Strengths List */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 size={13} />
              <span>Key Sensor Strengths</span>
            </div>
            <ul className="space-y-1.5">
              {selectedSensor.keyStrengths.map((str, idx) => (
                <li key={idx} className="text-xs text-text-secondary leading-relaxed flex items-start gap-2 bg-surface-dark/70 p-2 rounded-lg border border-border-subtle/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Limitations List */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle size={13} />
              <span>Physical Limitations & Failure Modes</span>
            </div>
            <ul className="space-y-1.5">
              {selectedSensor.limitations.map((lim, idx) => (
                <li key={idx} className="text-xs text-text-secondary leading-relaxed flex items-start gap-2 bg-surface-dark/70 p-2 rounded-lg border border-border-subtle/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                  <span>{lim}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Disclaimer */}
          <div className="text-[11px] text-text-muted italic flex items-center gap-1.5 pt-2 border-t border-border-subtle/60">
            <Sparkles size={12} className="text-cyan flex-shrink-0" />
            <span>Sensor fusion architectures vary across autonomous vehicle manufacturers (Tesla Vision vs Waymo multi-sensor).</span>
          </div>
        </div>
      </div>
    </div>
  );
};
