import React, { useState, useMemo } from 'react';
import {
  Crosshair,
  Sliders,
  Filter,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import {
  DEMO_CANDIDATE_BOXES,
  DEMO_IOU_COMPARISONS,
  DETECTION_METRICS_INFO,
} from '@/data/lab/detectionFundamentalsData';

export const DetectionFundamentals: React.FC = () => {
  const [confThreshold, setConfThreshold] = useState<number>(0.5);
  const [iouThreshold, setIouThreshold] = useState<number>(0.45);
  const [showOverlaps, setShowOverlaps] = useState<boolean>(true);
  const [selectedBoxId, setSelectedBoxId] = useState<string>('box-car-1');
  const [activeIouPairIdx, setActiveIouPairIdx] = useState<number>(0);
  const [nmsMode, setNmsMode] = useState<boolean>(false);

  // Filter boxes by confidence
  const confFilteredBoxes = useMemo(() => {
    return DEMO_CANDIDATE_BOXES.filter((box) => box.confidence >= confThreshold);
  }, [confThreshold]);

  // Apply NMS logic if nmsMode is active or showOverlaps is false
  const visibleBoxes = useMemo(() => {
    if (!nmsMode && showOverlaps) {
      return confFilteredBoxes;
    }
    // Simple NMS simulation: keep only primary boxes if confidence is met
    return confFilteredBoxes.filter((box) => box.isPrimary);
  }, [confFilteredBoxes, nmsMode, showOverlaps]);

  const selectedBox =
    DEMO_CANDIDATE_BOXES.find((b) => b.id === selectedBoxId) || DEMO_CANDIDATE_BOXES[0];

  const activeIouComp = DEMO_IOU_COMPARISONS[activeIouPairIdx];

  const handleReset = () => {
    setConfThreshold(0.5);
    setIouThreshold(0.45);
    setShowOverlaps(true);
    setNmsMode(false);
    setSelectedBoxId('box-car-1');
  };

  return (
    <div className="space-y-6">
      {/* Title Card */}
      <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#22c55e]" />
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                Module 03 — Detection Fundamentals & Metrics
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-text-primary mt-1">
              Bounding Boxes, IoU & Non-Maximum Suppression
            </h3>
            <p className="text-sm text-text-secondary mt-1">
              Interact with overlapping bounding box candidates, confidence gating, IoU calculation geometry, and NMS suppression.
            </p>
          </div>

          <button
            onClick={handleReset}
            className="px-3 py-1.5 rounded-xl border border-border-subtle bg-surface-dark hover:bg-surface-dark/80 text-text-secondary hover:text-text-primary text-xs flex items-center gap-1.5 transition-colors self-start md:self-auto"
          >
            <RotateCcw size={13} />
            <span>Reset Demo</span>
          </button>
        </div>

        {/* Global Filter Bar Controls */}
        <div className="mt-6 pt-5 border-t border-border-subtle/70 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Confidence Slider */}
          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-text-muted">Min Confidence Threshold</span>
              <span className="font-mono text-cyan font-bold">{Math.round(confThreshold * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.10"
              max="0.95"
              step="0.05"
              value={confThreshold}
              onChange={(e) => setConfThreshold(parseFloat(e.target.value))}
              className="w-full accent-cyan"
            />
            <div className="text-[10px] text-text-muted">
              Boxes below {Math.round(confThreshold * 100)}% confidence are filtered out.
            </div>
          </div>

          {/* IoU Threshold Slider */}
          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-text-muted">NMS IoU Threshold</span>
              <span className="font-mono text-emerald-400 font-bold">{iouThreshold.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.20"
              max="0.80"
              step="0.05"
              value={iouThreshold}
              onChange={(e) => setIouThreshold(parseFloat(e.target.value))}
              className="w-full accent-emerald-400"
            />
            <div className="text-[10px] text-text-muted">
              Redundant boxes with IoU ≥ {iouThreshold.toFixed(2)} are suppressed.
            </div>
          </div>

          {/* Overlapping Candidate Toggle */}
          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle flex flex-col justify-between">
            <span className="text-xs font-semibold text-text-muted">Raw Candidate Boxes</span>
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => setShowOverlaps(true)}
                className={`flex-1 py-1 px-2 rounded text-xs font-medium border transition-all ${
                  showOverlaps
                    ? 'bg-cyan/20 border-cyan text-cyan font-bold'
                    : 'bg-surface-card border-border-subtle text-text-muted'
                }`}
              >
                All Raw
              </button>
              <button
                onClick={() => setShowOverlaps(false)}
                className={`flex-1 py-1 px-2 rounded text-xs font-medium border transition-all ${
                  !showOverlaps
                    ? 'bg-cyan/20 border-cyan text-cyan font-bold'
                    : 'bg-surface-card border-border-subtle text-text-muted'
                }`}
              >
                Filtered
              </button>
            </div>
          </div>

          {/* NMS Suppression Mode Toggle */}
          <div className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle flex flex-col justify-between">
            <span className="text-xs font-semibold text-text-muted">NMS Algorithm State</span>
            <button
              onClick={() => setNmsMode(!nmsMode)}
              className={`w-full mt-2 py-1.5 px-3 rounded text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                nmsMode
                  ? 'bg-emerald-500 text-surface-dark border-emerald-400 shadow-[0_0_12px_rgba(34,197,94,0.3)]'
                  : 'bg-surface-card border-border-subtle text-text-primary hover:border-emerald-400/50'
              }`}
            >
              <Filter size={13} />
              <span>{nmsMode ? 'NMS Enabled (Clean)' : 'Run NMS Simulation'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Interactive Scene & Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Road Scene Canvas with Overlapping Bounding Boxes (7 cols) */}
        <div className="lg:col-span-7 bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
            <div className="flex items-center gap-2">
              <Crosshair size={18} className="text-emerald-400" />
              <h4 className="text-base font-bold text-text-primary">
                Road Scene Detections Canvas
              </h4>
            </div>
            <div className="text-xs text-text-muted">
              Displaying <span className="text-emerald-400 font-bold">{visibleBoxes.length}</span> of {DEMO_CANDIDATE_BOXES.length} boxes
            </div>
          </div>

          {/* Visual SVG Scene Viewport */}
          <div className="relative w-full aspect-[16/9] bg-surface-dark rounded-xl border border-border-subtle overflow-hidden">
            {/* Background Road Graphics */}
            <svg className="w-full h-full" viewBox="0 0 600 360">
              {/* Road Asphalt */}
              <rect x="0" y="60" width="600" height="240" fill="#0c1322" />
              
              {/* Lane Dividers */}
              <line x1="0" y1="180" x2="600" y2="180" stroke="#facc15" strokeWidth="2.5" strokeDasharray="16, 12" />
              <line x1="0" y1="120" x2="600" y2="120" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="12, 12" opacity="0.4" />
              <line x1="0" y1="240" x2="600" y2="240" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="12, 12" opacity="0.4" />

              {/* Crosswalk Zebra Stripes */}
              <g opacity="0.35">
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <rect key={i} x={160 + i * 16} y="240" width="9" height="50" fill="#ffffff" />
                ))}
              </g>

              {/* Render Visible Bounding Boxes */}
              {visibleBoxes.map((box) => {
                const isSelected = box.id === selectedBoxId;
                return (
                  <g
                    key={box.id}
                    onClick={() => setSelectedBoxId(box.id)}
                    className="cursor-pointer transition-all duration-150"
                  >
                    {/* Bounding Rectangle */}
                    <rect
                      x={box.x}
                      y={box.y}
                      width={box.w}
                      height={box.h}
                      fill={box.color}
                      fillOpacity={isSelected ? 0.25 : box.isPrimary ? 0.12 : 0.05}
                      stroke={box.color}
                      strokeWidth={isSelected ? 2.5 : box.isPrimary ? 1.8 : 1}
                      strokeDasharray={box.isPrimary ? undefined : '4, 2'}
                    />

                    {/* Corner Reticles */}
                    <circle cx={box.x} cy={box.y} r={isSelected ? 3 : 2} fill={box.color} />
                    <circle cx={box.x + box.w} cy={box.y} r={isSelected ? 3 : 2} fill={box.color} />
                    <circle cx={box.x} cy={box.y + box.h} r={isSelected ? 3 : 2} fill={box.color} />
                    <circle cx={box.x + box.w} cy={box.y + box.h} r={isSelected ? 3 : 2} fill={box.color} />

                    {/* Label Tag */}
                    <rect
                      x={box.x}
                      y={box.y - 18}
                      width={Math.max(65, box.w * 0.7)}
                      height="16"
                      fill={box.color}
                      rx="2"
                    />
                    <text
                      x={box.x + 4}
                      y={box.y - 6}
                      fill="#080D18"
                      fontSize="9"
                      fontWeight="bold"
                      fontFamily="monospace"
                    >
                      {box.class} {Math.round(box.confidence * 100)}%
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Click instruction banner */}
            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[11px] text-text-muted bg-surface-card/85 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border-subtle/50">
              <span>Click any box to inspect coordinates & IoU</span>
              <span className="font-mono text-cyan">Active: {selectedBox.id}</span>
            </div>
          </div>

          {/* Selected Box Details Card */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
              <div className="text-[10px] text-text-muted uppercase">Object Class</div>
              <div className="text-sm font-bold text-text-primary capitalize mt-0.5">
                {selectedBox.class}
              </div>
            </div>
            <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
              <div className="text-[10px] text-text-muted uppercase">Confidence</div>
              <div className="text-sm font-bold text-cyan mt-0.5 font-mono">
                {(selectedBox.confidence * 100).toFixed(1)}%
              </div>
            </div>
            <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
              <div className="text-[10px] text-text-muted uppercase">Coordinates [X, Y]</div>
              <div className="text-sm font-bold text-text-primary mt-0.5 font-mono">
                [{selectedBox.x}, {selectedBox.y}]
              </div>
            </div>
            <div className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle">
              <div className="text-[10px] text-text-muted uppercase">Dimensions [W, H]</div>
              <div className="text-sm font-bold text-text-primary mt-0.5 font-mono">
                {selectedBox.w} × {selectedBox.h} px
              </div>
            </div>
          </div>
        </div>

        {/* Right: IoU Pair Calculator & Metrics Guide (5 cols) */}
        <div className="lg:col-span-5 bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
            <div className="flex items-center gap-2">
              <Sliders size={16} className="text-emerald-400" />
              <h4 className="text-base font-bold text-text-primary">
                IoU & Redundancy Calculator
              </h4>
            </div>
            <span className="text-xs font-mono text-cyan">Pair Comparison</span>
          </div>

          {/* Interactive Pair Selector */}
          <div className="space-y-2">
            <label className="text-xs text-text-muted font-medium">Select Overlap Scenario:</label>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_IOU_COMPARISONS.map((comp, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIouPairIdx(idx)}
                  className={`p-2 rounded-lg text-left text-xs border transition-all ${
                    idx === activeIouPairIdx
                      ? 'bg-emerald-500/15 border-emerald-400 text-text-primary font-bold'
                      : 'bg-surface-dark border-border-subtle text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <div className="truncate font-semibold">{comp.boxAName.split('(')[0]}</div>
                  <div className="text-[10px] text-text-muted">IoU: {comp.iou.toFixed(2)}</div>
                </button>
              ))}
            </div>
          </div>

          {/* IoU Computation Breakdown Card */}
          <div className="bg-surface-dark rounded-xl p-4 border border-emerald-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-muted font-bold uppercase tracking-wider">
                Computed IoU Metric
              </span>
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded ${
                  activeIouComp.verdict === 'suppress'
                    ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                    : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                }`}
              >
                {activeIouComp.verdict === 'suppress' ? 'SUPPRESS REDUNDANT' : 'KEEP (SEPARATE)'}
              </span>
            </div>

            <div className="text-2xl font-mono font-bold text-emerald-400">
              {activeIouComp.iou.toFixed(2)}
              <span className="text-xs font-normal text-text-muted ml-2">
                ({Math.round(activeIouComp.iou * 100)}% geometric overlap)
              </span>
            </div>

            <div className="text-xs font-mono text-text-secondary bg-surface-card p-2.5 rounded border border-border-subtle space-y-1">
              <div>Intersection Area: {activeIouComp.intersectionArea.toLocaleString()} px²</div>
              <div>Union Area: {activeIouComp.unionArea.toLocaleString()} px²</div>
              <div className="text-cyan">
                IoU = {activeIouComp.intersectionArea} / {activeIouComp.unionArea} = {activeIouComp.iou.toFixed(2)}
              </div>
            </div>
          </div>

          {/* Core Metrics Quick Reference */}
          <div className="space-y-2 pt-2 border-t border-border-subtle/60">
            <div className="text-xs font-bold text-text-muted uppercase tracking-wider">
              Autonomous Detection Metrics
            </div>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {DETECTION_METRICS_INFO.map((metric, idx) => (
                <div key={idx} className="bg-surface-dark p-2.5 rounded-lg border border-border-subtle text-xs space-y-1">
                  <div className="font-bold text-text-primary text-[11px]">{metric.term}</div>
                  <div className="font-mono text-[10px] text-cyan">{metric.formula}</div>
                  <p className="text-[10px] text-text-secondary leading-relaxed">{metric.explanation}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-[11px] text-text-muted italic flex items-center gap-1.5">
            <Sparkles size={12} className="text-emerald-400 flex-shrink-0" />
            <span>Deterministic educational data; not an actual benchmark evaluation.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
