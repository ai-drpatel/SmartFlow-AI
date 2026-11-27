import { Point } from '@/types/simulation';

export type DetectedObjectClass =
  | 'car'
  | 'bus'
  | 'truck'
  | 'motorcycle'
  | 'autorickshaw'
  | 'pedestrian'
  | 'bicycle'
  | 'traffic_light'
  | 'traffic_sign';

export interface BoundingBox {
  x: number; // top-left x
  y: number; // top-left y
  w: number; // width
  h: number; // height
}

export type TrackingStatus = 'active' | 'occluded' | 'lost';

export interface DetectedObject {
  id: string; // persistent tracking ID e.g. "TRK-042"
  class: DetectedObjectClass;
  label: string;
  confidence: number; // 0.00 to 1.00
  bbox: BoundingBox;
  source: 'simulation' | 'image_model';
  trail: Point[]; // historical coordinates for motion vectors
  velocity: { vx: number; vy: number; speed: number };
  status: TrackingStatus;
  firstSeen: number;
  lastSeen: number;
}

export interface DetectionFilterConfig {
  selectedClasses: Set<DetectedObjectClass>;
  minConfidence: number; // 0.10 to 0.95
  iouThreshold: number; // 0.20 to 0.80
  showBoxes: boolean;
  showLabels: boolean;
  showConfidence: boolean;
  showTrackingId: boolean;
  showTrails: boolean;
}

export interface DetectionStats {
  total: number;
  byClass: Record<DetectedObjectClass, number>;
  vehiclesTotal: number;
  pedestriansTotal: number;
  infrastructureTotal: number;
  avgConfidence: number;
  minConfidence: number;
  maxConfidence: number;
}

export interface DetectionTimelinePoint {
  time: string;
  total: number;
  vehicles: number;
  pedestrians: number;
}

export interface DetectionEvent {
  id: string;
  time: number;
  type: 'new' | 'update' | 'lost' | 'alert';
  message: string;
  objectId?: string;
  objectClass?: DetectedObjectClass;
  confidence?: number;
}

export interface YOLOStageInfo {
  id: string;
  title: string;
  subtitle: string;
  tensorShape: string;
  description: string;
  technicalDetails: string[];
  keyConcept: string;
}

export interface CNNFeatureStageInfo {
  id: string;
  title: string;
  layerType: string;
  description: string;
  kernelInfo: string;
  purpose: string;
  featureMapCount: number;
}
