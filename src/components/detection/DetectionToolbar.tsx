import React from 'react';
import {
  Sliders,
  Filter,
  Eye,
  Video,
  Upload,
  Check,
} from 'lucide-react';
import { useDetectionStore } from '@/stores/detectionStore';
import { ALL_DETECTION_CLASSES, getClassColor } from '@/utils/detectionColors';
import { DetectedObjectClass } from '@/types/detection';

export const DetectionToolbar: React.FC = () => {
  const {
    mode,
    filterConfig,
    setMode,
    setMinConfidence,
    setIouThreshold,
    toggleCategory,
    selectAllCategories,
    selectVehicleCategories,
    selectPedestrianCategories,
    selectInfrastructureCategories,
    toggleDisplayOption,
  } = useDetectionStore();

  return (
    <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle shadow-xl space-y-4">
      {/* Row 1: Mode Switcher + Sliders */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-border-subtle/70">
        {/* Detection Source Mode Pill */}
        <div className="flex items-center gap-1.5 bg-surface-dark/90 p-1.5 rounded-xl border border-border-subtle">
          <button
            onClick={() => setMode('simulation')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              mode === 'simulation'
                ? 'bg-cyan text-background shadow-glow-cyan-sm'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Video size={14} /> Mode A: Live Simulation
          </button>
          <button
            onClick={() => setMode('image')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              mode === 'image'
                ? 'bg-primary text-white shadow-glow-blue'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Upload size={14} /> Mode B: Image Upload
          </button>
        </div>

        {/* Sliders: Confidence & IoU */}
        <div className="flex flex-wrap items-center gap-4 text-xs">
          {/* Confidence Slider */}
          <div className="flex items-center gap-2.5 bg-surface-dark/80 px-3 py-1.5 rounded-xl border border-border-subtle">
            <Sliders size={13} className="text-cyan" />
            <span className="text-text-secondary font-medium">Conf Thresh:</span>
            <input
              type="range"
              min="0.10"
              max="0.95"
              step="0.05"
              value={filterConfig.minConfidence}
              onChange={(e) => setMinConfidence(parseFloat(e.target.value))}
              className="w-24 h-1.5 bg-surface-card rounded-lg appearance-none cursor-pointer"
            />
            <span className="font-mono font-bold text-cyan w-9 text-right">
              {(filterConfig.minConfidence * 100).toFixed(0)}%
            </span>
          </div>

          {/* IoU Slider */}
          <div className="flex items-center gap-2.5 bg-surface-dark/80 px-3 py-1.5 rounded-xl border border-border-subtle">
            <Filter size={13} className="text-purple-400" />
            <span className="text-text-secondary font-medium">IoU (NMS):</span>
            <input
              type="range"
              min="0.20"
              max="0.80"
              step="0.05"
              value={filterConfig.iouThreshold}
              onChange={(e) => setIouThreshold(parseFloat(e.target.value))}
              className="w-20 h-1.5 bg-surface-card rounded-lg appearance-none cursor-pointer"
            />
            <span className="font-mono font-bold text-purple-400 w-8 text-right">
              {filterConfig.iouThreshold.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Row 2: Category Presets & Individual Class Toggles */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Filter Categories:
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={selectAllCategories}
                className="px-2 py-0.5 text-[11px] rounded bg-surface-dark hover:bg-surface-card text-text-secondary hover:text-text-primary border border-border-subtle transition-colors"
              >
                All
              </button>
              <button
                onClick={selectVehicleCategories}
                className="px-2 py-0.5 text-[11px] rounded bg-surface-dark hover:bg-surface-card text-text-secondary hover:text-text-primary border border-border-subtle transition-colors"
              >
                Vehicles
              </button>
              <button
                onClick={selectPedestrianCategories}
                className="px-2 py-0.5 text-[11px] rounded bg-surface-dark hover:bg-surface-card text-text-secondary hover:text-text-primary border border-border-subtle transition-colors"
              >
                Pedestrians
              </button>
              <button
                onClick={selectInfrastructureCategories}
                className="px-2 py-0.5 text-[11px] rounded bg-surface-dark hover:bg-surface-card text-text-secondary hover:text-text-primary border border-border-subtle transition-colors"
              >
                Infrastructure
              </button>
            </div>
          </div>

          {/* Display Overlays Toggles */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-text-muted flex items-center gap-1">
              <Eye size={13} /> Overlays:
            </span>

            <button
              onClick={() => toggleDisplayOption('showBoxes')}
              className={`px-2 py-0.5 text-[11px] rounded border transition-colors ${
                filterConfig.showBoxes
                  ? 'bg-cyan/15 text-cyan border-cyan/40'
                  : 'bg-surface-dark text-text-muted border-border-subtle'
              }`}
            >
              Boxes
            </button>

            <button
              onClick={() => toggleDisplayOption('showLabels')}
              className={`px-2 py-0.5 text-[11px] rounded border transition-colors ${
                filterConfig.showLabels
                  ? 'bg-cyan/15 text-cyan border-cyan/40'
                  : 'bg-surface-dark text-text-muted border-border-subtle'
              }`}
            >
              Labels
            </button>

            <button
              onClick={() => toggleDisplayOption('showConfidence')}
              className={`px-2 py-0.5 text-[11px] rounded border transition-colors ${
                filterConfig.showConfidence
                  ? 'bg-cyan/15 text-cyan border-cyan/40'
                  : 'bg-surface-dark text-text-muted border-border-subtle'
              }`}
            >
              Conf %
            </button>

            <button
              onClick={() => toggleDisplayOption('showTrackingId')}
              className={`px-2 py-0.5 text-[11px] rounded border transition-colors ${
                filterConfig.showTrackingId
                  ? 'bg-cyan/15 text-cyan border-cyan/40'
                  : 'bg-surface-dark text-text-muted border-border-subtle'
              }`}
            >
              IDs
            </button>

            <button
              onClick={() => toggleDisplayOption('showTrails')}
              className={`px-2 py-0.5 text-[11px] rounded border transition-colors ${
                filterConfig.showTrails
                  ? 'bg-cyan/15 text-cyan border-cyan/40'
                  : 'bg-surface-dark text-text-muted border-border-subtle'
              }`}
            >
              Trails
            </button>
          </div>
        </div>

        {/* Individual Class Badges */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {ALL_DETECTION_CLASSES.map((cls: DetectedObjectClass) => {
            const isSelected = filterConfig.selectedClasses.has(cls);
            const color = getClassColor(cls);

            return (
              <button
                key={cls}
                onClick={() => toggleCategory(cls)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border transition-all ${
                  isSelected
                    ? `${color.bgBadge} ${color.textBadge} shadow-sm`
                    : 'bg-surface-dark/50 text-text-muted border-border-subtle opacity-50 hover:opacity-80'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: color.stroke }}
                />
                <span>{color.label}</span>
                {isSelected && <Check size={11} className="ml-0.5 opacity-80" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
