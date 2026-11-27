import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { PieChart as PieIcon } from 'lucide-react';
import { DetectionStats } from '@/types/detection';
import { getClassColor, ALL_DETECTION_CLASSES } from '@/utils/detectionColors';

interface ObjectDistributionChartProps {
  stats: DetectionStats;
}

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const data = payload[0];
  return (
    <div className="bg-surface-card border border-border-subtle rounded-lg px-3 py-1.5 shadow-xl text-xs">
      <span className="font-semibold text-text-primary">{data.name}: </span>
      <span className="font-mono text-cyan">{data.value} detections</span>
    </div>
  );
};

export const ObjectDistributionChart: React.FC<ObjectDistributionChartProps> = ({ stats }) => {
  const chartData = ALL_DETECTION_CLASSES.map((cls) => {
    const count = stats.byClass[cls] || 0;
    const color = getClassColor(cls);
    return {
      name: color.label,
      value: count,
      color: color.stroke,
    };
  }).filter((item) => item.value > 0);

  return (
    <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle shadow-xl space-y-3 flex flex-col justify-between">
      <div className="flex items-center justify-between pb-3 border-b border-border-subtle/70">
        <div className="flex items-center gap-2">
          <PieIcon size={16} className="text-cyan" />
          <h4 className="text-sm font-semibold text-text-primary">
            Category Breakdown
          </h4>
        </div>
        <span className="text-[11px] font-mono text-text-muted">
          {stats.total} total
        </span>
      </div>

      {chartData.length === 0 ? (
        <div className="text-xs text-text-muted text-center py-12">
          No detected objects in current view.
        </div>
      ) : (
        <div className="space-y-3">
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={42}
                  outerRadius={68}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend Items */}
          <div className="grid grid-cols-2 gap-1.5 text-[11px]">
            {chartData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-text-secondary truncate">{item.name}</span>
                </div>
                <span className="font-mono font-bold text-text-primary ml-1">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
