import React from 'react';
import {
  GitFork,
} from 'lucide-react';
import { PathPlanningState } from '@/types/autonomous';
import { TurnType } from '@/types/simulation';

interface PathPlanningPanelProps {
  pathPlanning: PathPlanningState | null;
  selectedTurn: TurnType;
  onSelectTurn: (turn: TurnType) => void;
}

export const PathPlanningPanel: React.FC<PathPlanningPanelProps> = ({
  pathPlanning,
  selectedTurn,
  onSelectTurn,
}) => {
  return (
    <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
        <div className="flex items-center gap-2">
          <GitFork size={18} className="text-cyan" />
          <h4 className="text-base font-bold text-text-primary">
            Path Planning & Trajectory Generation
          </h4>
        </div>
        <span className="text-xs font-mono text-cyan">
          Active Maneuver: <span className="uppercase font-bold">{selectedTurn}</span>
        </span>
      </div>

      {/* Maneuver Selector Buttons */}
      <div className="grid grid-cols-3 gap-2">
        {(
          [
            { id: 'left', label: 'Turn Left', lane: 'Lane 0 (Outer)' },
            { id: 'straight', label: 'Go Straight', lane: 'Lane 1 (Middle)' },
            { id: 'right', label: 'Turn Right', lane: 'Lane 2 (Inner)' },
          ] as { id: TurnType; label: string; lane: string }[]
        ).map((m) => {
          const isActive = selectedTurn === m.id;
          return (
            <button
              key={m.id}
              onClick={() => onSelectTurn(m.id)}
              className={`p-2.5 rounded-xl border text-center transition-all ${
                isActive
                  ? 'bg-cyan/20 border-cyan text-text-primary font-bold shadow-[0_0_12px_rgba(0,217,255,0.25)] ring-1 ring-cyan/50'
                  : 'bg-surface-dark border-border-subtle text-text-secondary hover:text-text-primary'
              }`}
            >
              <div className="text-xs font-bold">{m.label}</div>
              <div className="text-[10px] text-text-muted mt-0.5">{m.lane}</div>
            </button>
          );
        })}
      </div>

      {/* Waypoint Telemetry Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Waypoints</div>
          <div className="text-sm font-bold text-cyan font-mono mt-0.5">
            {pathPlanning ? pathPlanning.currentWaypointIdx : 0} / {pathPlanning ? pathPlanning.totalWaypoints : 0}
          </div>
        </div>

        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Planned Path</div>
          <div className="text-sm font-bold text-text-primary font-mono mt-0.5">
            {pathPlanning ? pathPlanning.plannedPathLength : 0} m
          </div>
        </div>

        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Remaining Distance</div>
          <div className="text-sm font-bold text-emerald-400 font-mono mt-0.5">
            {pathPlanning ? pathPlanning.remainingDistance : 0} m
          </div>
        </div>

        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Path Feasibility</div>
          <div className="text-sm font-bold mt-0.5">
            {pathPlanning?.hasObstacleOnPath ? (
              <span className="text-red-400">OBSTACLE DETOUR</span>
            ) : (
              <span className="text-emerald-400">CLEAR (FEASIBLE)</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
