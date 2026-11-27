import React, { useState } from 'react';
import {
  Spline,
  AlertTriangle,
  RotateCcw,
  CheckCircle2,
  Info,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { LANE_COMPARISON_TABLE } from '@/data/lab/laneData';

export const LaneDetectionLab: React.FC = () => {
  const [lateralOffset, setLateralOffset] = useState<number>(0.0); // meters (-1.0 to +1.0)
  const [showBoundaries, setShowBoundaries] = useState<boolean>(true);
  const [showROI, setShowROI] = useState<boolean>(true);
  const [edgeMode, setEdgeMode] = useState<boolean>(false);
  const [enableLDW, setEnableLDW] = useState<boolean>(true);

  // Lane departure threshold: 0.50m
  const isDepartingLeft = lateralOffset < -0.45;
  const isDepartingRight = lateralOffset > 0.45;
  const isWarningTriggered = enableLDW && (isDepartingLeft || isDepartingRight);

  const handleReset = () => {
    setLateralOffset(0.0);
    setShowBoundaries(true);
    setShowROI(true);
    setEdgeMode(false);
    setEnableLDW(true);
  };

  // SVG coordinate calculations for road and vehicle
  // Canvas width: 600, height: 360
  // Lane Center is at X = 300
  // Left boundary is at X = 200, Right boundary is at X = 400 (lane width = 200px = ~3.6m real world)
  // Vehicle pixel offset: lateralOffset * 90px (where 1.0m ≈ 90px)
  const vehicleCenterX = 300 + lateralOffset * 90;

  return (
    <div className="space-y-6">
      {/* Title Card & Reset */}
      <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_#f59e0b]" />
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                Module 04 — Autonomous Perception & Guidance
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-text-primary mt-1">
              Lane Detection & Departure Warning (LDW) Lab
            </h3>
            <p className="text-sm text-text-secondary mt-1">
              Analyze computer vision pipelines for roadway boundary segmentation, Region of Interest (ROI) filtering, and lateral trajectory alignment.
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
              to="/simulation"
              className="px-3.5 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-medium flex items-center gap-1.5 transition-all"
            >
              <span>Open Live Simulation</span>
              <ExternalLink size={13} />
            </Link>
          </div>
        </div>

        {/* Global Toolbar Controls */}
        <div className="mt-6 pt-5 border-t border-border-subtle/70 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Lateral Steering Slider */}
          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-1.5 sm:col-span-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-text-muted">Vehicle Lateral Alignment</span>
              <span
                className={`font-mono font-bold ${
                  isWarningTriggered
                    ? 'text-red-400'
                    : Math.abs(lateralOffset) < 0.2
                    ? 'text-emerald-400'
                    : 'text-amber-400'
                }`}
              >
                {lateralOffset > 0 ? `+${lateralOffset.toFixed(2)}m (Right)` : `${lateralOffset.toFixed(2)}m (Left)`}
              </span>
            </div>
            <input
              type="range"
              min="-1.0"
              max="1.0"
              step="0.05"
              value={lateralOffset}
              onChange={(e) => setLateralOffset(parseFloat(e.target.value))}
              className="w-full accent-amber-400"
            />
            <div className="flex items-center justify-between text-[10px] text-text-muted">
              <span>← Steer Left (-1.0m)</span>
              <span>Centered (0.0m)</span>
              <span>Steer Right (+1.0m) →</span>
            </div>
          </div>

          {/* Feature Toggles */}
          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-2">
            <span className="text-xs font-semibold text-text-muted block">Visual Overlays</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setShowBoundaries(!showBoundaries)}
                className={`py-1 px-2 rounded text-xs border font-medium transition-all ${
                  showBoundaries
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                    : 'bg-surface-card border-border-subtle text-text-muted'
                }`}
              >
                Boundaries
              </button>
              <button
                onClick={() => setShowROI(!showROI)}
                className={`py-1 px-2 rounded text-xs border font-medium transition-all ${
                  showROI
                    ? 'bg-cyan/20 border-cyan text-cyan font-bold'
                    : 'bg-surface-card border-border-subtle text-text-muted'
                }`}
              >
                ROI Mask
              </button>
            </div>
          </div>

          {/* Mode Toggles */}
          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-2">
            <span className="text-xs font-semibold text-text-muted block">Detection Pipeline</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setEdgeMode(!edgeMode)}
                className={`py-1 px-2 rounded text-xs border font-medium transition-all ${
                  edgeMode
                    ? 'bg-purple-500/20 border-purple-400 text-purple-300 font-bold'
                    : 'bg-surface-card border-border-subtle text-text-muted'
                }`}
              >
                {edgeMode ? 'Canny Edges' : 'RGB Camera'}
              </button>
              <button
                onClick={() => setEnableLDW(!enableLDW)}
                className={`py-1 px-2 rounded text-xs border font-medium transition-all ${
                  enableLDW
                    ? 'bg-red-500/20 border-red-400 text-red-300 font-bold'
                    : 'bg-surface-card border-border-subtle text-text-muted'
                }`}
              >
                LDW Alert
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Scene & Lateral Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Lane Viewport (7 cols) */}
        <div className="lg:col-span-7 bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
            <div className="flex items-center gap-2">
              <Spline size={18} className="text-amber-400" />
              <h4 className="text-base font-bold text-text-primary">
                Lane Segmentation Perspective Canvas
              </h4>
            </div>

            {/* Departure Warning Banner Pill */}
            {isWarningTriggered ? (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/40 text-xs font-bold animate-pulse">
                <AlertTriangle size={13} />
                <span>LANE DEPARTURE WARNING</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-semibold">
                <CheckCircle2 size={13} />
                <span>Lane Aligned (Safe)</span>
              </div>
            )}
          </div>

          {/* SVG Road Perspective Viewport */}
          <div
            className={`relative w-full aspect-[16/9] rounded-xl border border-border-subtle overflow-hidden transition-colors ${
              edgeMode ? 'bg-black' : 'bg-[#080d1a]'
            }`}
          >
            <svg className="w-full h-full" viewBox="0 0 600 360">
              {/* Sky / Horizon in normal mode */}
              {!edgeMode && (
                <rect x="0" y="0" width="600" height="90" fill="#050811" />
              )}

              {/* Asphalt Road Surface */}
              <polygon
                points="240,90 360,90 560,360 40,360"
                fill={edgeMode ? '#0f172a' : '#111927'}
                stroke={edgeMode ? '#334155' : 'none'}
              />

              {/* Region of Interest (ROI) Trapezoid Mask */}
              {showROI && (
                <polygon
                  points="250,110 350,110 520,340 80,340"
                  fill="rgba(0, 217, 255, 0.08)"
                  stroke="#00D9FF"
                  strokeWidth="1.5"
                  strokeDasharray="6, 4"
                />
              )}

              {/* Centerline Dash Marking */}
              <line
                x1="300"
                y1="90"
                x2="300"
                y2="360"
                stroke={edgeMode ? '#00D9FF' : '#facc15'}
                strokeWidth={edgeMode ? '2' : '3'}
                strokeDasharray="14, 14"
              />

              {/* Left Lane Boundary Spline */}
              {showBoundaries && (
                <line
                  x1="240"
                  y1="90"
                  x2="90"
                  y2="360"
                  stroke={isDepartingLeft && enableLDW ? '#EF4444' : '#22C55E'}
                  strokeWidth={isDepartingLeft && enableLDW ? '4' : '3'}
                />
              )}

              {/* Right Lane Boundary Spline */}
              {showBoundaries && (
                <line
                  x1="360"
                  y1="90"
                  x2="510"
                  y2="360"
                  stroke={isDepartingRight && enableLDW ? '#EF4444' : '#22C55E'}
                  strokeWidth={isDepartingRight && enableLDW ? '4' : '3'}
                />
              )}

              {/* Ego Vehicle Representation */}
              <g transform={`translate(${vehicleCenterX}, 290)`}>
                {/* Vehicle Chassis */}
                <rect
                  x="-28"
                  y="-45"
                  width="56"
                  height="80"
                  rx="8"
                  fill={isWarningTriggered ? '#EF4444' : '#3B82F6'}
                  stroke="#ffffff"
                  strokeWidth="1.5"
                  opacity="0.9"
                />
                {/* Windshield */}
                <rect x="-20" y="-30" width="40" height="18" rx="3" fill="#080D18" opacity="0.8" />
                {/* Rear Window */}
                <rect x="-18" y="15" width="36" height="12" rx="2" fill="#080D18" opacity="0.8" />
                {/* Headlights */}
                <circle cx="-20" cy="-40" r="3" fill="#facc15" />
                <circle cx="20" cy="-40" r="3" fill="#facc15" />
                {/* Vehicle Centerline Crosshair */}
                <line x1="0" y1="-55" x2="0" y2="45" stroke="#00D9FF" strokeWidth="1" strokeDasharray="3, 2" />
              </g>

              {/* Lateral Deviation Measurement Line */}
              <line
                x1="300"
                y1="345"
                x2={vehicleCenterX}
                y2="345"
                stroke={isWarningTriggered ? '#EF4444' : '#00D9FF'}
                strokeWidth="2"
              />
              <circle cx="300" cy="345" r="3" fill="#facc15" />
              <circle cx={vehicleCenterX} cy="345" r="3" fill="#00D9FF" />
            </svg>

            {/* Interactive Overlay Info */}
            <div className="absolute top-3 left-3 bg-surface-card/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border-subtle text-xs space-y-0.5">
              <div className="text-[10px] text-text-muted uppercase">Lateral Position</div>
              <div className="font-mono text-text-primary font-bold">
                Offset: {lateralOffset.toFixed(2)}m from Center
              </div>
            </div>
          </div>

          {/* Telemetry Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
              <div className="text-[10px] text-text-muted uppercase">Lane Width</div>
              <div className="text-sm font-bold text-text-primary font-mono mt-0.5">3.60 m</div>
            </div>
            <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
              <div className="text-[10px] text-text-muted uppercase">Center Offset</div>
              <div className="text-sm font-bold text-cyan font-mono mt-0.5">
                {Math.abs(lateralOffset).toFixed(2)} m
              </div>
            </div>
            <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
              <div className="text-[10px] text-text-muted uppercase">Tolerance Limit</div>
              <div className="text-sm font-bold text-amber-400 font-mono mt-0.5">±0.45 m</div>
            </div>
            <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
              <div className="text-[10px] text-text-muted uppercase">System Status</div>
              <div className="text-sm font-bold text-emerald-400 mt-0.5">
                {isWarningTriggered ? 'LDW ACTIVE' : 'NOMINAL'}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Classical vs Deep Learning Comparison (5 cols) */}
        <div className="lg:col-span-5 bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
            <div className="flex items-center gap-2">
              <Info size={16} className="text-amber-400" />
              <h4 className="text-base font-bold text-text-primary">
                Classical vs Deep Learning
              </h4>
            </div>
            <span className="text-xs font-mono text-cyan">Tech Comparison</span>
          </div>

          {/* Comparison Table */}
          <div className="space-y-3">
            {LANE_COMPARISON_TABLE.map((item, idx) => (
              <div key={idx} className="bg-surface-dark p-3 rounded-xl border border-border-subtle space-y-1.5">
                <div className="text-xs font-bold text-text-primary">{item.attribute}</div>
                <div className="grid grid-cols-2 gap-2 text-[11px] leading-relaxed">
                  <div className="bg-surface-card p-2 rounded text-text-secondary border border-border-subtle/40">
                    <span className="text-[9px] font-bold text-text-muted block uppercase">Classical:</span>
                    {item.classical}
                  </div>
                  <div className="bg-cyan/5 p-2 rounded text-cyan-200 border border-cyan/20">
                    <span className="text-[9px] font-bold text-cyan block uppercase">Deep Learning:</span>
                    {item.deepLearning}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-[11px] text-text-muted italic flex items-center gap-1.5 pt-2 border-t border-border-subtle/60">
            <Sparkles size={12} className="text-amber-400 flex-shrink-0" />
            <span>Conceptual demonstration; classical edge heuristics simulated for instructional purposes.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
