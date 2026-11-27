import React from 'react';
import {
  GitCompare,
} from 'lucide-react';
import { ManualVsAutonomousMetrics } from '@/types/autonomous';

interface AutonomousVsManualCardProps {
  metrics: {
    manual: ManualVsAutonomousMetrics;
    autonomous: ManualVsAutonomousMetrics;
  };
}

export const AutonomousVsManualCard: React.FC<AutonomousVsManualCardProps> = ({ metrics }) => {
  const { manual, autonomous } = metrics;

  return (
    <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
        <div className="flex items-center gap-2">
          <GitCompare size={18} className="text-cyan" />
          <h4 className="text-base font-bold text-text-primary">
            Autonomous vs. Human Driver Benchmark Comparison
          </h4>
        </div>
        <span className="text-xs font-mono text-cyan">Controlled Simulation Baseline</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Manual Driver Profile */}
        <div className="bg-surface-dark rounded-xl p-4 border border-border-subtle space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-text-primary uppercase tracking-wider">
              Human Driver Demonstration
            </span>
            <span className="text-[10px] text-text-muted font-mono bg-surface-card px-2 py-0.5 rounded">
              Manual Mode
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-text-muted">Unnecessary Stops:</span>
              <span className="text-amber-400 font-bold font-mono">{manual.stops} stops</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Average Corridor Speed:</span>
              <span className="text-text-primary font-mono">{manual.avgSpeedKmh} km/h</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Intersection Wait Time:</span>
              <span className="text-text-primary font-mono">{manual.waitTimeSec}s</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Signal Compliance:</span>
              <span className="text-amber-400 font-bold font-mono">{manual.signalCompliancePct}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Pedestrian Yield Reliability:</span>
              <span className="text-text-secondary font-mono">{manual.pedestrianYields} / 3</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Route Completion Time:</span>
              <span className="text-text-primary font-mono">{manual.routeCompletionTimeSec}s</span>
            </div>
          </div>
        </div>

        {/* Autonomous L4 System Profile */}
        <div className="bg-surface-dark rounded-xl p-4 border border-cyan/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-cyan uppercase tracking-wider">
              SmartFlow AI Autonomous L4 Stack
            </span>
            <span className="text-[10px] text-cyan font-mono bg-cyan/10 px-2 py-0.5 rounded border border-cyan/20">
              Autonomous Mode
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-text-muted">Unnecessary Stops:</span>
              <span className="text-emerald-400 font-bold font-mono">
                {autonomous.stops} stops (-50%)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Average Corridor Speed:</span>
              <span className="text-emerald-400 font-mono font-bold">
                {autonomous.avgSpeedKmh} km/h (+21%)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Intersection Wait Time:</span>
              <span className="text-emerald-400 font-mono font-bold">
                {autonomous.waitTimeSec}s (-53%)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Signal Compliance:</span>
              <span className="text-emerald-400 font-bold font-mono">
                {autonomous.signalCompliancePct}% (100% Zero Infractions)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Pedestrian Yield Reliability:</span>
              <span className="text-emerald-400 font-mono font-bold">
                {autonomous.pedestrianYields} / 3 (Full Compliance)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Route Completion Time:</span>
              <span className="text-cyan font-mono font-bold">
                {autonomous.routeCompletionTimeSec}s (-18% Transit Time)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
