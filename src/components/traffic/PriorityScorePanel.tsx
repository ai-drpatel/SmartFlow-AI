import React from 'react';
import {
  Sliders,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { ApproachTrafficData } from '@/types/trafficIntelligence';
import { useTrafficIntelligenceStore } from '@/stores/trafficIntelligenceStore';

interface PriorityScorePanelProps {
  approaches: ApproachTrafficData[];
}

export const PriorityScorePanel: React.FC<PriorityScorePanelProps> = ({ approaches }) => {
  const { weights, setWeight, resetWeights } = useTrafficIntelligenceStore();

  // Find approach with highest priority
  const sortedApproaches = [...approaches].sort((a, b) => b.priorityScore - a.priorityScore);
  const highestApproach = sortedApproaches[0];

  return (
    <div className="bg-glass-card rounded-2xl p-5 border border-border-subtle shadow-xl space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border-subtle/70">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan/10 flex items-center justify-center text-cyan">
            <Sparkles size={18} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-text-primary">
              Adaptive Traffic Priority Engine
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Multi-criteria normalized priority calculation with configurable objective weights.
            </p>
          </div>
        </div>

        <button
          onClick={resetWeights}
          className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-surface-dark hover:bg-surface-card text-xs text-text-secondary hover:text-cyan border border-border-subtle transition-colors self-start sm:self-auto"
        >
          <RotateCcw size={12} /> Reset Weights
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Interactive Priority Weights Sliders */}
        <div className="bg-surface-dark/80 p-4 rounded-xl border border-border-subtle space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-text-primary flex items-center gap-1.5">
              <Sliders size={14} className="text-cyan" /> Objective Weight Tuning
            </span>
            <span className="text-[11px] font-mono text-cyan">
              ∑ Weights: {(
                weights.waitingVehicles +
                weights.queueLength +
                weights.waitingTime +
                weights.trafficDensity +
                weights.pedestrianDemand
              ).toFixed(2)}
            </span>
          </div>

          {/* Slider 1: Waiting Vehicles */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-text-secondary">Waiting Vehicles (30%)</span>
              <span className="font-mono font-bold text-text-primary">
                {weights.waitingVehicles.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.60"
              step="0.05"
              value={weights.waitingVehicles}
              onChange={(e) => setWeight('waitingVehicles', parseFloat(e.target.value))}
              className="w-full h-1.5 bg-surface-card rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Slider 2: Queue Length */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-text-secondary">Queue Length (25%)</span>
              <span className="font-mono font-bold text-text-primary">
                {weights.queueLength.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.60"
              step="0.05"
              value={weights.queueLength}
              onChange={(e) => setWeight('queueLength', parseFloat(e.target.value))}
              className="w-full h-1.5 bg-surface-card rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Slider 3: Waiting Time */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-text-secondary">Vehicle Delay Time (20%)</span>
              <span className="font-mono font-bold text-text-primary">
                {weights.waitingTime.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.60"
              step="0.05"
              value={weights.waitingTime}
              onChange={(e) => setWeight('waitingTime', parseFloat(e.target.value))}
              className="w-full h-1.5 bg-surface-card rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Slider 4: Traffic Density */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-text-secondary">Traffic Density (15%)</span>
              <span className="font-mono font-bold text-text-primary">
                {weights.trafficDensity.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.60"
              step="0.05"
              value={weights.trafficDensity}
              onChange={(e) => setWeight('trafficDensity', parseFloat(e.target.value))}
              className="w-full h-1.5 bg-surface-card rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Slider 5: Pedestrian Demand */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-text-secondary">Pedestrian Crossing Demand (10%)</span>
              <span className="font-mono font-bold text-text-primary">
                {weights.pedestrianDemand.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.50"
              step="0.05"
              value={weights.pedestrianDemand}
              onChange={(e) => setWeight('pedestrianDemand', parseFloat(e.target.value))}
              className="w-full h-1.5 bg-surface-card rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

        {/* Right Column: Directional Priority Ranking & Breakdown */}
        <div className="bg-surface-dark/80 p-4 rounded-xl border border-border-subtle space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-text-primary">
              Approach Priority Ranking
            </span>
            {highestApproach && (
              <span className="text-[11px] text-cyan font-bold capitalize flex items-center gap-1">
                <CheckCircle2 size={12} /> Top: {highestApproach.direction} ({highestApproach.priorityScore}/100)
              </span>
            )}
          </div>

          <div className="space-y-3">
            {approaches.map((app) => {
              const isTop = app.direction === highestApproach?.direction;
              const bd = app.priorityBreakdown;

              return (
                <div
                  key={app.direction}
                  className={`p-2.5 rounded-xl border transition-all ${
                    isTop
                      ? 'bg-cyan/10 border-cyan/40 shadow-sm'
                      : 'bg-surface-card/60 border-border-subtle/70'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold capitalize text-text-primary flex items-center gap-1.5">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          app.currentSignal === 'green'
                            ? 'bg-traffic-green'
                            : app.currentSignal === 'yellow'
                            ? 'bg-traffic-amber'
                            : 'bg-traffic-red'
                        }`}
                      />
                      {app.direction} Corridor
                    </span>

                    <span className="font-mono font-bold text-xs text-cyan">
                      {app.priorityScore} <span className="text-text-muted font-normal">/ 100</span>
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="h-1.5 bg-surface-dark rounded-full overflow-hidden mb-2">
                    <div
                      className="h-full bg-cyan rounded-full transition-all duration-300"
                      style={{ width: `${app.priorityScore}%` }}
                    />
                  </div>

                  {/* Detailed Component Breakdown */}
                  <div className="flex flex-wrap items-center justify-between text-[10px] text-text-muted font-mono">
                    <span>Wait: +{bd.waitingScore}</span>
                    <span>Queue: +{bd.queueScore}</span>
                    <span>Delay: +{bd.waitTimeScore}</span>
                    <span>Dens: +{bd.densityScore}</span>
                    <span>Peds: +{bd.pedestrianScore}</span>
                    {bd.starvationBoost > 0 && (
                      <span className="text-amber-400 font-bold">
                        StarveBoost: +{bd.starvationBoost}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-2.5 rounded-lg bg-surface-card border border-border-subtle text-[11px] text-text-muted flex items-center gap-2">
            <ShieldCheck size={14} className="text-cyan flex-shrink-0" />
            <span>
              Anti-Starvation Protocol actively monitors maximum delay across all approaches to prevent corridor starvation.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
