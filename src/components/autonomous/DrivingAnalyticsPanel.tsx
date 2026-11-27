import React from 'react';
import {
  BarChart2,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { AutonomousAnalytics } from '@/types/autonomous';

interface DrivingAnalyticsPanelProps {
  analytics: AutonomousAnalytics;
}

export const DrivingAnalyticsPanel: React.FC<DrivingAnalyticsPanelProps> = ({ analytics }) => {
  const distanceKm = (analytics.totalDistanceMeters / 1000).toFixed(2);

  return (
    <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
        <div className="flex items-center gap-2">
          <BarChart2 size={18} className="text-cyan" />
          <h4 className="text-base font-bold text-text-primary">
            Autonomous Driving Telemetry & Safety Analytics
          </h4>
        </div>
        <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          Red Compliance: {analytics.redSignalCompliancePct}%
        </span>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Total Distance</div>
          <div className="text-lg font-bold text-cyan font-mono mt-0.5">
            {distanceKm} <span className="text-xs font-normal text-text-muted">km</span>
          </div>
        </div>

        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Average Speed</div>
          <div className="text-lg font-bold text-text-primary font-mono mt-0.5">
            {analytics.avgSpeedKmh} <span className="text-xs font-normal text-text-muted">km/h</span>
          </div>
        </div>

        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Peak Speed</div>
          <div className="text-lg font-bold text-purple-400 font-mono mt-0.5">
            {analytics.maxSpeedKmh} <span className="text-xs font-normal text-text-muted">km/h</span>
          </div>
        </div>

        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Stops Executed</div>
          <div className="text-lg font-bold text-amber-400 font-mono mt-0.5">
            {analytics.stopCount}
          </div>
        </div>

        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Pedestrian Yields</div>
          <div className="text-lg font-bold text-emerald-400 font-mono mt-0.5">
            {analytics.pedestrianYields}
          </div>
        </div>

        <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
          <div className="text-[10px] text-text-muted uppercase font-semibold">Obstacle Detours</div>
          <div className="text-lg font-bold text-cyan font-mono mt-0.5">
            {analytics.obstacleAvoidances}
          </div>
        </div>
      </div>

      {/* Speed Over Time Chart */}
      <div className="bg-surface-dark rounded-xl p-3.5 border border-border-subtle space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-text-muted uppercase tracking-wider">
            Real-Time Speed vs Target Profile (km/h)
          </span>
          <div className="flex items-center gap-3 font-mono text-[10px]">
            <span className="text-cyan">● Actual Speed</span>
            <span className="text-emerald-400">● Target Command</span>
          </div>
        </div>

        <div className="h-36 w-full">
          {analytics.speedHistory.length > 2 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.speedHistory} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="speedGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D9FF" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#00D9FF" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#475569" tick={{ fontSize: 9 }} />
                <YAxis stroke="#475569" tick={{ fontSize: 9 }} domain={[0, 60]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#131F30',
                    borderColor: '#1E293B',
                    borderRadius: '8px',
                    fontSize: '11px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="speed"
                  stroke="#00D9FF"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#speedGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-xs text-text-muted">
              Sampling vehicle kinematic speed profile...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
