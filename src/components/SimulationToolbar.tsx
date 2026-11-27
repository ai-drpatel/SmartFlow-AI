import React from 'react';
import { Play, Pause, RotateCcw, Gauge } from 'lucide-react';
import { useSimulationStore } from '@/stores/simulationStore';
import ControlButton from '@/components/ControlButton';
import StatusBadge from '@/components/StatusBadge';
import type { StatusVariant } from '@/types';

const statusMap: Record<string, { variant: StatusVariant; label: string; pulse: boolean }> = {
  idle: { variant: 'neutral', label: 'Ready', pulse: false },
  running: { variant: 'success', label: 'Running', pulse: true },
  paused: { variant: 'warning', label: 'Paused', pulse: false },
  stopped: { variant: 'error', label: 'Stopped', pulse: false },
};

const speeds = [1, 2, 4];

const SimulationToolbar: React.FC = () => {
  const { status, speed, start, pause, reset, setSpeed } = useSimulationStore();
  const badge = statusMap[status];

  return (
    <div className="bg-glass-card rounded-xl p-4 flex flex-wrap items-center gap-3 justify-between">
      {/* Controls */}
      <div className="flex items-center gap-2">
        {status === 'running' ? (
          <ControlButton label="Pause" icon={Pause} onClick={pause} variant="secondary" />
        ) : (
          <ControlButton label="Start" icon={Play} onClick={start} variant="primary" />
        )}
        <ControlButton
          label="Reset"
          icon={RotateCcw}
          onClick={reset}
          variant="danger"
          disabled={status === 'idle'}
        />
      </div>

      {/* Status */}
      <StatusBadge label={badge.label} variant={badge.variant} pulse={badge.pulse} />

      {/* Speed Control */}
      <div className="flex items-center gap-2">
        <Gauge size={16} className="text-text-muted" />
        <span className="text-xs text-text-secondary mr-1">Speed</span>
        {speeds.map((s) => (
          <button
            key={s}
            onClick={() => setSpeed(s)}
            className={`text-xs px-2.5 py-1 rounded-md font-mono font-medium transition-colors ${
              speed === s
                ? 'bg-cyan/20 text-cyan border border-cyan/30'
                : 'bg-surface-dark text-text-muted hover:text-text-secondary border border-border-subtle'
            }`}
          >
            {s}x
          </button>
        ))}
      </div>
    </div>
  );
};

export default SimulationToolbar;
