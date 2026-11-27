import { Point } from '@/types/simulation';
import {
  BoundingBox,
  DetectedObject,
  DetectedObjectClass,
  DetectionEvent,
} from '@/types/detection';

interface TrackedEntityState {
  trackingId: string;
  class: DetectedObjectClass;
  label: string;
  confidence: number;
  lastPos: Point;
  trail: Point[];
  velocity: { vx: number; vy: number; speed: number };
  firstSeen: number;
  lastSeen: number;
}

export class ObjectTracker {
  private tracks = new Map<string, TrackedEntityState>();
  private nextId = 1;
  private onEventCallback?: (event: DetectionEvent) => void;

  constructor(onEvent?: (event: DetectionEvent) => void) {
    this.onEventCallback = onEvent;
  }

  public setEventCallback(cb: (event: DetectionEvent) => void) {
    this.onEventCallback = cb;
  }

  /**
   * Generates or retrieves a persistent tracking ID for an underlying entity key.
   */
  public getOrCreateTrack(
    entityKey: string,
    cls: DetectedObjectClass,
    pos: Point,
    bbox: BoundingBox,
    now: number
  ): DetectedObject {
    let track = this.tracks.get(entityKey);

    if (!track) {
      // New object detected
      const trackingId = `TRK-${this.nextId.toString().padStart(3, '0')}`;
      this.nextId++;

      // Realistic pseudo-random confidence between 0.88 and 0.98 (stable per object)
      const baseConf = 0.88 + (Math.abs(Math.sin(this.nextId * 997)) * 0.1);
      const confidence = Math.min(0.99, Math.round(baseConf * 100) / 100);

      track = {
        trackingId,
        class: cls,
        label: this.formatLabel(cls),
        confidence,
        lastPos: { ...pos },
        trail: [{ ...pos }],
        velocity: { vx: 0, vy: 0, speed: 0 },
        firstSeen: now,
        lastSeen: now,
      };

      this.tracks.set(entityKey, track);

      this.onEventCallback?.({
        id: `evt-${Date.now()}-${Math.random()}`,
        time: now,
        type: 'new',
        message: `${track.label} [${trackingId}] detected (Confidence: ${(confidence * 100).toFixed(0)}%)`,
        objectId: trackingId,
        objectClass: cls,
        confidence,
      });
    } else {
      // Existing track update
      const dt = Math.max(0.016, (now - track.lastSeen) / 1000);
      const vx = (pos.x - track.lastPos.x) / dt;
      const vy = (pos.y - track.lastPos.y) / dt;
      const speed = Math.sqrt(vx * vx + vy * vy);

      track.velocity = { vx, vy, speed };
      track.lastPos = { ...pos };
      track.lastSeen = now;

      // Update trail (keep last 8 positions)
      track.trail.push({ ...pos });
      if (track.trail.length > 8) {
        track.trail.shift();
      }
    }

    return {
      id: track.trackingId,
      class: track.class,
      label: track.label,
      confidence: track.confidence,
      bbox,
      source: 'simulation',
      trail: [...track.trail],
      velocity: track.velocity,
      status: 'active',
      firstSeen: track.firstSeen,
      lastSeen: track.lastSeen,
    };
  }

  /**
   * Purges tracks that haven't been seen in the current cycle.
   */
  public pruneMissingTracks(activeEntityKeys: Set<string>, now: number): void {
    for (const [key, track] of this.tracks.entries()) {
      if (!activeEntityKeys.has(key)) {
        this.tracks.delete(key);
        this.onEventCallback?.({
          id: `evt-${Date.now()}-${Math.random()}`,
          time: now,
          type: 'lost',
          message: `${track.label} [${track.trackingId}] exited detection workspace`,
          objectId: track.trackingId,
          objectClass: track.class,
        });
      }
    }
  }

  public reset(): void {
    this.tracks.clear();
    this.nextId = 1;
  }

  private formatLabel(cls: DetectedObjectClass): string {
    switch (cls) {
      case 'car': return 'Car';
      case 'bus': return 'Bus';
      case 'truck': return 'Truck';
      case 'motorcycle': return 'Motorcycle';
      case 'autorickshaw': return 'Auto-Rickshaw';
      case 'pedestrian': return 'Pedestrian';
      case 'bicycle': return 'Bicycle';
      case 'traffic_light': return 'Traffic Light';
      case 'traffic_sign': return 'Traffic Sign';
    }
  }
}
