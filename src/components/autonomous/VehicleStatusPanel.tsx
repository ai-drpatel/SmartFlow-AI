import React from 'react';
import {
  Gauge,
} from 'lucide-react';
import { AutonomousVehicleTelemetry } from '@/types/autonomous';

interface VehicleStatusPanelProps {
  telemetry: AutonomousVehicleTelemetry | null;
}

export const VehicleStatusPanel: React.FC<VehicleStatusPanelProps> = ({ telemetry }) => {
  if (!telemetry) {
    return (
      <div className="bg-glass-card rounded-2xl p-5 border border-border-subtle text-center text-text-muted text-xs">
        No active vehicle telemetry available.
      </div>
    );
  }

  return (
    <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
        <div className="flex items-center gap-2">
          <Gauge size={18} className="text-cyan" />
          <h4 className="text-base font-bold text-text-primary">
            Vehicle Telemetry & State
          </h4>
        </div>
        <span
          className={`text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
            telemetry.drivingState === 'EMERGENCY_YIELD' || telemetry.drivingState === 'OBSTACLE_AVOIDANCE'
              ? 'bg-red-500/20 text-red-400 border border-red-500/30'
              : telemetry.drivingState === 'WAITING_FOR_SIGNAL' || telemetry.drivingState === 'WAITING_FOR_PEDESTRIAN'
              ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
              : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
          }`}
        >
          {telemetry.drivingState}
        </span>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Speed</div>
          <div className="text-lg font-bold text-cyan font-mono mt-0.5">
            {telemetry.speedKmh}{' '}
            <span className="text-[10px] text-text-muted font-normal">km/h</span>
          </div>
        </div>

        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Target Speed</div>
          <div className="text-lg font-bold text-text-primary font-mono mt-0.5">
            {telemetry.targetSpeedKmh}{' '}
            <span className="text-[10px] text-text-muted font-normal">km/h</span>
          </div>
        </div>

        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Direction / Turn</div>
          <div className="text-xs font-bold text-text-primary mt-1 capitalize">
            {telemetry.approach} → {telemetry.selectedTurn}
          </div>
        </div>

        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Assigned Lane</div>
          <div className="text-xs font-bold text-text-primary mt-1">
            Lane {telemetry.currentLane}{' '}
            <span className="text-[10px] text-text-muted">
              ({telemetry.currentLane === 0 ? 'Outer' : telemetry.currentLane === 2 ? 'Inner' : 'Middle'})
            </span>
          </div>
        </div>

        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Lead Vehicle</div>
          <div className="text-base font-bold font-mono mt-0.5">
            {telemetry.distToLeadVehicle !== null ? (
              <span className={telemetry.distToLeadVehicle < 5 ? 'text-red-400' : 'text-emerald-400'}>
                {telemetry.distToLeadVehicle} m
              </span>
            ) : (
              <span className="text-text-muted text-xs font-normal">Clear (&gt;15m)</span>
            )}
          </div>
        </div>

        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Stop Line Buffer</div>
          <div className="text-base font-bold font-mono mt-0.5">
            {telemetry.inIntersection ? (
              <span className="text-cyan text-xs">Inside Box</span>
            ) : (
              <span className="text-amber-400">{telemetry.distToStopLine} m</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
