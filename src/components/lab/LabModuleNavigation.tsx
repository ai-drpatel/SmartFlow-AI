import React from 'react';
import {
  Layers,
  Zap,
  Crosshair,
  Spline,
  UserCheck,
  Octagon,
  Radio,
  Cpu,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { useLabStore } from '@/stores/labStore';
import { LAB_MODULES } from '@/data/lab/labModules';
import { LabModuleId } from '@/types/lab';

const ICON_MAP: Record<string, React.ElementType> = {
  Layers,
  Zap,
  Crosshair,
  Spline,
  UserCheck,
  Octagon,
  Radio,
  Cpu,
};

export const LabModuleNavigation: React.FC = () => {
  const {
    activeModuleId,
    completedModules,
    setActiveModule,
    goToNextModule,
    goToPrevModule,
    resetProgress,
  } = useLabStore();

  const currentIdx = LAB_MODULES.findIndex((m) => m.id === activeModuleId);

  return (
    <div className="bg-glass-card rounded-2xl p-3 md:p-4 border border-border-subtle shadow-lg space-y-3">
      {/* Top Controls Row: Header, Progress & Prev/Next */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">
            Curriculum Navigator
          </span>
          <span className="text-xs text-text-secondary bg-surface-dark px-2.5 py-0.5 rounded-full border border-border-subtle">
            Module {currentIdx + 1} of {LAB_MODULES.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={resetProgress}
            className="p-1.5 rounded-lg bg-surface-dark hover:bg-surface-dark/80 text-text-muted hover:text-text-secondary border border-border-subtle text-xs flex items-center gap-1 transition-colors"
            title="Reset exploration progress"
          >
            <RotateCcw size={13} />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            onClick={goToPrevModule}
            disabled={currentIdx === 0}
            className={`px-3 py-1.5 rounded-xl border text-xs font-medium flex items-center gap-1 transition-all ${
              currentIdx === 0
                ? 'opacity-40 cursor-not-allowed border-border-subtle text-text-muted bg-surface-dark'
                : 'border-border-subtle text-text-primary bg-surface-dark hover:border-cyan/40 hover:text-cyan'
            }`}
          >
            <ChevronLeft size={14} />
            <span>Prev</span>
          </button>

          <button
            onClick={goToNextModule}
            disabled={currentIdx === LAB_MODULES.length - 1}
            className={`px-3 py-1.5 rounded-xl border text-xs font-medium flex items-center gap-1 transition-all ${
              currentIdx === LAB_MODULES.length - 1
                ? 'opacity-40 cursor-not-allowed border-border-subtle text-text-muted bg-surface-dark'
                : 'border-cyan/40 text-surface-dark font-semibold bg-cyan hover:bg-cyan-300 shadow-[0_0_12px_rgba(0,217,255,0.3)]'
            }`}
          >
            <span>Next</span>
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Horizontal Tabs / Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
        {LAB_MODULES.map((module, idx) => {
          const Icon = ICON_MAP[module.iconName] || Layers;
          const isActive = module.id === activeModuleId;
          const isCompleted = completedModules.includes(module.id);

          return (
            <button
              key={module.id}
              onClick={() => setActiveModule(module.id as LabModuleId)}
              className={`group text-left p-2.5 rounded-xl border transition-all duration-200 relative flex flex-col justify-between h-24 ${
                isActive
                  ? 'bg-surface-dark border-cyan text-text-primary shadow-[0_0_15px_rgba(0,217,255,0.15)] ring-1 ring-cyan/50'
                  : 'bg-surface-dark/50 border-border-subtle/70 text-text-secondary hover:border-border-subtle hover:bg-surface-dark hover:text-text-primary'
              }`}
            >
              {/* Top Row: Index Badge & Status Check */}
              <div className="flex items-center justify-between w-full">
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                    isActive
                      ? 'bg-cyan/20 text-cyan'
                      : 'bg-surface-dark text-text-muted'
                  }`}
                >
                  0{idx + 1}
                </span>

                {isCompleted && (
                  <CheckCircle2
                    size={13}
                    className={isActive ? 'text-cyan' : 'text-emerald-400'}
                  />
                )}
              </div>

              {/* Center: Icon and Short Title */}
              <div className="space-y-1 mt-1">
                <div
                  className="w-6 h-6 rounded-lg flex items-center justify-center transition-colors"
                  style={{
                    backgroundColor: isActive ? `${module.badgeColor}20` : 'rgba(255,255,255,0.03)',
                    color: isActive ? module.badgeColor : '#94A3B8',
                  }}
                >
                  <Icon size={14} />
                </div>
                <div className="text-xs font-semibold leading-tight line-clamp-1 group-hover:text-text-primary">
                  {module.shortTitle}
                </div>
              </div>

              {/* Active Bottom Pill */}
              {isActive && (
                <div
                  className="absolute bottom-0 left-2 right-2 h-[2px] rounded-full"
                  style={{ backgroundColor: module.badgeColor }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
