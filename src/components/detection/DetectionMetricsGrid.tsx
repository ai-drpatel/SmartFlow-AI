import React from 'react';
import {
  Scan,
  Car,
  Users,
  Bus,
  Truck,
  Bike,
  Gauge,
} from 'lucide-react';
import { DetectionStats } from '@/types/detection';

interface DetectionMetricsGridProps {
  stats: DetectionStats;
}

export const DetectionMetricsGrid: React.FC<DetectionMetricsGridProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
      {/* Total Objects */}
      <div className="bg-glass-card rounded-xl p-3 border border-border-subtle">
        <div className="flex items-center justify-between text-text-muted mb-1">
          <span className="text-[10px] uppercase font-bold tracking-wider">Total</span>
          <Scan size={14} className="text-cyan" />
        </div>
        <div className="text-xl font-bold font-mono text-cyan">{stats.total}</div>
        <span className="text-[10px] text-text-secondary">active tracks</span>
      </div>

      {/* Vehicles Total */}
      <div className="bg-glass-card rounded-xl p-3 border border-border-subtle">
        <div className="flex items-center justify-between text-text-muted mb-1">
          <span className="text-[10px] uppercase font-bold tracking-wider">Vehicles</span>
          <Car size={14} className="text-blue-400" />
        </div>
        <div className="text-xl font-bold font-mono text-text-primary">
          {stats.vehiclesTotal}
        </div>
        <span className="text-[10px] text-text-secondary">motorized</span>
      </div>

      {/* Pedestrians */}
      <div className="bg-glass-card rounded-xl p-3 border border-border-subtle">
        <div className="flex items-center justify-between text-text-muted mb-1">
          <span className="text-[10px] uppercase font-bold tracking-wider">Pedestrians</span>
          <Users size={14} className="text-emerald-400" />
        </div>
        <div className="text-xl font-bold font-mono text-emerald-400">
          {stats.pedestriansTotal}
        </div>
        <span className="text-[10px] text-text-secondary">vulnerable</span>
      </div>

      {/* Cars */}
      <div className="bg-glass-card rounded-xl p-3 border border-border-subtle">
        <div className="flex items-center justify-between text-text-muted mb-1">
          <span className="text-[10px] uppercase font-bold tracking-wider">Cars</span>
          <Car size={14} className="text-cyan" />
        </div>
        <div className="text-xl font-bold font-mono text-text-primary">
          {stats.byClass.car || 0}
        </div>
        <span className="text-[10px] text-text-secondary">sedans/SUVs</span>
      </div>

      {/* Buses */}
      <div className="bg-glass-card rounded-xl p-3 border border-border-subtle">
        <div className="flex items-center justify-between text-text-muted mb-1">
          <span className="text-[10px] uppercase font-bold tracking-wider">Buses</span>
          <Bus size={14} className="text-amber-400" />
        </div>
        <div className="text-xl font-bold font-mono text-text-primary">
          {stats.byClass.bus || 0}
        </div>
        <span className="text-[10px] text-text-secondary">transit</span>
      </div>

      {/* Trucks */}
      <div className="bg-glass-card rounded-xl p-3 border border-border-subtle">
        <div className="flex items-center justify-between text-text-muted mb-1">
          <span className="text-[10px] uppercase font-bold tracking-wider">Trucks</span>
          <Truck size={14} className="text-purple-400" />
        </div>
        <div className="text-xl font-bold font-mono text-text-primary">
          {stats.byClass.truck || 0}
        </div>
        <span className="text-[10px] text-text-secondary">freight</span>
      </div>

      {/* Motorcycles & Autos */}
      <div className="bg-glass-card rounded-xl p-3 border border-border-subtle">
        <div className="flex items-center justify-between text-text-muted mb-1">
          <span className="text-[10px] uppercase font-bold tracking-wider">2/3-Wheelers</span>
          <Bike size={14} className="text-yellow-400" />
        </div>
        <div className="text-xl font-bold font-mono text-text-primary">
          {(stats.byClass.motorcycle || 0) + (stats.byClass.autorickshaw || 0)}
        </div>
        <span className="text-[10px] text-text-secondary">bikes & autos</span>
      </div>

      {/* Mean Confidence */}
      <div className="bg-glass-card rounded-xl p-3 border border-border-subtle">
        <div className="flex items-center justify-between text-text-muted mb-1">
          <span className="text-[10px] uppercase font-bold tracking-wider">Mean Conf</span>
          <Gauge size={14} className="text-cyan" />
        </div>
        <div className="text-xl font-bold font-mono text-cyan">
          {(stats.avgConfidence * 100).toFixed(0)}%
        </div>
        <span className="text-[10px] text-text-secondary">mAP precision</span>
      </div>
    </div>
  );
};
