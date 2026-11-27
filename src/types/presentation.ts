import { TrafficLevel } from './simulation';

export interface PresentationSlide {
  id: number;
  slideNumber: number;
  title: string;
  subtitle?: string;
  category: 'intro' | 'problem' | 'ai-concepts' | 'perception' | 'traffic' | 'autonomous' | 'simulation' | 'industry' | 'conclusion' | 'architecture';
  keyTakeaway: string;
  bulletPoints: string[];
  technicalDetails?: {
    label: string;
    value: string;
  }[];
  diagramType?: 'architecture' | 'cnn-pipeline' | 'yolo-grid' | 'sensor-fusion' | 'av-stack' | 'signal-timing' | 'case-study' | 'simulation-demo' | 'qa';
  footerNote?: string;
}

export interface GuidedDemoStep {
  step: number;
  title: string;
  targetPage: string;
  moduleName: string;
  badge: string;
  objective: string;
  description: string;
  suggestedActions: string[];
  academicContext: string;
}

export interface PredefinedScenario {
  id: 'normal' | 'congestion' | 'emergency';
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  trafficDensity: TrafficLevel;
  signalMode: 'fixed' | 'adaptive';
  spawnEmergency: boolean;
  expectedOutcomes: string[];
  pedestrians: boolean;
  speed: number;
}
