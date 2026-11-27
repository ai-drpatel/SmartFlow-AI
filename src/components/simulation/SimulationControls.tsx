import React, { useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Gauge,
  Car,
  Bus,
  Truck,
  Bike,
  Siren,
  Users,
  Sparkles,
  Clock,
  Layers,
} from 'lucide-react';
import { SimulationEngine } from '@/engine/SimulationEngine';
import { SimStats, TrafficLevel, VehicleType } from '@/types/simulation';

interface SimulationControlsProps {
  engine: SimulationEngine;
  stats: SimStats;
}

const speeds = [0.5, 1, 2, 4];
const densities: { level: TrafficLevel; label: string }[] = [
  { level: 'low', label: 'Low Traffic' },
  { level: 'medium', label: 'Medium Traffic' },
  { level: 'high', label: 'High Traffic' },
];

export const SimulationControls: React.FC<SimulationControlsProps> = ({ engine, stats }) => {
  const [currentSpeed, setCurrentSpeed] = useState(1);
  const [selectedDensity, setSelectedDensity] = useState<TrafficLevel>('medium');
  const [pedestriansEnabled, setPedestriansEnabled] = useState(true);

  const isRunning = engine.isEngineRunning();
  const isPaused = engine.isEnginePaused();

  const handleStartPause = () => {
    if (!isRunning && !isPaused) {
      engine.start();
    } else if (isRunning && !isPaused) {
      engine.pause();
    } else if (isPaused) {
      engine.resume();
    }
  };

  const handleReset = () => {
    engine.reset();
  };

  const handleSpeedChange = (s: number) => {
    setCurrentSpeed(s);
    engine.setSpeed(s);
  };

  const handleDensityChange = (d: TrafficLevel) => {
    setSelectedDensity(d);
    engine.setTrafficDensity(d);
  };

  const handleSignalModeToggle = (mode: 'fixed' | 'adaptive') => {
    engine.setSignalMode(mode);
  };

  const handlePedestrianToggle = () => {
    const next = !pedestriansEnabled;
    setPedestriansEnabled(next);
    engine.setPedestriansEnabled(next);
  };

  const handleSpawnVehicle = (type: VehicleType) => {
    engine.spawnVehicle(type);
  };

  const handleSpawnEmergency = () => {
    engine.spawnEmergency();
  };

  return (
    <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle shadow-xl space-y-4">
      {/* Top Bar: Playback Controls + Speed + Signal Mode */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border-subtle/70">
        {/* Play / Pause / Reset Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleStartPause}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-md ${
              isRunning
                ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 border border-amber-500/30'
                : 'bg-primary hover:bg-primary-hover text-white shadow-glow-blue'
            }`}
          >
            {isRunning ? (
              <>
                <Pause size={16} /> Pause
              </>
            ) : isPaused ? (
              <>
                <Play size={16} /> Resume
              </>
            ) : (
              <>
                <Play size={16} /> Start Sim
              </>
            )}
          </button>

          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium bg-surface-dark hover:bg-surface-card-hover text-text-secondary hover:text-traffic-red border border-border-subtle transition-colors"
            title="Reset Simulation"
          >
            <RotateCcw size={15} /> Reset
          </button>
        </div>

        {/* Speed Multipliers */}
        <div className="flex items-center gap-1.5 bg-surface-dark/90 px-2 py-1.5 rounded-xl border border-border-subtle">
          <Gauge size={14} className="text-text-muted ml-1 mr-0.5" />
          <span className="text-xs text-text-muted mr-1 hidden sm:inline">Speed:</span>
          {speeds.map((s) => (
            <button
              key={s}
              onClick={() => handleSpeedChange(s)}
              className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-lg transition-all ${
                currentSpeed === s
                  ? 'bg-cyan text-background shadow-glow-cyan-sm'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-card'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>

        {/* Signal Mode Toggle */}
        <div className="flex items-center gap-1 bg-surface-dark/90 p-1 rounded-xl border border-border-subtle">
          <button
            onClick={() => handleSignalModeToggle('fixed')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              stats.mode === 'fixed'
                ? 'bg-surface-card text-text-primary shadow-sm border border-border-subtle'
                : 'text-text-muted hover:text-text-secondary'
            }`}
          >
            <Clock size={13} /> Fixed-Time
          </button>
          <button
            onClick={() => handleSignalModeToggle('adaptive')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              stats.mode === 'adaptive'
                ? 'bg-cyan/15 text-cyan border border-cyan/40 shadow-glow-cyan-sm'
                : 'text-text-muted hover:text-text-secondary'
            }`}
          >
            <Sparkles size={13} className="text-cyan" /> Adaptive AI
          </button>
        </div>

        {/* Pedestrians Toggle */}
        <button
          onClick={handlePedestrianToggle}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
            pedestriansEnabled
              ? 'bg-traffic-green/10 text-traffic-green border-traffic-green/30'
              : 'bg-surface-dark text-text-muted border-border-subtle'
          }`}
        >
          <Users size={14} />
          Pedestrians: {pedestriansEnabled ? 'ON' : 'OFF'}
        </button>
      </div>

      {/* Bottom Bar: Traffic Density Selection + Vehicle Spawners + Emergency Mode */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Traffic Density Radio Group */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-text-muted flex items-center gap-1">
            <Layers size={13} /> Density:
          </span>
          <div className="flex items-center gap-1 bg-surface-dark/80 p-1 rounded-xl border border-border-subtle">
            {densities.map((d) => (
              <button
                key={d.level}
                onClick={() => handleDensityChange(d.level)}
                className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-all ${
                  selectedDensity === d.level
                    ? 'bg-primary/20 text-primary-light border border-primary/30'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Manual Vehicle Spawners */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-text-muted mr-1 hidden lg:inline">Spawn:</span>

          <button
            onClick={() => handleSpawnVehicle('car')}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-surface-dark hover:bg-surface-card-hover text-text-primary border border-border-subtle transition-colors"
          >
            <Car size={13} className="text-blue-400" /> + Car
          </button>

          <button
            onClick={() => handleSpawnVehicle('bus')}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-surface-dark hover:bg-surface-card-hover text-text-primary border border-border-subtle transition-colors"
          >
            <Bus size={13} className="text-amber-400" /> + Bus
          </button>

          <button
            onClick={() => handleSpawnVehicle('truck')}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-surface-dark hover:bg-surface-card-hover text-text-primary border border-border-subtle transition-colors"
          >
            <Truck size={13} className="text-purple-400" /> + Truck
          </button>

          <button
            onClick={() => handleSpawnVehicle('motorcycle')}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-surface-dark hover:bg-surface-card-hover text-text-primary border border-border-subtle transition-colors"
          >
            <Bike size={13} className="text-emerald-400" /> + Bike
          </button>

          <button
            onClick={() => handleSpawnVehicle('autorickshaw')}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-surface-dark hover:bg-surface-card-hover text-text-primary border border-border-subtle transition-colors"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block" /> + Auto
          </button>

          {/* Emergency Vehicle Priority Button */}
          <button
            onClick={handleSpawnEmergency}
            disabled={stats.emergencyActive}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-md ${
              stats.emergencyActive
                ? 'bg-red-500/20 text-red-300 border border-red-500/40 cursor-not-allowed opacity-80'
                : 'bg-red-600 hover:bg-red-500 text-white shadow-glow-red'
            }`}
          >
            <Siren size={14} className={stats.emergencyActive ? 'animate-spin' : ''} />
            {stats.emergencyActive ? 'Priority Active' : 'Ambulance Priority'}
          </button>
        </div>
      </div>
    </div>
  );
};
