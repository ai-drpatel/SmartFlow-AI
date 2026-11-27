import { SimulationEngine } from '@/engine/SimulationEngine';
import {
  BoundingBox,
  DetectedObject,
  DetectedObjectClass,
  DetectionFilterConfig,
  DetectionStats,
} from '@/types/detection';
import { ObjectTracker } from '@/engine/detection/ObjectTracker';
import { ROAD_HW } from '@/types/simulation';
import { STOP_LINE_OFFSET } from '@/utils/roadGeometry';

export class SimulationDetectionAdapter {
  private tracker: ObjectTracker;

  constructor(tracker: ObjectTracker) {
    this.tracker = tracker;
  }

  /**
   * Reads state from SimulationEngine, extracts detections with tight bounding boxes,
   * passes through tracker, and filters by user configuration.
   */
  public extractDetections(
    engine: SimulationEngine,
    canvasWidth: number,
    canvasHeight: number,
    filterConfig: DetectionFilterConfig
  ): {
    detections: DetectedObject[];
    stats: DetectionStats;
  } {
    const rawStats = engine.getStats();
    const now = Date.now();
    const activeKeys = new Set<string>();
    const allExtracted: DetectedObject[] = [];

    const cx = canvasWidth / 2;
    const cy = canvasHeight / 2;

    // 1. Vehicles
    // Access vehicles from the stats or engine
    // Note: We can inspect vehicles from engine's internal vehicle manager
    const vehicles = (engine as any).vehicleManager?.getVehicles?.() || [];

    for (const v of vehicles) {
      activeKeys.add(v.id);

      let detClass: DetectedObjectClass = 'car';
      if (v.type === 'bus') detClass = 'bus';
      else if (v.type === 'truck') detClass = 'truck';
      else if (v.type === 'motorcycle') detClass = 'motorcycle';
      else if (v.type === 'autorickshaw') detClass = 'autorickshaw';
      else if (v.type === 'emergency') detClass = 'car'; // emergency vehicle categorized as car/vehicle

      const bbox = this.computeRotatedBBox(v.pos.x, v.pos.y, v.h, v.w, v.angle);
      const det = this.tracker.getOrCreateTrack(v.id, detClass, v.pos, bbox, now);
      allExtracted.push(det);
    }

    // 2. Pedestrians
    const pedestrians = (engine as any).pedestrianManager?.getPedestrians?.() || [];
    for (const p of pedestrians) {
      activeKeys.add(p.id);

      const bbox: BoundingBox = {
        x: Math.round(p.pos.x - 7),
        y: Math.round(p.pos.y - 7),
        w: 14,
        h: 14,
      };

      const det = this.tracker.getOrCreateTrack(p.id, 'pedestrian', p.pos, bbox, now);
      allExtracted.push(det);
    }

    // 3. Traffic Lights (Infrastructure)
    const signals = rawStats.signals || [];
    for (const sig of signals) {
      const sigKey = `sig-${sig.dir}`;
      activeKeys.add(sigKey);

      let posX = cx;
      let posY = cy;
      if (sig.dir === 'north') {
        posX = cx + ROAD_HW + 8;
        posY = cy - STOP_LINE_OFFSET - 14;
      } else if (sig.dir === 'south') {
        posX = cx - ROAD_HW - 8;
        posY = cy + STOP_LINE_OFFSET + 14;
      } else if (sig.dir === 'east') {
        posX = cx + STOP_LINE_OFFSET + 14;
        posY = cy + ROAD_HW + 8;
      } else if (sig.dir === 'west') {
        posX = cx - STOP_LINE_OFFSET - 14;
        posY = cy - ROAD_HW - 8;
      }

      const bbox: BoundingBox = {
        x: Math.round(posX - 10),
        y: Math.round(posY - 24),
        w: 20,
        h: 48,
      };

      const det = this.tracker.getOrCreateTrack(
        sigKey,
        'traffic_light',
        { x: posX, y: posY },
        bbox,
        now
      );
      allExtracted.push(det);
    }

    // Prune tracks of objects that left
    this.tracker.pruneMissingTracks(activeKeys, now);

    // Compute comprehensive stats before filtering
    const stats = this.computeStats(allExtracted);

    // Apply active user filters
    const filteredDetections = allExtracted.filter((det) => {
      // Confidence threshold check
      if (det.confidence < filterConfig.minConfidence) return false;
      // Category selection check
      if (!filterConfig.selectedClasses.has(det.class)) return false;
      return true;
    });

    return {
      detections: filteredDetections,
      stats,
    };
  }

  private computeRotatedBBox(
    cx: number,
    cy: number,
    length: number,
    width: number,
    angle: number
  ): BoundingBox {
    const halfL = length / 2;
    const halfW = width / 2;

    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    // 4 corners relative to (cx, cy)
    const corners = [
      { x: halfL * cos - halfW * sin, y: halfL * sin + halfW * cos },
      { x: halfL * cos + halfW * sin, y: halfL * sin - halfW * cos },
      { x: -halfL * cos - halfW * sin, y: -halfL * sin + halfW * cos },
      { x: -halfL * cos + halfW * sin, y: -halfL * sin - halfW * cos },
    ];

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;

    for (const c of corners) {
      const px = cx + c.x;
      const py = cy + c.y;
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (py < minY) minY = py;
      if (py > maxY) maxY = py;
    }

    // Add padding margin
    const padding = 2;
    return {
      x: Math.round(minX - padding),
      y: Math.round(minY - padding),
      w: Math.round(maxX - minX + padding * 2),
      h: Math.round(maxY - minY + padding * 2),
    };
  }

  private computeStats(detections: DetectedObject[]): DetectionStats {
    const byClass: Record<DetectedObjectClass, number> = {
      car: 0,
      bus: 0,
      truck: 0,
      motorcycle: 0,
      autorickshaw: 0,
      pedestrian: 0,
      bicycle: 0,
      traffic_light: 0,
      traffic_sign: 0,
    };

    let totalConfidence = 0;
    let minConf = 1;
    let maxConf = 0;

    let vehicles = 0;
    let pedestrians = 0;
    let infrastructure = 0;

    for (const det of detections) {
      byClass[det.class] = (byClass[det.class] || 0) + 1;
      totalConfidence += det.confidence;

      if (det.confidence < minConf) minConf = det.confidence;
      if (det.confidence > maxConf) maxConf = det.confidence;

      if (['car', 'bus', 'truck', 'motorcycle', 'autorickshaw'].includes(det.class)) {
        vehicles++;
      } else if (det.class === 'pedestrian' || det.class === 'bicycle') {
        pedestrians++;
      } else {
        infrastructure++;
      }
    }

    const count = detections.length;

    return {
      total: count,
      byClass,
      vehiclesTotal: vehicles,
      pedestriansTotal: pedestrians,
      infrastructureTotal: infrastructure,
      avgConfidence: count > 0 ? Math.round((totalConfidence / count) * 100) / 100 : 0,
      minConfidence: count > 0 ? minConf : 0,
      maxConfidence: count > 0 ? maxConf : 0,
    };
  }
}
