import React, { useRef, useEffect } from 'react';
import {
  Crosshair,
  AlertTriangle,
} from 'lucide-react';
import { SimulationEngine } from '@/engine/SimulationEngine';
import { useAutonomousStore } from '@/stores/autonomousStore';
import {
  AutonomousVehicleTelemetry,
  PerceivedEntity,
  BehaviorPrediction,
  PathPlanningState,
} from '@/types/autonomous';
import { Point } from '@/types/simulation';

interface AutonomousSimulatorViewProps {
  engine: SimulationEngine;
  telemetry: AutonomousVehicleTelemetry | null;
  perceptions: PerceivedEntity[];
  predictions: BehaviorPrediction[];
  pathPlanning: PathPlanningState | null;
  virtualObstacle: Point | null;
  onToggleObstacle: (pt: Point | null) => void;
}

export const AutonomousSimulatorView: React.FC<AutonomousSimulatorViewProps> = ({
  engine,
  telemetry,
  perceptions,
  predictions,
  pathPlanning,
  virtualObstacle,
  onToggleObstacle,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const {
    showBoundingBoxes,
    showTrackingIds,
    showSensorRays,
    showPredictedTrajectory,
    toggleOption,
  } = useAutonomousStore();

  // Attach simulation canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    engine.attachCanvas(canvas);
    if (!engine.isEngineRunning()) {
      engine.start();
    }

    return () => {
      engine.detachCanvas();
    };
  }, [engine]);

  // Handle Canvas Resize
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const w = Math.round(rect.width);
        const h = Math.round(rect.width * 0.65);
        if (w > 0 && h > 0) {
          engine.resize(w, h);
        }
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [engine]);

  // Click on canvas to place virtual obstacle in intersection
  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (virtualObstacle) {
      onToggleObstacle(null); // Clear obstacle
    } else {
      onToggleObstacle({ x, y });
    }
  };

  return (
    <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle shadow-xl space-y-4">
      {/* Viewport Top Header & Toggles */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border-subtle/70 pb-3">
        <div className="flex items-center gap-2">
          <Crosshair size={18} className="text-cyan" />
          <h3 className="text-base font-bold text-text-primary">
            Autonomous Driving Perception & Trajectory Viewport
          </h3>
        </div>

        {/* Overlay Toggles */}
        <div className="flex items-center gap-1.5 flex-wrap text-xs">
          <button
            onClick={() => toggleOption('showBoundingBoxes')}
            className={`px-2 py-1 rounded border transition-all ${
              showBoundingBoxes
                ? 'bg-cyan/20 border-cyan text-cyan font-bold'
                : 'bg-surface-dark border-border-subtle text-text-muted'
            }`}
          >
            BBoxes
          </button>
          <button
            onClick={() => toggleOption('showTrackingIds')}
            className={`px-2 py-1 rounded border transition-all ${
              showTrackingIds
                ? 'bg-cyan/20 border-cyan text-cyan font-bold'
                : 'bg-surface-dark border-border-subtle text-text-muted'
            }`}
          >
            Track IDs
          </button>
          <button
            onClick={() => toggleOption('showSensorRays')}
            className={`px-2 py-1 rounded border transition-all ${
              showSensorRays
                ? 'bg-purple-500/20 border-purple-400 text-purple-300 font-bold'
                : 'bg-surface-dark border-border-subtle text-text-muted'
            }`}
          >
            LiDAR/Radar FOV
          </button>
          <button
            onClick={() => toggleOption('showPredictedTrajectory')}
            className={`px-2 py-1 rounded border transition-all ${
              showPredictedTrajectory
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold'
                : 'bg-surface-dark border-border-subtle text-text-muted'
            }`}
          >
            Predictions
          </button>
          <button
            onClick={() => onToggleObstacle(virtualObstacle ? null : { x: 400, y: 300 })}
            className={`px-2 py-1 rounded border transition-all flex items-center gap-1 ${
              virtualObstacle
                ? 'bg-red-500 text-white border-red-400 font-bold shadow-[0_0_8px_rgba(239,68,68,0.4)]'
                : 'bg-surface-dark border-border-subtle text-text-muted hover:text-amber-400'
            }`}
          >
            <AlertTriangle size={12} />
            <span>{virtualObstacle ? 'Clear Obstacle' : '+ Test Obstacle'}</span>
          </button>
        </div>
      </div>

      {/* Main Canvas Container with SVG Visual HUD Overlay */}
      <div
        ref={containerRef}
        onClick={handleCanvasClick}
        className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-border-subtle bg-[#080d1a] cursor-crosshair shadow-inner"
      >
        {/* Background Simulation Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

        {/* Foreground SVG Perception & Trajectory HUD */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {/* 1. Planned Path Waypoint Trajectory */}
          {pathPlanning && pathPlanning.waypoints.length > 1 && (
            <g>
              <polyline
                points={pathPlanning.waypoints.map((p) => `${p.x},${p.y}`).join(' ')}
                fill="none"
                stroke="#00D9FF"
                strokeWidth="2.5"
                strokeDasharray="6, 4"
                opacity="0.75"
              />
              {pathPlanning.waypoints.map((wp, idx) => (
                <circle
                  key={idx}
                  cx={wp.x}
                  cy={wp.y}
                  r={idx === pathPlanning.currentWaypointIdx ? 4 : 2}
                  fill={idx === pathPlanning.currentWaypointIdx ? '#00D9FF' : '#ffffff'}
                  opacity={idx === pathPlanning.currentWaypointIdx ? 1 : 0.4}
                />
              ))}
            </g>
          )}

          {/* 2. Ego Vehicle Sensor Field-of-View & Target Ring */}
          {telemetry && (
            <g transform={`translate(${telemetry.pos.x}, ${telemetry.pos.y})`}>
              {/* Ego Vehicle Target Ring Reticle */}
              <circle cx="0" cy="0" r="26" fill="none" stroke="#00D9FF" strokeWidth="1.8" strokeDasharray="5, 3" />
              <circle cx="0" cy="0" r="32" fill="none" stroke="#00D9FF" strokeWidth="0.8" opacity="0.4" />

              {/* Sensor Rays & FOV Cone */}
              {showSensorRays && (
                <g transform={`rotate(${telemetry.headingDeg})`}>
                  {/* Front Radar Long-Range Cone */}
                  <polygon
                    points="0,0 -40,-180 40,-180"
                    fill="rgba(0, 217, 255, 0.08)"
                    stroke="#00D9FF"
                    strokeWidth="1"
                    strokeDasharray="4, 4"
                  />
                  {/* LiDAR 360° Perimeter Ring */}
                  <circle cx="0" cy="0" r="120" fill="none" stroke="#A855F7" strokeWidth="0.8" strokeDasharray="4, 4" opacity="0.4" />
                </g>
              )}

              {/* Ego Label Pill */}
              <text
                x="0"
                y="-36"
                textAnchor="middle"
                fill="#00D9FF"
                fontSize="9"
                fontWeight="black"
                fontFamily="monospace"
              >
                EGO ({telemetry.drivingState})
              </text>
            </g>
          )}

          {/* 3. Perceived Objects Bounding Boxes & Distance Vectors */}
          {showBoundingBoxes &&
            perceptions.map((entity) => (
              <g key={entity.id}>
                {/* Distance Vector Line from Ego to Perceived Entity */}
                {telemetry && (
                  <line
                    x1={telemetry.pos.x}
                    y1={telemetry.pos.y}
                    x2={entity.pos.x}
                    y2={entity.pos.y}
                    stroke={entity.riskLevel === 'critical' ? '#EF4444' : entity.riskLevel === 'caution' ? '#F59E0B' : '#00D9FF'}
                    strokeWidth="1"
                    strokeDasharray="3, 3"
                    opacity="0.4"
                  />
                )}

                {/* Bounding Box */}
                <rect
                  x={entity.bbox.x}
                  y={entity.bbox.y}
                  width={entity.bbox.w}
                  height={entity.bbox.h}
                  fill={entity.riskLevel === 'critical' ? 'rgba(239,68,68,0.2)' : 'rgba(0,217,255,0.1)'}
                  stroke={entity.riskLevel === 'critical' ? '#EF4444' : entity.riskLevel === 'caution' ? '#F59E0B' : '#00D9FF'}
                  strokeWidth="1.5"
                  rx="2"
                />

                {/* Tracking ID & Distance Label */}
                {showTrackingIds && (
                  <text
                    x={entity.bbox.x}
                    y={entity.bbox.y - 4}
                    fill={entity.riskLevel === 'critical' ? '#EF4444' : '#00D9FF'}
                    fontSize="8"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {entity.id.slice(0, 8)} ({entity.relDistanceMeters}m)
                  </text>
                )}
              </g>
            ))}

          {/* 4. Behavior Prediction Trajectories */}
          {showPredictedTrajectory &&
            predictions.map((pred) => (
              <g key={pred.entityId}>
                <polyline
                  points={pred.predictedTrajectory.map((p) => `${p.x},${p.y}`).join(' ')}
                  fill="none"
                  stroke={pred.conflictProbability > 0.5 ? '#EF4444' : '#22C55E'}
                  strokeWidth="2"
                  strokeDasharray="4, 3"
                  opacity="0.8"
                />
                {pred.conflictPoint && (
                  <circle
                    cx={pred.conflictPoint.x}
                    cy={pred.conflictPoint.y}
                    r="4"
                    fill={pred.conflictProbability > 0.5 ? '#EF4444' : '#22C55E'}
                  />
                )}
              </g>
            ))}

          {/* 5. Virtual Obstacle Marker */}
          {virtualObstacle && (
            <g transform={`translate(${virtualObstacle.x}, ${virtualObstacle.y})`}>
              <circle cx="0" cy="0" r="14" fill="#EF4444" opacity="0.3" className="animate-ping" />
              <circle cx="0" cy="0" r="12" fill="#EF4444" stroke="#ffffff" strokeWidth="2" />
              <text x="0" y="4" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
                !
              </text>
              <text x="0" y="24" textAnchor="middle" fill="#EF4444" fontSize="9" fontWeight="bold" fontFamily="monospace">
                ROAD HAZARD
              </text>
            </g>
          )}
        </svg>

        {/* Bottom Status Banner */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs bg-surface-card/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-border-subtle/70">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_#22c55e]" />
            <span className="text-text-secondary font-medium">
              Click canvas to place/clear road hazard obstacle
            </span>
          </div>
          {telemetry && (
            <div className="flex items-center gap-3 font-mono">
              <span className="text-cyan font-bold">{telemetry.speedKmh} km/h</span>
              <span className="text-border-subtle">|</span>
              <span className="text-emerald-400 font-bold">{telemetry.drivingState}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
