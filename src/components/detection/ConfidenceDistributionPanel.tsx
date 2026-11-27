import React from 'react';
import { Gauge, CheckCircle2 } from 'lucide-react';
import { DetectedObject, DetectionStats } from '@/types/detection';

interface ConfidenceDistributionPanelProps {
  stats: DetectionStats;
  detections: DetectedObject[];
}

export const ConfidenceDistributionPanel: React.FC<ConfidenceDistributionPanelProps> = ({
  stats,
  detections,
}) => {
  // Count detections in confidence bins
  const bins = {
    veryHigh: detections.filter((d) => d.confidence >= 0.9).length,
    high: detections.filter((d) => d.confidence >= 0.8 && d.confidence < 0.9).length,
    medium: detections.filter((d) => d.confidence >= 0.7 && d.confidence < 0.8).length,
    low: detections.filter((d) => d.confidence < 0.7).length,
  };

  const total = detections.length || 1;

  return (
    <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle shadow-xl space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border-subtle/70">
        <div className="flex items-center gap-2">
          <Gauge size={16} className="text-cyan" />
          <h4 className="text-sm font-semibold text-text-primary">
            Detection Confidence Distribution
          </h4>
        </div>
        <span className="text-[11px] font-mono text-cyan">
          mAP: {(stats.avgConfidence * 100).toFixed(0)}%
        </span>
      </div>

      {/* Min / Mean / Max metrics */}
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="p-2 rounded-xl bg-surface-dark border border-border-subtle">
          <span className="text-[10px] uppercase font-bold text-text-muted block">Min Conf</span>
          <span className="font-mono font-bold text-text-primary text-sm">
            {(stats.minConfidence * 100).toFixed(0)}%
          </span>
        </div>
        <div className="p-2 rounded-xl bg-cyan/10 border border-cyan/30">
          <span className="text-[10px] uppercase font-bold text-cyan block">Mean Conf</span>
          <span className="font-mono font-bold text-cyan text-sm">
            {(stats.avgConfidence * 100).toFixed(0)}%
          </span>
        </div>
        <div className="p-2 rounded-xl bg-surface-dark border border-border-subtle">
          <span className="text-[10px] uppercase font-bold text-text-muted block">Max Conf</span>
          <span className="font-mono font-bold text-text-primary text-sm">
            {(stats.maxConfidence * 100).toFixed(0)}%
          </span>
        </div>
      </div>

      {/* Confidence Score Intervals Breakdown */}
      <div className="space-y-2.5 pt-1 text-xs">
        {/* 90 - 100% */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-text-secondary flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              90% - 100% (High Certainty)
            </span>
            <span className="font-mono text-text-primary font-semibold">
              {bins.veryHigh} ({Math.round((bins.veryHigh / total) * 100)}%)
            </span>
          </div>
          <div className="h-1.5 bg-surface-dark rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-300"
              style={{ width: `${(bins.veryHigh / total) * 100}%` }}
            />
          </div>
        </div>

        {/* 80 - 89% */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-text-secondary flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan" />
              80% - 89% (Confident)
            </span>
            <span className="font-mono text-text-primary font-semibold">
              {bins.high} ({Math.round((bins.high / total) * 100)}%)
            </span>
          </div>
          <div className="h-1.5 bg-surface-dark rounded-full overflow-hidden">
            <div
              className="h-full bg-cyan rounded-full transition-all duration-300"
              style={{ width: `${(bins.high / total) * 100}%` }}
            />
          </div>
        </div>

        {/* 70 - 79% */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-text-secondary flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              70% - 79% (Moderate)
            </span>
            <span className="font-mono text-text-primary font-semibold">
              {bins.medium} ({Math.round((bins.medium / total) * 100)}%)
            </span>
          </div>
          <div className="h-1.5 bg-surface-dark rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-400 rounded-full transition-all duration-300"
              style={{ width: `${(bins.medium / total) * 100}%` }}
            />
          </div>
        </div>

        {/* < 70% */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-text-secondary flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-400" />
              50% - 69% (Near Threshold)
            </span>
            <span className="font-mono text-text-primary font-semibold">
              {bins.low} ({Math.round((bins.low / total) * 100)}%)
            </span>
          </div>
          <div className="h-1.5 bg-surface-dark rounded-full overflow-hidden">
            <div
              className="h-full bg-red-400 rounded-full transition-all duration-300"
              style={{ width: `${(bins.low / total) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="p-2.5 rounded-lg bg-surface-dark border border-border-subtle/70 text-[11px] text-text-muted flex items-start gap-2">
        <CheckCircle2 size={13} className="text-cyan flex-shrink-0 mt-0.5" />
        <span>
          Bounding boxes below the user confidence threshold slider are filtered out in real time before reaching the detection list.
        </span>
      </div>
    </div>
  );
};
