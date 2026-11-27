import React, { useEffect, useRef, useState } from 'react';
import { SimulationEngine } from '@/engine/SimulationEngine';
import { SimulationDetectionAdapter } from '@/engine/detection/SimulationDetectionAdapter';
import { ObjectTracker } from '@/engine/detection/ObjectTracker';
import {
  DetectedObject,
  DetectionEvent,
  DetectionFilterConfig,
  DetectionStats,
} from '@/types/detection';
import { DetectionOverlayCanvas } from '@/components/detection/DetectionOverlayCanvas';
import { Play, Pause, RotateCcw, Scan, Activity, Maximize2, Minimize2 } from 'lucide-react';

interface SimulationDetectionViewportProps {
  filterConfig: DetectionFilterConfig;
  onStatsUpdate: (stats: DetectionStats) => void;
  onEventUpdate: (event: DetectionEvent) => void;
  onDetectionsChange: (detections: DetectedObject[]) => void;
}

export const SimulationDetectionViewport: React.FC<SimulationDetectionViewportProps> = ({
  filterConfig,
  onStatsUpdate,
  onEventUpdate,
  onDetectionsChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 800, height: 550 });
  const [currentDetections, setCurrentDetections] = useState<DetectedObject[]>([]);
  const [isRunning, setIsRunning] = useState(true);

  // Maintain singleton engine and tracker for the detection feed
  const engineRef = useRef<SimulationEngine | null>(null);
  const trackerRef = useRef<ObjectTracker | null>(null);
  const adapterRef = useRef<SimulationDetectionAdapter | null>(null);

  if (!engineRef.current) {
    engineRef.current = new SimulationEngine();
    trackerRef.current = new ObjectTracker((e) => onEventUpdate(e));
    adapterRef.current = new SimulationDetectionAdapter(trackerRef.current);
  }

  useEffect(() => {
    const engine = engineRef.current;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!engine || !canvas || !container) return;

    engine.attachCanvas(canvas);
    engine.start();
    setIsRunning(true);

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

    // Extraction loop at 20Hz (every 50ms)
    const extractInterval = setInterval(() => {
      if (!adapterRef.current || !engine) return;
      const { detections, stats } = adapterRef.current.extractDetections(
        engine,
        dimensions.width,
        dimensions.height,
        filterConfig
      );

      setCurrentDetections(detections);
      onDetectionsChange(detections);
      onStatsUpdate(stats);
    }, 50);

    return () => {
      ro.disconnect();
      clearInterval(extractInterval);
      engine.stop();
      engine.detachCanvas();
    };
  }, [filterConfig, dimensions.width, dimensions.height]);

  const handleStartPause = () => {
    const engine = engineRef.current;
    if (!engine) return;

    if (isRunning) {
      engine.pause();
      setIsRunning(false);
    } else {
      engine.resume();
      setIsRunning(true);
    }
  };

  const handleReset = () => {
    const engine = engineRef.current;
    const tracker = trackerRef.current;
    if (!engine || !tracker) return;

    engine.reset();
    tracker.reset();
    engine.start();
    setIsRunning(true);
  };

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
        isFullscreen ? 'h-screen' : 'h-[500px] md:h-[550px]'
      }`}
    >
      {/* Simulation Base Canvas */}
      <canvas ref={canvasRef} className="w-full h-full block" />

      {/* YOLO Object Detection Superimposed Layer */}
      <DetectionOverlayCanvas
        detections={currentDetections}
        filterConfig={filterConfig}
        width={dimensions.width}
        height={dimensions.height}
      />

      {/* HUD Corner Tech Accents */}
      <div className="hud-corner-tl m-2 pointer-events-none" />
      <div className="hud-corner-tr m-2 pointer-events-none" />
      <div className="hud-corner-bl m-2 pointer-events-none" />
      <div className="hud-corner-br m-2 pointer-events-none" />

      {/* Top Left Status Badge */}
      <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
        <div className="flex items-center gap-2 bg-surface-card/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-border-subtle shadow-md">
          <Scan size={14} className="text-cyan animate-pulse" />
          <span className="text-xs font-semibold text-text-primary tracking-wide">
            LIVE SIMULATION OBJECT PERCEPTION
          </span>
          <span className="text-[10px] bg-cyan/15 text-cyan px-1.5 py-0.5 rounded font-mono font-bold">
            YOLO TRACKING
          </span>
        </div>

        <div className="flex items-center gap-2 bg-surface-card/85 backdrop-blur-md px-2.5 py-1 rounded-md border border-border-subtle/80 text-[11px] text-text-secondary">
          <Activity size={12} className="text-cyan" />
          <span>Active Bounding Boxes:</span>
          <span className="font-mono font-bold text-text-primary">{currentDetections.length}</span>
          <span className="text-text-muted">|</span>
          <span>Conf ≥ {(filterConfig.minConfidence * 100).toFixed(0)}%</span>
        </div>
      </div>

      {/* Top Right Quick Controls */}
      <div className="absolute top-3 right-3 flex items-center gap-2">
        <button
          onClick={handleStartPause}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border backdrop-blur-md transition-all shadow-md ${
            isRunning
              ? 'bg-surface-card/90 hover:bg-surface-card text-text-primary border-border-subtle'
              : 'bg-primary/90 hover:bg-primary text-white border-primary shadow-glow-blue'
          }`}
        >
          {isRunning ? <Pause size={13} /> : <Play size={13} />}
          <span>{isRunning ? 'Pause' : 'Resume'}</span>
        </button>

        <button
          onClick={handleReset}
          className="p-1.5 rounded-lg bg-surface-card/90 hover:bg-surface-card border border-border-subtle text-text-muted hover:text-traffic-red transition-colors"
          title="Reset Viewport"
        >
          <RotateCcw size={14} />
        </button>

        <button
          onClick={toggleFullscreen}
          className="p-1.5 rounded-lg bg-surface-card/90 hover:bg-surface-card border border-border-subtle text-text-muted hover:text-cyan transition-colors"
          title="Toggle Fullscreen"
        >
          {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
        </button>
      </div>

      {/* Bottom Educational Disclaimer Overlay */}
      <div className="absolute bottom-3 left-3 bg-surface-card/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-border-subtle text-[11px] text-text-muted flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
        <span>Demonstration Perception Layer: Bounding boxes calculated from simulated vehicle & pedestrian coordinates.</span>
      </div>
    </div>
  );
};
