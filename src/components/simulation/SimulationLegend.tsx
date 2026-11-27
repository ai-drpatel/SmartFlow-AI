import React from 'react';
import {
  Car,
  Bus,
  Truck,
  Bike,
  Siren,
  HelpCircle,
  Compass,
} from 'lucide-react';

export const SimulationLegend: React.FC = () => {
  return (
    <div className="bg-glass-card rounded-xl p-4 border border-border-subtle flex flex-col h-[320px] overflow-y-auto">
      {/* Header */}
      <div className="flex items-center gap-2 pb-3 border-b border-border-subtle/70 flex-shrink-0">
        <HelpCircle size={16} className="text-cyan" />
        <h3 className="text-sm font-semibold text-text-primary">Simulation Legend & Rules</h3>
      </div>

      <div className="space-y-4 mt-3 text-xs">
        {/* Road & Driving System */}
        <div>
          <h4 className="font-semibold text-text-primary mb-1.5 flex items-center gap-1.5">
            <Compass size={13} className="text-cyan" /> India Left-Hand Traffic (LHT)
          </h4>
          <p className="text-text-secondary text-[11px] leading-relaxed">
            Vehicles drive on the left side of the road. Divided by a double yellow solid line.
          </p>
          <div className="mt-1.5 grid grid-cols-3 gap-1.5 text-[11px] text-text-muted font-mono">
            <div className="bg-surface-dark p-1.5 rounded border border-border-subtle text-center">
              <span className="text-cyan font-bold block">Lane 0 (Outer)</span>
              <span>Left Turn</span>
            </div>
            <div className="bg-surface-dark p-1.5 rounded border border-border-subtle text-center">
              <span className="text-cyan font-bold block">Lane 1 (Mid)</span>
              <span>Straight</span>
            </div>
            <div className="bg-surface-dark p-1.5 rounded border border-border-subtle text-center">
              <span className="text-cyan font-bold block">Lane 2 (Inner)</span>
              <span>Right Turn</span>
            </div>
          </div>
        </div>

        {/* Vehicle Fleet */}
        <div>
          <h4 className="font-semibold text-text-primary mb-1.5">Vehicle Categories</h4>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="flex items-center gap-2">
              <Car size={14} className="text-blue-400" />
              <span className="text-text-secondary">Car — Moderate speed & acceleration</span>
            </div>
            <div className="flex items-center gap-2">
              <Bus size={14} className="text-amber-400" />
              <span className="text-text-secondary">Bus — Long vehicle, slower braking</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck size={14} className="text-purple-400" />
              <span className="text-text-secondary">Truck — Heavy freight, lower top speed</span>
            </div>
            <div className="flex items-center gap-2">
              <Bike size={14} className="text-emerald-400" />
              <span className="text-text-secondary">Motorcycle — Agile, rapid acceleration</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block" />
              <span className="text-text-secondary">Auto-Rickshaw — 3-wheeler Indian cab</span>
            </div>
            <div className="flex items-center gap-2">
              <Siren size={14} className="text-red-400" />
              <span className="text-text-secondary font-medium text-red-300">Ambulance — Priority preemption</span>
            </div>
          </div>
        </div>

        {/* Signals */}
        <div>
          <h4 className="font-semibold text-text-primary mb-1.5">Traffic & Pedestrian Signals</h4>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-traffic-red shadow-[0_0_6px_#EF4444]" />
              <span className="text-text-secondary">RED — Stop behind thick white line</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-traffic-green shadow-[0_0_6px_#22C55E]" />
              <span className="text-text-secondary">GREEN — Clear to enter intersection</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-traffic-amber shadow-[0_0_6px_#F59E0B]" />
              <span className="text-text-secondary">YELLOW — Prepare to stop / clear box</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-1 py-0.5 rounded text-[9px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                WALK
              </span>
              <span className="text-text-secondary">Crosswalk active for pedestrians</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
