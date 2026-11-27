import React from 'react';
import {
  Car,
  Gauge,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Activity,
  Users,
  Timer,
} from 'lucide-react';
import { SimStats } from '@/types/simulation';

interface LiveStatisticsProps {
  stats: SimStats;
}

export const LiveStatistics: React.FC<LiveStatisticsProps> = ({ stats }) => {
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60)
      .toString()
      .padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="space-y-4">
      {/* Primary KPI Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Total Active Vehicles */}
        <div className="bg-glass-card rounded-xl p-3.5 border border-border-subtle">
          <div className="flex items-center justify-between text-text-muted mb-1.5">
            <span className="text-xs uppercase font-medium tracking-wider">Active Fleet</span>
            <Car size={15} className="text-cyan" />
          </div>
          <div className="text-2xl font-bold font-mono text-text-primary">
            {stats.vehicles}
          </div>
          <span className="text-[11px] text-text-secondary">on intersection</span>
        </div>

        {/* Waiting in Queue */}
        <div className="bg-glass-card rounded-xl p-3.5 border border-border-subtle">
          <div className="flex items-center justify-between text-text-muted mb-1.5">
            <span className="text-xs uppercase font-medium tracking-wider">Queued</span>
            <AlertTriangle
              size={15}
              className={stats.waiting > 4 ? 'text-traffic-amber' : 'text-text-muted'}
            />
          </div>
          <div className="text-2xl font-bold font-mono text-traffic-amber">
            {stats.waiting}
          </div>
          <span className="text-[11px] text-text-secondary">waiting at lights</span>
        </div>

        {/* Vehicles Passed */}
        <div className="bg-glass-card rounded-xl p-3.5 border border-border-subtle">
          <div className="flex items-center justify-between text-text-muted mb-1.5">
            <span className="text-xs uppercase font-medium tracking-wider">Completed</span>
            <CheckCircle2 size={15} className="text-traffic-green" />
          </div>
          <div className="text-2xl font-bold font-mono text-traffic-green">
            {stats.passed}
          </div>
          <span className="text-[11px] text-text-secondary">cleared intersection</span>
        </div>

        {/* Avg Speed */}
        <div className="bg-glass-card rounded-xl p-3.5 border border-border-subtle">
          <div className="flex items-center justify-between text-text-muted mb-1.5">
            <span className="text-xs uppercase font-medium tracking-wider">Avg Speed</span>
            <Gauge size={15} className="text-primary-light" />
          </div>
          <div className="text-2xl font-bold font-mono text-text-primary">
            {stats.avgSpeed} <span className="text-xs font-normal text-text-muted">km/h</span>
          </div>
          <span className="text-[11px] text-text-secondary">flow velocity</span>
        </div>

        {/* Avg Wait Time */}
        <div className="bg-glass-card rounded-xl p-3.5 border border-border-subtle">
          <div className="flex items-center justify-between text-text-muted mb-1.5">
            <span className="text-xs uppercase font-medium tracking-wider">Avg Delay</span>
            <Timer size={15} className="text-cyan" />
          </div>
          <div className="text-2xl font-bold font-mono text-text-primary">
            {stats.avgWait} <span className="text-xs font-normal text-text-muted">s</span>
          </div>
          <span className="text-[11px] text-text-secondary">stopline delay</span>
        </div>

        {/* Active Pedestrians */}
        <div className="bg-glass-card rounded-xl p-3.5 border border-border-subtle">
          <div className="flex items-center justify-between text-text-muted mb-1.5">
            <span className="text-xs uppercase font-medium tracking-wider">Pedestrians</span>
            <Users size={15} className="text-sky-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-text-primary">
            {stats.peds}
          </div>
          <span className="text-[11px] text-text-secondary">on zebra crossings</span>
        </div>
      </div>

      {/* Secondary Vehicle Fleet Breakdown Bar */}
      <div className="bg-glass-card rounded-xl p-4 border border-border-subtle flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Activity size={16} className="text-cyan" />
          <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
            Fleet Breakdown:
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 md:gap-6 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <span className="text-text-secondary">Cars:</span>
            <span className="font-mono font-bold text-text-primary">{stats.byType.car}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="text-text-secondary">Buses:</span>
            <span className="font-mono font-bold text-text-primary">{stats.byType.bus}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
            <span className="text-text-secondary">Trucks:</span>
            <span className="font-mono font-bold text-text-primary">{stats.byType.truck}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-text-secondary">Bikes:</span>
            <span className="font-mono font-bold text-text-primary">{stats.byType.motorcycle}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <span className="text-text-secondary">Autos:</span>
            <span className="font-mono font-bold text-text-primary">{stats.byType.autorickshaw}</span>
          </div>

          {stats.byType.emergency > 0 && (
            <div className="flex items-center gap-1.5 bg-red-500/10 px-2 py-0.5 rounded-md border border-red-500/30">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              <span className="text-red-400 font-bold">Ambulance: {stats.byType.emergency}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs text-text-muted">
          <Clock size={13} />
          <span>Runtime:</span>
          <span className="font-mono text-text-secondary font-medium">{formatTime(stats.elapsed)}</span>
        </div>
      </div>
    </div>
  );
};
