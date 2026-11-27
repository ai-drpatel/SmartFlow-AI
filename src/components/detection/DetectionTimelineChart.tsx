import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp } from 'lucide-react';
import { DetectionTimelinePoint } from '@/types/detection';

interface DetectionTimelineChartProps {
  timeline: DetectionTimelinePoint[];
}

const CustomTimelineTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="bg-surface-card border border-border-subtle rounded-lg px-3 py-2 shadow-xl text-xs space-y-1">
      <div className="font-mono text-text-muted">{label}</div>
      {payload.map((entry: any) => (
        <div key={entry.name} className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: entry.stroke || entry.fill }}
          />
          <span className="text-text-secondary capitalize">{entry.name}:</span>
          <span className="font-mono font-bold text-text-primary">{entry.value}</span>
        </div>
      ))}
    </div>
  );
};

export const DetectionTimelineChart: React.FC<DetectionTimelineChartProps> = ({ timeline }) => {
  return (
    <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle shadow-xl space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border-subtle/70">
        <div className="flex items-center gap-2">
          <TrendingUp size={16} className="text-cyan" />
          <h4 className="text-sm font-semibold text-text-primary">
            Detection Timeline Dynamics
          </h4>
        </div>
        <span className="text-[11px] font-mono text-text-muted">Live Stream (20-frame window)</span>
      </div>

      <div className="h-44 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={timeline} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00D9FF" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#00D9FF" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorVehicles" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E2D42" />
            <XAxis
              dataKey="time"
              tick={{ fill: '#64748B', fontSize: 10 }}
              axisLine={{ stroke: '#1E2D42' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#64748B', fontSize: 10 }}
              axisLine={{ stroke: '#1E2D42' }}
              tickLine={false}
            />
            <Tooltip content={<CustomTimelineTooltip />} />
            <Area
              type="monotone"
              dataKey="total"
              name="Total Objects"
              stroke="#00D9FF"
              strokeWidth={2}
              fill="url(#colorTotal)"
            />
            <Area
              type="monotone"
              dataKey="vehicles"
              name="Vehicles"
              stroke="#3B82F6"
              strokeWidth={1.5}
              fill="url(#colorVehicles)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 text-[11px] pt-1">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-1 bg-cyan rounded-full" />
          <span className="text-text-secondary">Total Objects</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-1 bg-blue-500 rounded-full" />
          <span className="text-text-secondary">Vehicles</span>
        </div>
      </div>
    </div>
  );
};
