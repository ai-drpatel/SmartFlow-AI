import React from 'react';
import {
  FlaskConical,
  ExternalLink,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLabStore } from '@/stores/labStore';
import { useSimulationStore } from '@/stores/simulationStore';
import { useDetectionStore } from '@/stores/detectionStore';
import { LAB_MODULES } from '@/data/lab/labModules';

export const LabOverview: React.FC = () => {
  const { activeModuleId, completedModules } = useLabStore();
  const simStatus = useSimulationStore((s) => s.status);
  const vehicleCount = useSimulationStore((s) => s.vehicleCount);
  const pedestrianCount = useSimulationStore((s) => s.pedestrianCount);
  const detectionMode = useDetectionStore((s) => s.mode);

  const activeMeta = LAB_MODULES.find((m) => m.id === activeModuleId) || LAB_MODULES[0];

  return (
    <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-5">
      {/* Top Banner Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-cyan/10 border border-cyan/20 flex items-center justify-center flex-shrink-0 text-cyan shadow-[0_0_15px_rgba(0,217,255,0.15)]">
            <FlaskConical size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg md:text-xl font-bold text-text-primary tracking-tight">
                Deep Learning Laboratory
              </h2>
              <span className="text-[11px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-cyan/10 text-cyan border border-cyan/25">
                Educational Engine
              </span>
            </div>
            <p className="text-xs sm:text-sm text-text-secondary mt-1">
              Explore how AI perceives, understands, and makes decisions in intelligent transportation systems.
            </p>
          </div>
        </div>

        {/* Real-Time Shared System Connection Badge */}
        <div className="flex items-center gap-2.5 bg-surface-dark/90 px-3.5 py-2 rounded-xl border border-border-subtle text-xs">
          <div className="flex items-center gap-2">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                simStatus === 'running'
                  ? 'bg-emerald-400 animate-pulse shadow-[0_0_8px_#22c55e]'
                  : 'bg-amber-400'
              }`}
            />
            <span className="text-text-muted font-medium">Shared Simulation:</span>
          </div>
          <span className="font-semibold text-text-primary">
            {simStatus === 'running' ? (
              <span className="text-emerald-400">
                Active ({vehicleCount} veh, {pedestrianCount} ped)
              </span>
            ) : (
              <span className="text-text-secondary capitalize">{simStatus}</span>
            )}
          </span>
          <span className="text-border-subtle">|</span>
          <span className="text-text-muted">Perception:</span>
          <span className="text-cyan font-medium capitalize">{detectionMode}</span>
        </div>
      </div>

      {/* Metrics & Context Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-border-subtle/60">
        <div className="bg-surface-dark/60 rounded-xl p-3 border border-border-subtle/50">
          <div className="text-[11px] text-text-muted uppercase tracking-wider font-semibold">
            Interactive Modules
          </div>
          <div className="text-lg font-bold text-text-primary mt-0.5 flex items-baseline gap-1.5">
            <span>{LAB_MODULES.length}</span>
            <span className="text-xs font-normal text-text-secondary">Curriculum Topics</span>
          </div>
        </div>

        <div className="bg-surface-dark/60 rounded-xl p-3 border border-border-subtle/50">
          <div className="text-[11px] text-text-muted uppercase tracking-wider font-semibold">
            Concepts Covered
          </div>
          <div className="text-lg font-bold text-cyan mt-0.5 flex items-baseline gap-1.5">
            <span>36+</span>
            <span className="text-xs font-normal text-text-secondary">CV & ML Principles</span>
          </div>
        </div>

        <div className="bg-surface-dark/60 rounded-xl p-3 border border-border-subtle/50">
          <div className="text-[11px] text-text-muted uppercase tracking-wider font-semibold">
            Progress Tracked
          </div>
          <div className="text-lg font-bold text-emerald-400 mt-0.5 flex items-baseline gap-1.5">
            <span>{completedModules.length} / {LAB_MODULES.length}</span>
            <span className="text-xs font-normal text-text-secondary">
              ({Math.round((completedModules.length / LAB_MODULES.length) * 100)}%)
            </span>
          </div>
        </div>

        <div className="bg-surface-dark/60 rounded-xl p-3 border border-border-subtle/50 flex flex-col justify-between">
          <div className="text-[11px] text-text-muted uppercase tracking-wider font-semibold">
            Active Module Link
          </div>
          {activeMeta.relatedRoute ? (
            <Link
              to={activeMeta.relatedRoute}
              className="text-xs font-semibold text-cyan hover:text-cyan-300 flex items-center gap-1 transition-colors mt-0.5 truncate"
            >
              <span>{activeMeta.relatedRouteLabel}</span>
              <ExternalLink size={12} className="flex-shrink-0" />
            </Link>
          ) : (
            <span className="text-xs text-text-muted">Standard Lab Session</span>
          )}
        </div>
      </div>
    </div>
  );
};
