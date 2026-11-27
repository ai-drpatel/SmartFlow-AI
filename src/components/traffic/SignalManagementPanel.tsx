import React from 'react';
import {
  Timer,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { SignalManagementState } from '@/types/trafficIntelligence';
import { SimulationEngine } from '@/engine/SimulationEngine';

interface SignalManagementPanelProps {
  signalState: SignalManagementState;
  engine: SimulationEngine;
}

export const SignalManagementPanel: React.FC<SignalManagementPanelProps> = ({
  signalState,
  engine,
}) => {
  const isAdaptive = signalState.mode === 'adaptive';

  const handleToggleMode = (newMode: 'fixed' | 'adaptive') => {
    engine.setSignalMode(newMode);
  };

  return (
    <div className="bg-glass-card rounded-2xl p-5 border border-border-subtle shadow-xl space-y-4">
      {/* Header with Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border-subtle/70">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan/10 flex items-center justify-center text-cyan">
            <Timer size={18} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-text-primary">
              Signal Phase & Timing Management
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Live signal state machine controlling intersection clearance and green splits.
            </p>
          </div>
        </div>

        {/* Mode Switcher Pill */}
        <div className="flex items-center gap-1 bg-surface-dark p-1 rounded-xl border border-border-subtle">
          <button
            onClick={() => handleToggleMode('fixed')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              !isAdaptive
                ? 'bg-surface-card text-text-primary shadow-sm border border-border-subtle'
                : 'text-text-muted hover:text-text-secondary'
            }`}
          >
            <Clock size={13} /> Fixed-Time (20s)
          </button>
          <button
            onClick={() => handleToggleMode('adaptive')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              isAdaptive
                ? 'bg-cyan text-background shadow-glow-cyan-sm'
                : 'text-text-muted hover:text-text-secondary'
            }`}
          >
            <Sparkles size={13} /> Adaptive AI Optimization
          </button>
        </div>
      </div>

      {/* Main Grid: Phase Status + Big Countdown + Next Phase */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        {/* Active Phase Card */}
        <div className="bg-surface-dark/80 p-4 rounded-xl border border-border-subtle space-y-2">
          <span className="text-[10px] uppercase font-bold text-text-muted tracking-wider block">
            Current Signal Phase
          </span>
          <div className="flex items-center gap-2">
            <span
              className={`w-3.5 h-3.5 rounded-full ${
                signalState.currentSignal === 'green'
                  ? 'bg-traffic-green shadow-[0_0_10px_#22C55E]'
                  : signalState.currentSignal === 'yellow'
                  ? 'bg-traffic-amber shadow-[0_0_10px_#F59E0B]'
                  : 'bg-traffic-red shadow-[0_0_10px_#EF4444]'
              }`}
            />
            <span className="font-bold text-sm text-text-primary">
              {signalState.corridor === 'north_south'
                ? 'North-South Corridor'
                : signalState.corridor === 'east_west'
                ? 'East-West Corridor'
                : 'Emergency Priority Preemption'}
            </span>
          </div>

          <div className="text-xs text-text-muted font-mono">
            Phase Code: <span className="text-cyan font-bold">{signalState.currentPhase}</span>
          </div>
        </div>

        {/* Center: Big Digital Countdown Timer */}
        <div className="bg-surface-dark/80 p-4 rounded-xl border border-border-subtle flex flex-col items-center justify-center text-center">
          <span className="text-[10px] uppercase font-bold text-text-muted tracking-wider">
            Remaining In Phase
          </span>
          <div className="text-4xl font-extrabold font-mono text-cyan my-0.5">
            {signalState.countdownSec}
            <span className="text-base text-text-muted font-normal ml-1">s</span>
          </div>
          <span className="text-[11px] text-text-secondary">
            Allocated Green: {signalState.allocatedGreenSec}s
          </span>
        </div>

        {/* Right: Next Scheduled Transition */}
        <div className="bg-surface-dark/80 p-4 rounded-xl border border-border-subtle space-y-2">
          <span className="text-[10px] uppercase font-bold text-text-muted tracking-wider block">
            Next Scheduled Transition
          </span>
          <div className="flex items-start gap-2 text-xs font-semibold text-text-primary">
            <ArrowRight size={15} className="text-cyan flex-shrink-0 mt-0.5" />
            <span>{signalState.nextScheduledPhase}</span>
          </div>
          <p className="text-[11px] text-text-muted leading-relaxed">
            Safe clearance guaranteed via 3s Yellow and 2s All-Red inter-phase safety interval.
          </p>
        </div>
      </div>

      {/* Safety Matrix Bounds Bar */}
      <div className="bg-surface-dark/50 p-3 rounded-xl border border-border-subtle flex flex-wrap items-center justify-between text-xs gap-3">
        <div className="flex items-center gap-2 text-emerald-400">
          <ShieldCheck size={15} />
          <span className="font-medium">Phase Conflict Matrix: 100% Conflict-Free Movement</span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-text-muted text-[11px]">
          <span>Min Green: <b className="text-text-secondary font-mono">{signalState.minGreenSec}s</b></span>
          <span>Max Green: <b className="text-text-secondary font-mono">{signalState.maxGreenSec}s</b></span>
          <span>Yellow: <b className="text-text-secondary font-mono">{signalState.yellowDurationSec}s</b></span>
          <span>All-Red: <b className="text-text-secondary font-mono">{signalState.allRedDurationSec}s</b></span>
        </div>
      </div>
    </div>
  );
};
