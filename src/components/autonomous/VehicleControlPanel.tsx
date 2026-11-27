import React from 'react';
import {
  Sliders,
} from 'lucide-react';
import { ControlOutputs, DrivingMode } from '@/types/autonomous';
import { useAutonomousStore } from '@/stores/autonomousStore';

interface VehicleControlPanelProps {
  controlOutputs: ControlOutputs;
  drivingMode: DrivingMode;
  onSetManualControls: (throttle: number, brake: number, steer: number) => void;
}

export const VehicleControlPanel: React.FC<VehicleControlPanelProps> = ({
  controlOutputs,
  drivingMode,
  onSetManualControls,
}) => {
  const { manualThrottle, manualBrake, manualSteer, setManualControls } = useAutonomousStore();

  const handleThrottleChange = (val: number) => {
    setManualControls(val, 0, manualSteer);
    onSetManualControls(val, 0, manualSteer);
  };

  const handleBrakeChange = (val: number) => {
    setManualControls(0, val, manualSteer);
    onSetManualControls(0, val, manualSteer);
  };

  return (
    <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
        <div className="flex items-center gap-2">
          <Sliders size={18} className="text-cyan" />
          <h4 className="text-base font-bold text-text-primary">
            Vehicle Actuation & Kinematic Control
          </h4>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="text-text-muted">Gear:</span>
          <span className="text-cyan font-bold bg-cyan/10 px-2 py-0.5 rounded border border-cyan/20">
            {controlOutputs.gear}
          </span>
        </div>
      </div>

      {/* Primary Control Gauges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Steering Angle Meter */}
        <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-2 text-center">
          <div className="text-[10px] text-text-muted uppercase font-bold">
            Steering Angle ($\delta$)
          </div>
          <div className="text-2xl font-mono font-bold text-cyan">
            {controlOutputs.steeringAngleDeg > 0 ? `+${controlOutputs.steeringAngleDeg}°` : `${controlOutputs.steeringAngleDeg}°`}
          </div>
          <div className="w-full bg-surface-card h-2 rounded-full overflow-hidden">
            <div
              className="bg-cyan h-full transition-all duration-150"
              style={{
                width: `${Math.min(100, Math.abs(controlOutputs.steeringAngleDeg) * 2)}%`,
                marginLeft: controlOutputs.steeringAngleDeg < 0 ? '0' : '50%',
              }}
            />
          </div>
          <div className="flex justify-between text-[9px] text-text-muted font-mono">
            <span>-45° Left</span>
            <span>0°</span>
            <span>+45° Right</span>
          </div>
        </div>

        {/* Throttle / Accelerator Meter */}
        <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-2 text-center">
          <div className="text-[10px] text-text-muted uppercase font-bold">
            Accelerator Throttle
          </div>
          <div className="text-2xl font-mono font-bold text-emerald-400">
            {controlOutputs.throttlePct}%
          </div>
          <div className="w-full bg-surface-card h-2 rounded-full overflow-hidden">
            <div
              className="bg-emerald-400 h-full transition-all duration-150"
              style={{ width: `${controlOutputs.throttlePct}%` }}
            />
          </div>
          <div className="text-[9px] text-text-muted font-mono">
            Commanded Drive Torque
          </div>
        </div>

        {/* Hydraulic Brake Pressure Meter */}
        <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-2 text-center">
          <div className="text-[10px] text-text-muted uppercase font-bold">
            Hydraulic Brake Pressure
          </div>
          <div className="text-2xl font-mono font-bold text-red-400">
            {controlOutputs.brakePct}%
          </div>
          <div className="w-full bg-surface-card h-2 rounded-full overflow-hidden">
            <div
              className="bg-red-500 h-full transition-all duration-150"
              style={{ width: `${controlOutputs.brakePct}%` }}
            />
          </div>
          <div className="text-[9px] text-text-muted font-mono">
            Deceleration Force: ~{(controlOutputs.brakePct * 0.08).toFixed(1)} m/s²
          </div>
        </div>
      </div>

      {/* Manual Mode Input Overrides (Active when in Manual or Assisted Mode) */}
      {drivingMode !== 'autonomous' && (
        <div className="bg-surface-dark p-3.5 rounded-xl border border-cyan/30 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-cyan uppercase tracking-wider">
              {drivingMode.toUpperCase()} Mode Override Sliders
            </span>
            <span className="text-[10px] text-text-muted">Direct Throttle & Brake Injection</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-text-muted">
                <span>Manual Throttle</span>
                <span className="text-emerald-400 font-mono font-bold">
                  {Math.round(manualThrottle * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={manualThrottle}
                onChange={(e) => handleThrottleChange(parseFloat(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs text-text-muted">
                <span>Manual Brake</span>
                <span className="text-red-400 font-mono font-bold">
                  {Math.round(manualBrake * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={manualBrake}
                onChange={(e) => handleBrakeChange(parseFloat(e.target.value))}
                className="w-full accent-red-400 cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
