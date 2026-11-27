import React from 'react';
import {
  Car,
  Play,
  Pause,
  RotateCcw,
  Crosshair,
} from 'lucide-react';
import { useAutonomousStore } from '@/stores/autonomousStore';
import { DrivingMode } from '@/types/autonomous';
import { SimulationEngine } from '@/engine/SimulationEngine';
import { Vehicle } from '@/types/simulation';

interface AutonomousHeaderProps {
  engine: SimulationEngine;
  vehicles: Vehicle[];
  selectedVehicleId: string | null;
  onSelectVehicle: (id: string) => void;
  onSpawnVehicle: (type: 'car' | 'bus' | 'emergency') => void;
  onReset: () => void;
}

export const AutonomousHeader: React.FC<AutonomousHeaderProps> = ({
  engine,
  vehicles,
  selectedVehicleId,
  onSelectVehicle,
  onSpawnVehicle,
  onReset,
}) => {
  const { drivingMode, setDrivingMode } = useAutonomousStore();
  const isRunning = engine.isEngineRunning();

  const handleTogglePlay = () => {
    if (isRunning) {
      engine.pause();
    } else {
      engine.start();
    }
  };

  return (
    <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-5">
      {/* Top Banner Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 text-primary shadow-[0_0_15px_rgba(71,112,254,0.2)]">
            <Car size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl md:text-2xl font-bold text-text-primary tracking-tight">
                Autonomous Vehicle Intelligence
              </h2>
              <span className="text-[11px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-cyan/10 text-cyan border border-cyan/25">
                Level 4 ADS Simulator
              </span>
            </div>
            <p className="text-xs sm:text-sm text-text-secondary mt-1">
              Explore how self-driving vehicles perceive surroundings, predict road-user behavior, plan collision-free paths, and govern motion.
            </p>
          </div>
        </div>

        {/* Global Simulation Engine Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleTogglePlay}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              isRunning
                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40 hover:bg-amber-500/30'
                : 'bg-emerald-500 text-surface-dark font-black hover:bg-emerald-400 shadow-[0_0_12px_rgba(34,197,94,0.3)]'
            }`}
          >
            {isRunning ? <Pause size={14} /> : <Play size={14} />}
            <span>{isRunning ? 'Pause Sim' : 'Start Sim'}</span>
          </button>

          <button
            onClick={onReset}
            className="px-3 py-2 rounded-xl border border-border-subtle bg-surface-dark hover:bg-surface-dark/80 text-text-secondary hover:text-text-primary text-xs flex items-center gap-1.5 transition-colors"
            title="Reset telemetry and autonomous routes"
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Mode Selector & Ego Vehicle Bar */}
      <div className="pt-4 border-t border-border-subtle/60 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        {/* Driving Mode Buttons (6 cols) */}
        <div className="md:col-span-6 flex items-center gap-2 bg-surface-dark p-1.5 rounded-xl border border-border-subtle">
          {(
            [
              { id: 'manual', label: 'Manual Mode', desc: 'Driver Overrides' },
              { id: 'assisted', label: 'Assisted Mode', desc: 'ADAS Warnings' },
              { id: 'autonomous', label: 'Autonomous Mode', desc: 'Full ADS Planning' },
            ] as { id: DrivingMode; label: string; desc: string }[]
          ).map((m) => {
            const isActive = drivingMode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setDrivingMode(m.id)}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs transition-all text-center ${
                  isActive
                    ? m.id === 'autonomous'
                      ? 'bg-cyan text-surface-dark font-black shadow-[0_0_12px_rgba(0,217,255,0.3)]'
                      : m.id === 'assisted'
                      ? 'bg-amber-500 text-surface-dark font-black shadow-[0_0_12px_rgba(245,158,11,0.3)]'
                      : 'bg-primary text-white font-bold'
                    : 'text-text-muted hover:text-text-primary hover:bg-surface-card'
                }`}
              >
                <div className="font-bold leading-tight">{m.label}</div>
              </button>
            );
          })}
        </div>

        {/* Ego Vehicle Picker (4 cols) */}
        <div className="md:col-span-4 flex items-center gap-2 bg-surface-dark p-2 rounded-xl border border-border-subtle text-xs">
          <Crosshair size={14} className="text-cyan flex-shrink-0" />
          <span className="text-text-muted">Ego Target:</span>
          <select
            value={selectedVehicleId || ''}
            onChange={(e) => onSelectVehicle(e.target.value)}
            className="bg-transparent text-text-primary font-mono font-bold focus:outline-none cursor-pointer flex-1 truncate"
          >
            {vehicles.map((v) => (
              <option key={v.id} value={v.id} className="bg-surface-card text-text-primary">
                {v.id} ({v.type.toUpperCase()} - {v.approach.toUpperCase()})
              </option>
            ))}
          </select>
        </div>

        {/* Quick Spawn Buttons (2 cols) */}
        <div className="md:col-span-2 flex items-center gap-1.5 justify-end">
          <button
            onClick={() => onSpawnVehicle('car')}
            className="px-2.5 py-2 rounded-xl bg-surface-dark hover:bg-surface-card border border-border-subtle text-[11px] font-medium text-cyan transition-colors"
            title="Spawn new autonomous test car"
          >
            + Spawn Car
          </button>
          <button
            onClick={() => onSpawnVehicle('emergency')}
            className="px-2.5 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-[11px] font-bold text-red-400 transition-colors"
            title="Trigger emergency vehicle preemption"
          >
            Ambulance
          </button>
        </div>
      </div>
    </div>
  );
};
