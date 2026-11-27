import React, { useState } from 'react';
import {
  UserCheck,
  ShieldAlert,
  RotateCcw,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { DEMO_PEDESTRIAN_SCENARIOS, VRU_SAFETY_STANDARDS } from '@/data/lab/pedestrianData';

export const PedestrianLab: React.FC = () => {
  const [vehicleDistance, setVehicleDistance] = useState<number>(14.0); // meters (2m to 50m)
  const [showBoxes, setShowBoxes] = useState<boolean>(true);
  const [showIds, setShowIds] = useState<boolean>(true);
  const [showZone, setShowZone] = useState<boolean>(true);
  const [showRiskOverlay, setShowRiskOverlay] = useState<boolean>(true);
  const [selectedPedId, setSelectedPedId] = useState<string>('ped-cross-1');

  // Compute dynamic risk level based on vehicle distance
  const currentRisk: 'safe' | 'caution' | 'critical' =
    vehicleDistance < 6.0 ? 'critical' : vehicleDistance < 18.0 ? 'caution' : 'safe';

  // Ego vehicle assumed speed = 40 km/h (11.1 m/s)
  const currentTtc = (vehicleDistance / 11.1).toFixed(1);

  const selectedPed =
    DEMO_PEDESTRIAN_SCENARIOS.find((p) => p.id === selectedPedId) ||
    DEMO_PEDESTRIAN_SCENARIOS[0];

  const handleReset = () => {
    setVehicleDistance(14.0);
    setShowBoxes(true);
    setShowIds(true);
    setShowZone(true);
    setShowRiskOverlay(true);
    setSelectedPedId('ped-cross-1');
  };

  return (
    <div className="space-y-6">
      {/* Title Card & Reset */}
      <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-pulse shadow-[0_0_8px_#ef4444]" />
              <span className="text-xs font-semibold text-red-400 uppercase tracking-wider">
                Module 05 — Vulnerable Road User (VRU) Protection
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-text-primary mt-1">
              Pedestrian Recognition & Proximity Safety Zones
            </h3>
            <p className="text-sm text-text-secondary mt-1">
              Analyze pedestrian localization in crosswalk corridors, tracking persistence, dynamic Time-to-Collision (TTC), and autonomous emergency braking (AEB) thresholds.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleReset}
              className="px-3 py-1.5 rounded-xl border border-border-subtle bg-surface-dark hover:bg-surface-dark/80 text-text-secondary hover:text-text-primary text-xs flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw size={13} />
              <span>Reset</span>
            </button>
            <Link
              to="/traffic"
              className="px-3.5 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-medium flex items-center gap-1.5 transition-all"
            >
              <span>Traffic Intelligence Signals</span>
              <ExternalLink size={13} />
            </Link>
          </div>
        </div>

        {/* Global Toolbar Controls */}
        <div className="mt-6 pt-5 border-t border-border-subtle/70 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Proximity Distance Slider */}
          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-1.5 sm:col-span-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-text-muted">Simulated Vehicle Proximity to Crosswalk</span>
              <span
                className={`font-mono font-bold ${
                  currentRisk === 'critical'
                    ? 'text-red-400'
                    : currentRisk === 'caution'
                    ? 'text-amber-400'
                    : 'text-emerald-400'
                }`}
              >
                {vehicleDistance.toFixed(1)} m (TTC: {currentTtc}s)
              </span>
            </div>
            <input
              type="range"
              min="2.0"
              max="45.0"
              step="0.5"
              value={vehicleDistance}
              onChange={(e) => setVehicleDistance(parseFloat(e.target.value))}
              className="w-full accent-red-400"
            />
            <div className="flex items-center justify-between text-[10px] text-text-muted">
              <span className="text-red-400 font-semibold">Critical (&lt;6m)</span>
              <span className="text-amber-400 font-semibold">Caution (6–18m)</span>
              <span className="text-emerald-400 font-semibold">Safe (&gt;18m)</span>
            </div>
          </div>

          {/* Feature Toggles */}
          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-2">
            <span className="text-xs font-semibold text-text-muted block">Detection Overlays</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setShowBoxes(!showBoxes)}
                className={`py-1 px-2 rounded text-xs border font-medium transition-all ${
                  showBoxes
                    ? 'bg-red-500/20 border-red-400 text-red-300 font-bold'
                    : 'bg-surface-card border-border-subtle text-text-muted'
                }`}
              >
                Boxes
              </button>
              <button
                onClick={() => setShowIds(!showIds)}
                className={`py-1 px-2 rounded text-xs border font-medium transition-all ${
                  showIds
                    ? 'bg-cyan/20 border-cyan text-cyan font-bold'
                    : 'bg-surface-card border-border-subtle text-text-muted'
                }`}
              >
                Track IDs
              </button>
            </div>
          </div>

          {/* Safety Zone Toggles */}
          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-2">
            <span className="text-xs font-semibold text-text-muted block">Hazard Zones</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setShowZone(!showZone)}
                className={`py-1 px-2 rounded text-xs border font-medium transition-all ${
                  showZone
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                    : 'bg-surface-card border-border-subtle text-text-muted'
                }`}
              >
                Corridor
              </button>
              <button
                onClick={() => setShowRiskOverlay(!showRiskOverlay)}
                className={`py-1 px-2 rounded text-xs border font-medium transition-all ${
                  showRiskOverlay
                    ? 'bg-red-500/20 border-red-400 text-red-300 font-bold'
                    : 'bg-surface-card border-border-subtle text-text-muted'
                }`}
              >
                Risk Overlay
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Scene & Pedestrian Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Intersection Crosswalk Viewport (7 cols) */}
        <div className="lg:col-span-7 bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
            <div className="flex items-center gap-2">
              <UserCheck size={18} className="text-red-400" />
              <h4 className="text-base font-bold text-text-primary">
                Crosswalk Safety Zone Viewport
              </h4>
            </div>

            {/* Current Proximity Status Badge */}
            <div
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                currentRisk === 'critical'
                  ? 'bg-red-500/20 text-red-400 border border-red-500/40 animate-pulse'
                  : currentRisk === 'caution'
                  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                  : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
              }`}
            >
              <ShieldAlert size={13} />
              <span className="uppercase">
                {currentRisk === 'critical'
                  ? 'AEB EMERGENCY BRAKE TRIGGERED'
                  : currentRisk === 'caution'
                  ? 'CAUTION: DECELERATING'
                  : 'SAFE PROXIMITY'}
              </span>
            </div>
          </div>

          {/* SVG Crosswalk Scene */}
          <div className="relative w-full aspect-[16/9] bg-surface-dark rounded-xl border border-border-subtle overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 600 360">
              {/* Road Asphalt */}
              <rect x="0" y="40" width="600" height="280" fill="#0c1322" />

              {/* Sidewalks */}
              <rect x="0" y="0" width="600" height="40" fill="#1e293b" />
              <rect x="0" y="320" width="600" height="40" fill="#1e293b" />

              {/* Crosswalk Zebra Stripes */}
              <g opacity="0.45">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((i) => (
                  <rect key={i} x="360" y={40 + i * 18} width="50" height="10" fill="#ffffff" />
                ))}
              </g>

              {/* Crosswalk Hazard Safety Zone Corridor */}
              {showZone && (
                <rect
                  x="340"
                  y="35"
                  width="90"
                  height="290"
                  fill="rgba(239, 68, 68, 0.08)"
                  stroke="#EF4444"
                  strokeWidth="1.5"
                  strokeDasharray="4, 4"
                />
              )}

              {/* Lane Markings */}
              <line x1="0" y1="180" x2="600" y2="180" stroke="#facc15" strokeWidth="2" strokeDasharray="12, 10" />

              {/* Pedestrian Instances */}
              {[
                { id: 'ped-cross-1', x: 375, y: 130, label: 'PED-101', conf: '94%' },
                { id: 'ped-cross-2', x: 390, y: 220, label: 'PED-102', conf: '88%' },
                { id: 'ped-curb-1', x: 370, y: 25, label: 'PED-103', conf: '91%' },
                { id: 'ped-side-1', x: 220, y: 22, label: 'PED-104', conf: '85%' },
              ].map((ped) => {
                const isSelected = ped.id === selectedPedId;
                return (
                  <g
                    key={ped.id}
                    onClick={() => setSelectedPedId(ped.id)}
                    className="cursor-pointer"
                  >
                    {/* Pedestrian Icon Silhouette */}
                    <circle cx={ped.x} cy={ped.y} r="6" fill="#EF4444" />
                    <line x1={ped.x} y1={ped.y + 6} x2={ped.x} y2={ped.y + 20} stroke="#EF4444" strokeWidth="2.5" />

                    {/* Bounding Box */}
                    {showBoxes && (
                      <rect
                        x={ped.x - 14}
                        y={ped.y - 12}
                        width="28"
                        height="38"
                        fill="rgba(239, 68, 68, 0.15)"
                        stroke="#EF4444"
                        strokeWidth={isSelected ? '2' : '1'}
                      />
                    )}

                    {/* Tracking ID & Confidence Label */}
                    {showIds && (
                      <text
                        x={ped.x - 14}
                        y={ped.y - 15}
                        fill="#EF4444"
                        fontSize="8"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        {ped.label} ({ped.conf})
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Ego Approaching Vehicle (Position changes with vehicleDistance) */}
              {/* x goes from 330 (2m away) back to 60 (45m away) */}
              {(() => {
                const vehicleX = Math.max(50, 340 - vehicleDistance * 6.5);
                return (
                  <g transform={`translate(${vehicleX}, 220)`}>
                    {/* Vehicle Body */}
                    <rect
                      x="-40"
                      y="-18"
                      width="80"
                      height="36"
                      rx="4"
                      fill="#3B82F6"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                    <circle cx="-25" cy="18" r="5" fill="#000000" />
                    <circle cx="25" cy="18" r="5" fill="#000000" />
                    <circle cx="38" cy="-5" r="3" fill="#facc15" />
                    <circle cx="38" cy="5" r="3" fill="#facc15" />

                    {/* Proximity Laser Beam Line to Crosswalk */}
                    <line
                      x1="40"
                      y1="0"
                      x2={340 - vehicleX}
                      y2="0"
                      stroke={currentRisk === 'critical' ? '#EF4444' : currentRisk === 'caution' ? '#F59E0B' : '#22C55E'}
                      strokeWidth="2"
                      strokeDasharray="4, 3"
                    />

                    {/* Proximity Distance Label */}
                    <text
                      x="45"
                      y="-6"
                      fill="#ffffff"
                      fontSize="9"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      d = {vehicleDistance.toFixed(1)}m
                    </text>
                  </g>
                );
              })()}
            </svg>

            {/* Instruction Banner */}
            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[11px] text-text-muted bg-surface-card/85 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border-subtle/50">
              <span>Click any pedestrian to inspect tracking details</span>
              <span className="font-mono text-red-400">Target: {selectedPed.trackingId}</span>
            </div>
          </div>

          {/* Selected Pedestrian Detail Card */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
              <div className="text-[10px] text-text-muted uppercase">Target Tracking ID</div>
              <div className="text-sm font-bold text-red-400 font-mono mt-0.5">
                {selectedPed.trackingId}
              </div>
            </div>
            <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
              <div className="text-[10px] text-text-muted uppercase">Corridor Position</div>
              <div className="text-sm font-bold text-text-primary mt-0.5">
                {selectedPed.crosswalkState}
              </div>
            </div>
            <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
              <div className="text-[10px] text-text-muted uppercase">Walking Speed</div>
              <div className="text-sm font-bold text-cyan font-mono mt-0.5">
                {selectedPed.speedKmh} km/h
              </div>
            </div>
            <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
              <div className="text-[10px] text-text-muted uppercase">Intervention Action</div>
              <div className="text-xs font-semibold text-text-primary mt-0.5 truncate">
                {selectedPed.recommendedAction.split('-')[0]}
              </div>
            </div>
          </div>
        </div>

        {/* Right: VRU Safety Standards & Action Logic (5 cols) */}
        <div className="lg:col-span-5 bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
            <div className="flex items-center gap-2">
              <ShieldAlert size={16} className="text-red-400" />
              <h4 className="text-base font-bold text-text-primary">
                VRU Safety Standards
              </h4>
            </div>
            <span className="text-xs font-mono text-cyan">ISO 26262</span>
          </div>

          {/* Safety Standards Cards */}
          <div className="space-y-3">
            {VRU_SAFETY_STANDARDS.map((std, idx) => (
              <div key={idx} className="bg-surface-dark p-3 rounded-xl border border-border-subtle space-y-1.5">
                <div className="text-xs font-bold text-text-primary">{std.title}</div>
                <div className="font-mono text-xs text-red-400 bg-surface-card p-1.5 rounded border border-border-subtle/50">
                  {std.formula}
                </div>
                <p className="text-[11px] text-text-secondary leading-relaxed">
                  {std.details}
                </p>
              </div>
            ))}
          </div>

          {/* Educational Disclaimer */}
          <div className="text-[11px] text-text-muted italic flex items-center gap-1.5 pt-2 border-t border-border-subtle/60">
            <Sparkles size={12} className="text-red-400 flex-shrink-0" />
            <span>Educational simulation only; not a certified safety system or guarantee of collision avoidance.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
