import React from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  BarChart3,
  TrendingUp,
  Clock,
  Layers,
  Timer,
  Car,
} from 'lucide-react';
import { ApproachTrafficData } from '@/types/trafficIntelligence';
import { TimelineDataPoint } from '@/engine/traffic/TrafficMetricsCollector';
import { useTrafficIntelligenceStore } from '@/stores/trafficIntelligenceStore';

interface TrafficAnalyticsChartsProps {
  approaches: ApproachTrafficData[];
  history: TimelineDataPoint[];
  maxQueues: Record<string, number>;
  vehicleBreakdown: Record<string, number>;
}

const CustomDarkTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="bg-surface-card border border-border-subtle rounded-xl p-2.5 shadow-2xl text-xs space-y-1">
      <div className="font-mono text-text-muted">{label}</div>
      {payload.map((item: any) => (
        <div key={item.name} className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: item.color || item.fill || item.stroke }}
          />
          <span className="text-text-secondary capitalize">{item.name}:</span>
          <span className="font-mono font-bold text-text-primary">{item.value}</span>
        </div>
      ))}
    </div>
  );
};

export const TrafficAnalyticsCharts: React.FC<TrafficAnalyticsChartsProps> = ({
  approaches,
  history,
  maxQueues,
  vehicleBreakdown,
}) => {
  const { timeWindow, setTimeWindow } = useTrafficIntelligenceStore();

  // 1. Waiting Time by Direction Data
  const waitData = approaches.map((a) => ({
    name: a.direction.toUpperCase(),
    avgWait: a.avgWaitTimeSec,
    maxWait: a.maxWaitTimeSec,
  }));

  // 2. Queue Length Comparison Data (Current vs Peak)
  const queueData = approaches.map((a) => ({
    name: a.direction.toUpperCase(),
    currentQueue: a.queueLength,
    peakQueue: Math.max(a.queueLength, maxQueues[a.direction] || 0),
  }));

  // 3. Vehicle Category Distribution Data
  const vehicleCatData = [
    { name: 'Cars', count: vehicleBreakdown.car || 0, fill: '#00D9FF' },
    { name: 'Buses', count: vehicleBreakdown.bus || 0, fill: '#3B82F6' },
    { name: 'Trucks', count: vehicleBreakdown.truck || 0, fill: '#A855F7' },
    { name: 'Motorcycles', count: vehicleBreakdown.motorcycle || 0, fill: '#FACC15' },
    { name: 'Auto-Rickshaws', count: vehicleBreakdown.autorickshaw || 0, fill: '#FB923C' },
  ];

  return (
    <div className="space-y-6">
      {/* Analytics Toolbar with Time Window Selector */}
      <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan/10 flex items-center justify-center text-cyan">
            <BarChart3 size={18} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-text-primary">
              Real-Time Traffic Analytics & Telemetry
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Live multi-variable ITS charts driven by actual simulation metrics.
            </p>
          </div>
        </div>

        {/* Time Window Buttons */}
        <div className="flex items-center gap-1 bg-surface-dark p-1 rounded-xl border border-border-subtle self-start sm:self-auto text-xs">
          <button
            onClick={() => setTimeWindow('1min')}
            className={`px-3 py-1 rounded-lg font-medium transition-colors ${
              timeWindow === '1min'
                ? 'bg-cyan text-background font-bold shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Last 1 Min
          </button>
          <button
            onClick={() => setTimeWindow('5min')}
            className={`px-3 py-1 rounded-lg font-medium transition-colors ${
              timeWindow === '5min'
                ? 'bg-cyan text-background font-bold shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Last 5 Min
          </button>
          <button
            onClick={() => setTimeWindow('all')}
            className={`px-3 py-1 rounded-lg font-medium transition-colors ${
              timeWindow === 'all'
                ? 'bg-cyan text-background font-bold shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            All Time
          </button>
        </div>
      </div>

      {/* 2x3 Grid of Visualizations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Chart 1: Traffic Density by Direction over Time */}
        <div className="bg-glass-card rounded-2xl p-4 border border-border-subtle shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
              <Layers size={14} className="text-cyan" />
              <span>1. Density by Approach (%)</span>
            </div>
            <span className="text-[10px] text-text-muted font-mono">{timeWindow}</span>
          </div>

          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2D42" />
                <XAxis dataKey="time" tick={{ fill: '#64748B', fontSize: 9 }} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 9 }} tickLine={false} />
                <Tooltip content={<CustomDarkTooltip />} />
                <Area type="monotone" dataKey="northDensity" name="North" stroke="#00D9FF" fill="#00D9FF" fillOpacity={0.15} />
                <Area type="monotone" dataKey="southDensity" name="South" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.15} />
                <Area type="monotone" dataKey="eastDensity" name="East" stroke="#A855F7" fill="#A855F7" fillOpacity={0.15} />
                <Area type="monotone" dataKey="westDensity" name="West" stroke="#FACC15" fill="#FACC15" fillOpacity={0.15} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center gap-3 text-[10px] text-text-muted">
            <span className="flex items-center gap-1"><span className="w-2 h-1 bg-cyan rounded" /> North</span>
            <span className="flex items-center gap-1"><span className="w-2 h-1 bg-blue-500 rounded" /> South</span>
            <span className="flex items-center gap-1"><span className="w-2 h-1 bg-purple-500 rounded" /> East</span>
            <span className="flex items-center gap-1"><span className="w-2 h-1 bg-yellow-400 rounded" /> West</span>
          </div>
        </div>

        {/* Chart 2: Vehicle Count by Category */}
        <div className="bg-glass-card rounded-2xl p-4 border border-border-subtle shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
              <Car size={14} className="text-blue-400" />
              <span>2. Vehicle Count by Category</span>
            </div>
            <span className="text-[10px] text-text-muted font-mono">Active Fleet</span>
          </div>

          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={vehicleCatData} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2D42" />
                <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 9 }} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 9 }} tickLine={false} />
                <Tooltip content={<CustomDarkTooltip />} />
                <Bar dataKey="count" name="Vehicles" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="text-center text-[10px] text-text-muted">
            Multi-class distribution categorized in real-time.
          </div>
        </div>

        {/* Chart 3: Average Waiting Time by Direction */}
        <div className="bg-glass-card rounded-2xl p-4 border border-border-subtle shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
              <Clock size={14} className="text-amber-400" />
              <span>3. Delay Time by Approach (s)</span>
            </div>
            <span className="text-[10px] text-text-muted font-mono">Seconds</span>
          </div>

          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={waitData} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2D42" />
                <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 9 }} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 9 }} tickLine={false} />
                <Tooltip content={<CustomDarkTooltip />} />
                <Bar dataKey="avgWait" name="Avg Wait (s)" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                <Bar dataKey="maxWait" name="Peak Wait (s)" fill="#EF4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center gap-4 text-[10px] text-text-muted">
            <span className="flex items-center gap-1"><span className="w-2 h-2 bg-amber-500 rounded" /> Avg Delay</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 bg-red-500 rounded" /> Max Delay</span>
          </div>
        </div>

        {/* Chart 4: Traffic Flow Over Time */}
        <div className="bg-glass-card rounded-2xl p-4 border border-border-subtle shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
              <TrendingUp size={14} className="text-emerald-400" />
              <span>4. Estimated Traffic Flow Rate</span>
            </div>
            <span className="text-[10px] text-text-muted font-mono">Veh / Min</span>
          </div>

          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="flowGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22C55E" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#22C55E" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2D42" />
                <XAxis dataKey="time" tick={{ fill: '#64748B', fontSize: 9 }} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 9 }} tickLine={false} />
                <Tooltip content={<CustomDarkTooltip />} />
                <Area type="monotone" dataKey="totalFlowRate" name="Flow Rate (veh/min)" stroke="#22C55E" strokeWidth={2} fill="url(#flowGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="text-center text-[10px] text-text-muted">
            Throughput rate calculated continuously based on moving vehicle velocities.
          </div>
        </div>

        {/* Chart 5: Dynamic Green Time Allocation */}
        <div className="bg-glass-card rounded-2xl p-4 border border-border-subtle shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
              <Timer size={14} className="text-cyan" />
              <span>5. Dynamic Green Time Allocation</span>
            </div>
            <span className="text-[10px] text-text-muted font-mono">Seconds</span>
          </div>

          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2D42" />
                <XAxis dataKey="time" tick={{ fill: '#64748B', fontSize: 9 }} tickLine={false} />
                <YAxis domain={[10, 45]} tick={{ fill: '#64748B', fontSize: 9 }} tickLine={false} />
                <Tooltip content={<CustomDarkTooltip />} />
                <Line type="stepAfter" dataKey="allocatedGreen" name="Green Duration (s)" stroke="#00D9FF" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="text-center text-[10px] text-text-muted">
            Green splits dynamically scaled between 10s minimum and 45s maximum.
          </div>
        </div>

        {/* Chart 6: Queue Length Comparison (Current vs Peak) */}
        <div className="bg-glass-card rounded-2xl p-4 border border-border-subtle shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
              <Layers size={14} className="text-purple-400" />
              <span>6. Queue Length Comparison</span>
            </div>
            <span className="text-[10px] text-text-muted font-mono">Vehicles</span>
          </div>

          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={queueData} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2D42" />
                <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 9 }} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 9 }} tickLine={false} />
                <Tooltip content={<CustomDarkTooltip />} />
                <Bar dataKey="currentQueue" name="Current Queue" fill="#A855F7" radius={[4, 4, 0, 0]} />
                <Bar dataKey="peakQueue" name="Peak Queue" fill="#64748B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center gap-4 text-[10px] text-text-muted">
            <span className="flex items-center gap-1"><span className="w-2 h-2 bg-purple-500 rounded" /> Current Queue</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 bg-slate-500 rounded" /> Peak Queue</span>
          </div>
        </div>
      </div>
    </div>
  );
};
