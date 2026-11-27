export type LabModuleId =
  | 'cnn-explorer'
  | 'yolo-pipeline'
  | 'detection-fundamentals'
  | 'lane-detection'
  | 'pedestrian-recognition'
  | 'traffic-signs'
  | 'sensor-fusion'
  | 'training-lifecycle';

export interface LabModuleMeta {
  id: LabModuleId;
  title: string;
  shortTitle: string;
  category: 'Computer Vision' | 'Object Detection' | 'Autonomous Perception' | 'ML Engineering';
  description: string;
  iconName: string;
  relatedRoute?: string;
  relatedRouteLabel?: string;
  concepts: string[];
  badgeColor: string;
}

// CNN Types
export interface CNNPipelineStage {
  id: string;
  stepNumber: number;
  name: string;
  shortName: string;
  inputDim: string;
  outputDim: string;
  operation: string;
  description: string;
  kernelDetails: string;
  mathematicalFormula?: string;
  keyTakeaway: string;
  demoType: 'input' | 'conv' | 'feature_maps' | 'relu' | 'pooling' | 'deep_features' | 'head' | 'output';
}

// YOLO Types
export interface YOLOPipelineStep {
  id: string;
  stepNumber: number;
  title: string;
  subtitle: string;
  tensorShape: string;
  description: string;
  technicalDetails: string[];
  keyConcept: string;
  stageGroup: 'Input' | 'Backbone' | 'Neck' | 'Head' | 'Post-Processing';
}

// Detection Fundamentals Types
export interface CandidateBox {
  id: string;
  class: 'car' | 'bus' | 'motorcycle' | 'pedestrian';
  confidence: number;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  isPrimary?: boolean;
}

export interface IoUComparison {
  boxAId: string;
  boxBId: string;
  boxAName: string;
  boxBName: string;
  intersectionArea: number;
  unionArea: number;
  iou: number;
  verdict: 'keep' | 'suppress';
}

// Traffic Signs Types
export interface TrafficSignItem {
  id: string;
  name: string;
  category: 'Regulatory' | 'Warning' | 'Mandatory' | 'Informative';
  shape: 'Octagon' | 'Circle' | 'Triangle' | 'Rectangle';
  color: string;
  meaning: string;
  avAction: string;
  datasetFrequency: string;
  simulatedPredictions: {
    label: string;
    probability: number;
  }[];
}

// Sensor Fusion Types
export type SensorType = 'camera' | 'lidar' | 'radar' | 'ultrasonic' | 'gps_imu';

export interface SensorSpec {
  id: SensorType;
  name: string;
  shortName: string;
  iconName: string;
  color: string;
  rangeMeters: number;
  fovDegrees: number;
  refreshRateHz: number;
  spatialResolution: 'Very High' | 'High' | 'Medium' | 'Low';
  weatherTolerance: 'Low (Fair weather)' | 'Medium (Degrades in fog/snow)' | 'Very High (All-weather)' | 'High';
  estimatedCost: '$' | '$$' | '$$$' | '$$$$';
  primaryRole: string;
  keyStrengths: string[];
  limitations: string[];
  sampleDataFormat: string;
}

// Training Lifecycle Types
export interface TrainingLifecycleStage {
  id: string;
  stageNumber: number;
  title: string;
  objective: string;
  whyRequired: string;
  avExample: string;
  keyOutput: string;
  toolsUsed: string[];
}
