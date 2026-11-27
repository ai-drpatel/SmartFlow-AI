import React, { useState } from 'react';
import {
  Eye,
} from 'lucide-react';
import { PerceivedEntity } from '@/types/autonomous';

interface PerceptionPanelProps {
  perceptions: PerceivedEntity[];
}

export const PerceptionPanel: React.FC<PerceptionPanelProps> = ({ perceptions }) => {
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);

  const selectedEntity = perceptions.find((p) => p.id === selectedEntityId) || perceptions[0];

  return (
    <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
        <div className="flex items-center gap-2">
          <Eye size={18} className="text-cyan" />
          <h4 className="text-base font-bold text-text-primary">
            Vehicle Perception & Tracking Stream
          </h4>
        </div>
        <span className="text-xs text-text-muted">
          Active Trackers: <span className="text-cyan font-bold">{perceptions.length}</span>
        </span>
      </div>

      {/* Grid: Entity List on left, Selected Object Inspector on right */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Left List (7 cols) */}
        <div className="md:col-span-7 space-y-2 max-h-56 overflow-y-auto pr-1">
          {perceptions.length === 0 ? (
            <div className="text-xs text-text-muted text-center py-6">
              Sensor horizon clear. No nearby road users within 12.8m radius.
            </div>
          ) : (
            perceptions.map((entity) => {
              const isSelected = entity.id === selectedEntity?.id;
              return (
                <button
                  key={entity.id}
                  onClick={() => setSelectedEntityId(entity.id)}
                  className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between text-xs transition-all ${
                    isSelected
                      ? 'bg-cyan/15 border-cyan text-text-primary shadow-[0_0_12px_rgba(0,217,255,0.2)]'
                      : 'bg-surface-dark border-border-subtle text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        entity.riskLevel === 'critical'
                          ? 'bg-red-400 animate-pulse'
                          : entity.riskLevel === 'caution'
                          ? 'bg-amber-400'
                          : 'bg-emerald-400'
                      }`}
                    />
                    <span className="font-mono font-bold">{entity.id.slice(0, 10)}</span>
                    <span className="text-text-muted uppercase text-[10px] bg-surface-card px-1.5 py-0.5 rounded">
                      {entity.subType}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 font-mono">
                    <span className="text-cyan font-semibold">{entity.relDistanceMeters}m</span>
                    <span className="text-text-muted">{Math.round(entity.confidence * 100)}%</span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right Inspector (5 cols) */}
        <div className="md:col-span-5 bg-surface-dark rounded-xl p-3.5 border border-border-subtle space-y-2.5">
          <div className="text-xs font-bold text-cyan uppercase tracking-wider">
            Target Tracking Telemetry
          </div>

          {selectedEntity ? (
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-text-muted">Entity Class:</span>
                <span className="text-text-primary font-bold uppercase">{selectedEntity.subType}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-muted">Relative Distance:</span>
                <span className="text-cyan font-mono font-bold">{selectedEntity.relDistanceMeters} meters</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-muted">Relative Velocity:</span>
                <span className="text-text-primary font-mono">{selectedEntity.relSpeedKmh} km/h</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-muted">Bearing Angle:</span>
                <span className="text-text-primary font-mono">{selectedEntity.angleDeg}°</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-muted">Perception Confidence:</span>
                <span className="text-emerald-400 font-mono font-bold">
                  {(selectedEntity.confidence * 100).toFixed(1)}%
                </span>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-border-subtle/50">
                <span className="text-text-muted">Collision Risk:</span>
                <span
                  className={`font-bold uppercase ${
                    selectedEntity.riskLevel === 'critical'
                      ? 'text-red-400'
                      : selectedEntity.riskLevel === 'caution'
                      ? 'text-amber-400'
                      : 'text-emerald-400'
                  }`}
                >
                  {selectedEntity.riskLevel}
                </span>
              </div>
            </div>
          ) : (
            <div className="text-xs text-text-muted">Select an entity to inspect telemetry.</div>
          )}
        </div>
      </div>
    </div>
  );
};
