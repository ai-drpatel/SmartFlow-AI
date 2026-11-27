// ─── Navigation ─────────────────────────────────────────────────────
import { type LucideIcon } from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: LucideIcon;
  badge?: string;
}

// ─── Metrics & Dashboard ────────────────────────────────────────────
export interface MetricData {
  id: string;
  label: string;
  value: number | string;
  unit?: string;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  color: 'cyan' | 'blue' | 'green' | 'amber' | 'red';
}

export interface ChartDataPoint {
  time: string;
  value: number;
  label?: string;
}

export interface VehicleCategory {
  name: string;
  count: number;
  percentage: number;
  color: string;
}

// ─── Events ─────────────────────────────────────────────────────────
export interface SystemEvent {
  id: string;
  timestamp: string;
  type: 'info' | 'warning' | 'success' | 'error';
  message: string;
  source: string;
}

// ─── Simulation ─────────────────────────────────────────────────────
export type SimulationStatus = 'idle' | 'running' | 'paused' | 'stopped';

export interface TrafficSignal {
  id: string;
  direction: 'north' | 'south' | 'east' | 'west';
  state: 'red' | 'yellow' | 'green';
  timer: number;
}

export interface SimulationState {
  status: SimulationStatus;
  speed: number;
  vehicleCount: number;
  pedestrianCount: number;
  trafficDensity: number;
  elapsedTime: number;
  signals: TrafficSignal[];
}

// ─── Object Detection ───────────────────────────────────────────────
export interface DetectionObject {
  id: string;
  category: string;
  confidence: number;
  timestamp: string;
  bbox?: { x: number; y: number; width: number; height: number };
}

export interface DetectionCategory {
  name: string;
  count: number;
  icon: LucideIcon;
  color: string;
}

// ─── Traffic Intelligence ───────────────────────────────────────────
export interface IntersectionLane {
  direction: 'north' | 'south' | 'east' | 'west';
  density: number;
  vehicleCount: number;
  avgSpeed: number;
  signal: 'red' | 'yellow' | 'green';
  waitTime: number;
}

export interface AIDecision {
  id: string;
  timestamp: string;
  action: string;
  reason: string;
  confidence: number;
  impact: 'positive' | 'neutral' | 'negative';
}

// ─── Deep Learning Lab ──────────────────────────────────────────────
export interface DLSection {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  concepts: string[];
  color: string;
}

// ─── Autonomous Vehicles ────────────────────────────────────────────
export interface AVSection {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  capabilities: string[];
}

// ─── Case Studies ───────────────────────────────────────────────────
export interface CaseStudy {
  id: string;
  company: string;
  title: string;
  description: string;
  technologies: string[];
  highlights: string[];
  logoColor: string;
  accentColor: string;
}

// ─── Status Badge ───────────────────────────────────────────────────
export type StatusVariant = 'success' | 'warning' | 'error' | 'info' | 'neutral';
