import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, AlertCircle, Sparkles, Scan } from 'lucide-react';
import { SimulationEngine } from '@/engine/SimulationEngine';
import { SimStats } from '@/types/simulation';
import { SimulationDetectionAdapter } from '@/engine/detection/SimulationDetectionAdapter';
import { ObjectTracker } from '@/engine/detection/ObjectTracker';
import { DetectedObject } from '@/types/detection';
import { DetectionOverlayCanvas } from '@/components/detection/DetectionOverlayCanvas';
import { useDetectionStore } from '@/stores/detectionStore';

interface SimulationCanvasProps {
  engine: SimulationEngine;
  stats: SimStats;
}

export const SimulationCanvas: React.FC<SimulationCanvasProps> = ({ engine, stats }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 800, height: 580 });
  const [detections, setDetections] = useState<DetectedObject[]>([]);

  const { filterConfig } = useDetectionStore();

  const trackerRef = useRef<ObjectTracker | null>(null);
  const adapterRef = useRef<SimulationDetectionAdapter | null>(null);

  if (!trackerRef.current) {
    trackerRef.current = new ObjectTracker();
    adapterRef.current = new SimulationDetectionAdapter(trackerRef.current);
  }

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;

    // Attach to engine
    engine.attachCanvas(canvas);

    // Resize observer for responsive canvas
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          const w = Math.round(width);
          const h = Math.round(height);
          setDimensions({ width: w, height: h });
          engine.resize(w, h);
        }
      }
    });

    ro.observe(container);

    return () => {
      ro.disconnect();
      engine.detachCanvas();
    };
  }, [engine]);

  // When overlay is enabled, extract detections at 20Hz
  useEffect(() => {
    if (!showOverlay || !adapterRef.current) {
      setDetections([]);
      return;
    }

    const interval = setInterval(() => {
      if (!adapterRef.current) return;
      const result = adapterRef.current.extractDetections(
        engine,
        dimensions.width,
        dimensions.height,
        filterConfig
      );
      setDetections(result.detections);
    }, 50);

    return () => clearInterval(interval);
  }, [showOverlay, engine, dimensions, filterConfig]);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-2xl overflow-hidden border border-border-subtle bg-[#0a101d] shadow-2xl transition-all ${
        isFullscreen ? 'h-screen' : 'h-[520px] md:h-[580px]'
      }`}
    >
      {/* 2D Simulation Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full block cursor-crosshair"
      />

      {/* Optional YOLO Object Detection Overlay */}
      {showOverlay && (
        <DetectionOverlayCanvas
          detections={detections}
          filterConfig={filterConfig}
          width={dimensions.width}
          height={dimensions.height}
        />
      )}

      {/* HUD Corner Tech Accents */}
      <div className="hud-corner-tl m-2 pointer-events-none" />
      <div className="hud-corner-tr m-2 pointer-events-none" />
      <div className="hud-corner-bl m-2 pointer-events-none" />
      <div className="hud-corner-br m-2 pointer-events-none" />

      {/* Top Left Overlay: Intersection & Signal Status */}
      <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
        <div className="flex items-center gap-2 bg-surface-card/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-border-subtle shadow-md">
          <div className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
          <span className="text-xs font-semibold text-text-primary tracking-wide">
            4-WAY INTERSECTION (LHT / INDIA)
          </span>
          <span className="text-[10px] bg-cyan/10 text-cyan px-1.5 py-0.5 rounded font-mono">
            LIVE 2D
          </span>
        </div>

        {/* Adaptive AI or Fixed Mode Indicator */}
        <div className="flex items-center gap-1.5 bg-surface-card/85 backdrop-blur-md px-2.5 py-1 rounded-md border border-border-subtle/80 text-[11px] text-text-secondary max-w-sm">
          {stats.mode === 'adaptive' ? (
            <>
              <Sparkles size={12} className="text-cyan flex-shrink-0" />
              <span className="text-cyan font-medium">Adaptive AI:</span>
              <span className="truncate text-text-primary">{stats.adaptiveReason}</span>
            </>
          ) : (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>Fixed-Time Cycle:</span>
              <span className="font-mono text-text-primary font-medium">{stats.phase}</span>
            </>
          )}
        </div>
      </div>

      {/* Emergency Priority Alert Overlay */}
      {stats.emergencyActive && (
        <div className="absolute top-3 right-48 flex items-center gap-2 bg-red-600/90 text-white backdrop-blur-md px-3 py-1.5 rounded-lg border border-red-400 shadow-glow-red animate-pulse">
          <AlertCircle size={15} />
          <span className="text-xs font-bold uppercase tracking-wider">
            EMERGENCY PRIORITY PREEMPTION ACTIVE
          </span>
        </div>
      )}

      {/* Top Right Controls: YOLO Overlay Toggle + Fullscreen */}
      <div className="absolute top-3 right-3 flex items-center gap-2">
        <button
          onClick={() => setShowOverlay(!showOverlay)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border backdrop-blur-md transition-all shadow-md ${
            showOverlay
              ? 'bg-cyan text-background border-cyan shadow-glow-cyan-sm'
              : 'bg-surface-card/80 hover:bg-surface-card border-border-subtle text-text-secondary hover:text-cyan'
          }`}
          title="Toggle YOLO Bounding Boxes overlay on live simulation"
        >
          <Scan size={14} />
          <span>YOLO Vision: {showOverlay ? 'ON' : 'OFF'}</span>
        </button>

        <button
          onClick={toggleFullscreen}
          className="p-2 rounded-lg bg-surface-card/80 hover:bg-surface-card border border-border-subtle text-text-secondary hover:text-cyan transition-colors shadow-md"
          title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
        >
          {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </button>
      </div>

      {/* Bottom Compass & Left-Hand Traffic Legend */}
      <div className="absolute bottom-3 left-3 bg-surface-card/80 backdrop-blur-md px-2.5 py-1.5 rounded-md border border-border-subtle text-[11px] text-text-secondary flex items-center gap-3">
        <div className="flex items-center gap-1 font-mono text-cyan">
          <span>N ↑</span>
          <span className="text-text-muted">|</span>
          <span>E →</span>
        </div>
        <span className="text-text-muted">Left-Hand Traffic (Drive on Left)</span>
      </div>

      {/* Bottom Right Live Vehicles / Speed Indicator */}
      <div className="absolute bottom-3 right-3 bg-surface-card/80 backdrop-blur-md px-3 py-1.5 rounded-md border border-border-subtle text-xs text-text-secondary flex items-center gap-3">
        <div>
          Vehicles: <span className="font-bold font-mono text-text-primary">{stats.vehicles}</span>
        </div>
        <div>
          Pedestrians: <span className="font-bold font-mono text-text-primary">{stats.peds}</span>
        </div>
        <div>
          Passed: <span className="font-bold font-mono text-traffic-green">{stats.passed}</span>
        </div>
      </div>
    </div>
  );
};
