import { Direction, TrafficLevel, SignalColor } from '@/types/simulation';

export type ApproachDirection = Direction;

export interface PriorityWeights {
  waitingVehicles: number; // default 0.30
  queueLength: number;     // default 0.25
  waitingTime: number;     // default 0.20
  trafficDensity: number;  // default 0.15
  pedestrianDemand: number;// default 0.10
}

export interface PriorityScoreBreakdown {
  waitingScore: number;
  queueScore: number;
  waitTimeScore: number;
  densityScore: number;
  pedestrianScore: number;
  starvationBoost: number;
  totalScore: number; // 0 to 100
}

export interface ApproachTrafficData {
  direction: ApproachDirection;
  totalVehicles: number;
  waitingVehicles: number;
  movingVehicles: number;
  queueLength: number;
  densityPct: number; // 0 - 100%
  densityLevel: TrafficLevel;
  avgWaitTimeSec: number;
  maxWaitTimeSec: number;
  flowRateVehMin: number;
  pedestriansWaiting: number;
  hasEmergency: boolean;
  currentSignal: SignalColor;
  signalTimerSec: number;
  priorityScore: number; // 0 - 100
  priorityBreakdown: PriorityScoreBreakdown;
  timeSinceLastGreen: number; // seconds (used for anti-starvation)
}

export interface SignalManagementState {
  currentPhase: 'NS_GREEN' | 'NS_YELLOW' | 'ALL_RED_1' | 'EW_GREEN' | 'EW_YELLOW' | 'ALL_RED_2' | 'EMERGENCY_PRIORITY';
  corridor: 'north_south' | 'east_west' | 'emergency';
  currentSignal: SignalColor;
  countdownSec: number;
  allocatedGreenSec: number;
  minGreenSec: number;
  maxGreenSec: number;
  nextScheduledPhase: string;
  mode: 'fixed' | 'adaptive';
  yellowDurationSec: number;
  allRedDurationSec: number;
}

export interface DecisionLogEntry {
  id: string;
  timestamp: number;
  selectedCorridor: string;
  allocatedGreenSec: number;
  reason: string;
  conditionDetected: string;
  influencingFactors: {
    queueLength: number;
    densityPct: number;
    avgWaitSec: number;
    priorityScore: number;
    pedestriansCount: number;
  };
  decisionType: 'phase_switch' | 'green_extension' | 'early_cutoff' | 'emergency_preemption' | 'pedestrian_walk';
}

export interface ComparisonMetrics {
  mode: 'fixed' | 'adaptive';
  totalWaitTimeSec: number;
  avgWaitTimeSec: number;
  avgQueueLength: number;
  maxQueueLength: number;
  vehiclesProcessed: number;
  congestionIndex: number; // 0 to 100
  throughputVehPerMin: number;
}

export interface PerformanceScorecard {
  waitingTimeIndex: number;   // 0 - 100 (higher = less delay)
  queueEfficiency: number;    // 0 - 100 (higher = shorter queues)
  vehicleThroughput: number;  // vehicles / min
  signalUtilization: number;  // % of green time with active flow
  congestionIndex: number;    // 0 - 100 (lower = free flow)
}
