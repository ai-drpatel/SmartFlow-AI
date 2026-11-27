// ─── Core Primitives ────────────────────────────────────────────────
export type Direction = 'north' | 'south' | 'east' | 'west';
export type TurnType = 'left' | 'straight' | 'right';
export type SignalColor = 'red' | 'yellow' | 'green';
export type VehicleType = 'car' | 'bus' | 'truck' | 'motorcycle' | 'autorickshaw' | 'emergency';
export type TrafficLevel = 'low' | 'medium' | 'high' | 'critical';
export type SignalMode = 'fixed' | 'adaptive';

export interface Point { x: number; y: number; }

// ─── Vehicle Path ───────────────────────────────────────────────────
export interface VehiclePath {
  waypoints: Point[];
  cumDist: number[];      // cumulative distance at each waypoint
  totalLength: number;
  stopDist: number;        // distance at which to stop for red signal
  entryDist: number;       // distance at which vehicle enters intersection box
  exitDist: number;        // distance at which vehicle exits intersection box
}

// ─── Vehicle ────────────────────────────────────────────────────────
export interface Vehicle {
  id: string;
  type: VehicleType;
  pos: Point;
  angle: number;
  speed: number;
  maxSpeed: number;
  accel: number;
  decel: number;
  w: number;
  h: number;
  color: string;
  approach: Direction;
  turn: TurnType;
  lane: number;
  path: VehiclePath;
  dist: number;           // distance traveled along path
  inIntersection: boolean;
  cleared: boolean;
  waitTime: number;
}

// ─── Vehicle Configs ────────────────────────────────────────────────
export interface VehicleConfig {
  w: number; h: number;
  maxSpeed: number; accel: number; decel: number;
  colors: string[];
}

export const VEHICLE_CONFIGS: Record<VehicleType, VehicleConfig> = {
  car:          { w: 15, h: 26, maxSpeed: 125, accel: 65,  decel: 110, colors: ['#3B82F6','#60A5FA','#2563EB','#818CF8','#A78BFA','#38BDF8','#6366F1'] },
  bus:          { w: 20, h: 46, maxSpeed: 75,  accel: 28,  decel: 75,  colors: ['#F59E0B','#D97706'] },
  truck:        { w: 19, h: 42, maxSpeed: 65,  accel: 22,  decel: 65,  colors: ['#8B5CF6','#7C3AED'] },
  motorcycle:   { w: 8,  h: 16, maxSpeed: 150, accel: 95,  decel: 130, colors: ['#10B981','#059669','#34D399'] },
  autorickshaw: { w: 13, h: 20, maxSpeed: 65,  accel: 45,  decel: 85,  colors: ['#FBBF24','#06B6D4','#22D3EE'] },
  emergency:    { w: 17, h: 32, maxSpeed: 170, accel: 85,  decel: 125, colors: ['#EF4444'] },
};

// ─── Pedestrian ─────────────────────────────────────────────────────
export interface Pedestrian {
  id: string;
  pos: Point;
  speed: number;
  state: 'walking' | 'waiting' | 'crossing';
  waypoints: Point[];
  wpIndex: number;
  crossing: 'ns' | 'ew';   // which crosswalk set
  color: string;
}

// ─── Traffic Signal ─────────────────────────────────────────────────
export interface SignalState {
  dir: Direction;
  color: SignalColor;
  pedSignal: 'walk' | 'wait';
  timer: number;
}

// ─── Events ─────────────────────────────────────────────────────────
export interface SimEvent {
  id: string;
  time: number;
  cat: 'vehicle' | 'signal' | 'pedestrian' | 'density' | 'emergency' | 'adaptive';
  msg: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

// ─── Statistics ─────────────────────────────────────────────────────
export interface ApproachInfo {
  dir: Direction;
  count: number;
  queue: number;
  level: TrafficLevel;
  pct: number;
}

export interface SimStats {
  vehicles: number;
  byType: Record<VehicleType, number>;
  peds: number;
  waiting: number;
  passed: number;
  level: TrafficLevel;
  avgSpeed: number;
  avgWait: number;
  approaches: ApproachInfo[];
  signals: SignalState[];
  phase: string;
  events: SimEvent[];
  mode: SignalMode;
  adaptiveReason: string;
  emergencyActive: boolean;
  elapsed: number;
}

// ─── Road Geometry ──────────────────────────────────────────────────
export const LANE_W = 26;
export const LANES = 3;
export const ROAD_HW = LANES * LANE_W;       // 78
export const CROSSWALK_W = 18;
export const SIDEWALK_W = 16;
export const SPAWN_OFFSET = 80;
export const BEZIER_PTS = 12;

// ─── Helpers ────────────────────────────────────────────────────────
let _uid = 0;
export function uid(prefix: string): string { return `${prefix}-${++_uid}-${(Math.random()*1e4)|0}`; }

export function dist(a: Point, b: Point): number {
  const dx = a.x - b.x, dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export function pickRandom<T>(arr: T[]): T {
  return arr[(Math.random() * arr.length) | 0];
}
