import React, { useEffect, useRef } from 'react';
import { DetectedObject, DetectionFilterConfig } from '@/types/detection';
import { getClassColor } from '@/utils/detectionColors';

interface DetectionOverlayCanvasProps {
  detections: DetectedObject[];
  filterConfig: DetectionFilterConfig;
  width: number;
  height: number;
  className?: string;
}

export const DetectionOverlayCanvas: React.FC<DetectionOverlayCanvasProps> = ({
  detections,
  filterConfig,
  width,
  height,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.resetTransform?.();
    ctx.scale(dpr, dpr);

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // If bounding boxes and all overlays are turned off, stop here
    if (
      !filterConfig.showBoxes &&
      !filterConfig.showLabels &&
      !filterConfig.showTrails
    ) {
      return;
    }

    for (const det of detections) {
      const { bbox, trail, velocity } = det;
      const color = getClassColor(det.class);

      // 1. Motion Trail Line
      if (filterConfig.showTrails && trail && trail.length > 1) {
        ctx.save();
        ctx.strokeStyle = color.stroke;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(trail[0].x, trail[0].y);
        for (let i = 1; i < trail.length; i++) {
          ctx.lineTo(trail[i].x, trail[i].y);
        }
        ctx.stroke();

        // Direction arrow if moving
        if (velocity && velocity.speed > 8) {
          const last = trail[trail.length - 1];
          const dirX = velocity.vx / velocity.speed;
          const dirY = velocity.vy / velocity.speed;
          ctx.fillStyle = color.stroke;
          ctx.beginPath();
          ctx.arc(last.x + dirX * 12, last.y + dirY * 12, 3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 2. Bounding Box
      if (filterConfig.showBoxes) {
        ctx.save();

        // Box semi-transparent fill
        ctx.fillStyle = color.fill;
        ctx.fillRect(bbox.x, bbox.y, bbox.w, bbox.h);

        // Box border
        ctx.strokeStyle = color.stroke;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(bbox.x, bbox.y, bbox.w, bbox.h);

        // High-tech corner brackets
        const cornerLen = Math.min(8, Math.min(bbox.w, bbox.h) / 3);
        ctx.lineWidth = 2.5;

        // Top-Left
        ctx.beginPath();
        ctx.moveTo(bbox.x, bbox.y + cornerLen);
        ctx.lineTo(bbox.x, bbox.y);
        ctx.lineTo(bbox.x + cornerLen, bbox.y);
        ctx.stroke();

        // Top-Right
        ctx.beginPath();
        ctx.moveTo(bbox.x + bbox.w - cornerLen, bbox.y);
        ctx.lineTo(bbox.x + bbox.w, bbox.y);
        ctx.lineTo(bbox.x + bbox.w, bbox.y + cornerLen);
        ctx.stroke();

        // Bottom-Left
        ctx.beginPath();
        ctx.moveTo(bbox.x, bbox.y + bbox.h - cornerLen);
        ctx.lineTo(bbox.x, bbox.y + bbox.h);
        ctx.lineTo(bbox.x + cornerLen, bbox.y + bbox.h);
        ctx.stroke();

        // Bottom-Right
        ctx.beginPath();
        ctx.moveTo(bbox.x + bbox.w - cornerLen, bbox.y + bbox.h);
        ctx.lineTo(bbox.x + bbox.w, bbox.y + bbox.h);
        ctx.lineTo(bbox.x + bbox.w, bbox.y + bbox.h - cornerLen);
        ctx.stroke();

        ctx.restore();
      }

      // 3. Category Label & Confidence Badge
      if (
        filterConfig.showLabels ||
        filterConfig.showConfidence ||
        filterConfig.showTrackingId
      ) {
        ctx.save();

        const parts: string[] = [];
        if (filterConfig.showTrackingId) parts.push(det.id);
        if (filterConfig.showLabels) parts.push(det.label);
        if (filterConfig.showConfidence) parts.push(`${(det.confidence * 100).toFixed(0)}%`);

        const text = parts.join(' ');
        ctx.font = '600 10px monospace';

        const textMetrics = ctx.measureText(text);
        const padX = 4;
        const badgeW = textMetrics.width + padX * 2;
        const badgeH = 15;

        const badgeX = Math.max(0, bbox.x);
        const badgeY = bbox.y >= badgeH ? bbox.y - badgeH : bbox.y + bbox.h;

        // Pill background
        ctx.fillStyle = color.stroke;
        ctx.beginPath();
        ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 2.5);
        ctx.fill();

        // Text in dark contrast
        ctx.fillStyle = '#080D18';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, badgeX + padX, badgeY + badgeH / 2);

        ctx.restore();
      }
    }
  }, [detections, filterConfig, width, height]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{ width: `${width}px`, height: `${height}px` }}
    />
  );
};
