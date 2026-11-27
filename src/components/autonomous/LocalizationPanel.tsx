import React from 'react';
import {
  Compass,
} from 'lucide-react';
import { AutonomousVehicleTelemetry } from '@/types/autonomous';

interface LocalizationPanelProps {
  telemetry: AutonomousVehicleTelemetry | null;
}

export const LocalizationPanel: React.FC<LocalizationPanelProps> = ({ telemetry }) => {
  const xM = telemetry ? (telemetry.pos.x * 0.04).toFixed(1) : '0.0';
  const yM = telemetry ? (telemetry.pos.y * 0.04).toFixed(1) : '0.0';
  const heading = telemetry ? telemetry.headingDeg : 0;

  return (
    <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
        <div className="flex items-center gap-2">
          <Compass size={18} className="text-cyan" />
          <h4 className="text-base font-bold text-text-primary">
            Localization & Environment Mapping
          </h4>
        </div>
        <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          RTK GNSS + IMU Fusion (±2cm)
        </span>
      </div>

      {/* Coordinate & Heading Telemetry Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Local Coordinates</div>
          <div className="text-sm font-bold text-cyan font-mono mt-0.5">
            X: {xM}m, Y: {yM}m
          </div>
        </div>

        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Heading Angle ($\theta$)</div>
          <div className="text-sm font-bold text-text-primary font-mono mt-0.5">
            {heading}°
          </div>
        </div>

        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Dist to Waypoint</div>
          <div className="text-sm font-bold text-emerald-400 font-mono mt-0.5">
            {telemetry ? telemetry.distToNextWaypoint : 0} m
          </div>
        </div>

        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">HDOP GNSS Precision</div>
          <div className="text-sm font-bold text-text-primary font-mono mt-0.5">
            0.85 (Optimal)
          </div>
        </div>
      </div>

      {/* Sensor Fusion Localization Architecture */}
      <div className="bg-surface-dark rounded-xl p-3.5 border border-border-subtle space-y-2">
        <div className="text-xs font-bold text-text-muted uppercase tracking-wider">
          Multi-Sensor Localization Stack
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div className="bg-surface-card p-2 rounded-lg border border-border-subtle/50 space-y-0.5">
            <span className="font-bold text-cyan text-[11px] block">GNSS / GPS + RTK</span>
            <p className="text-[10px] text-text-secondary leading-snug">
              Absolute global geodetic coordinate referencing via satellite carrier phase tracking.
            </p>
          </div>
          <div className="bg-surface-card p-2 rounded-lg border border-border-subtle/50 space-y-0.5">
            <span className="font-bold text-purple-400 text-[11px] block">6-DoF IMU & Odometry</span>
            <p className="text-[10px] text-text-secondary leading-snug">
              High-rate 100 Hz dead reckoning bridging satellite outages through tunnels and urban canyons.
            </p>
          </div>
          <div className="bg-surface-card p-2 rounded-lg border border-border-subtle/50 space-y-0.5">
            <span className="font-bold text-emerald-400 text-[11px] block">LiDAR / HD-Map Matching</span>
            <p className="text-[10px] text-text-secondary leading-snug">
              Iterative Closest Point (ICP) scan registration aligning curb geometry to centimeter HD maps.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
