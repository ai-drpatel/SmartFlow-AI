import { Point, Direction, TurnType, VehicleType, SignalColor } from '@/types/simulation';

export type DrivingMode = 'manual' | 'assisted' | 'autonomous';

export type DrivingState =
  | 'IDLE'
  | 'CRUISING'
  | 'APPROACHING_INTERSECTION'
  | 'SLOWING_DOWN'
  | 'STOPPING'
  | 'WAITING_FOR_SIGNAL'
  | 'WAITING_FOR_PEDESTRIAN'
  | 'TURNING'
  | 'FOLLOWING_VEHICLE'
  | 'OBSTACLE_AVOIDANCE'
  | 'EMERGENCY_YIELD'
  | 'RESUMING'
  | 'ARRIVED';

export interface AutonomousVehicleTelemetry {
  id: string;
  type: VehicleType;
  pos: Point;
  angle: number; // radians
  headingDeg: number;
  speedPx: number;
  speedKmh: number;
  targetSpeedKmh: number;
  accel: number;
  throttlePct: number;
  brakePct: number;
  steeringAngleDeg: number;
  currentLane: number;
  approach: Direction;
  selectedTurn: TurnType;
  distTravelled: number;
  distToStopLine: number;
  distToLeadVehicle: number | null;
  distToNextWaypoint: number;
  drivingState: DrivingState;
  drivingMode: DrivingMode;
  inIntersection: boolean;
  cleared: boolean;
}

export interface PerceivedEntity {
  id: string;
  type: 'vehicle' | 'pedestrian' | 'signal' | 'obstacle';
  subType: string;
  pos: Point;
  relDistanceMeters: number;
  relSpeedKmh: number;
  angleDeg: number;
  bbox: { x: number; y: number; w: number; h: number };
  confidence: number;
  trackingStatus: 'active' | 'occluded' | 'lost';
  riskLevel: 'safe' | 'caution' | 'critical';
  direction?: Direction;
  signalColor?: SignalColor;
}

export interface BehaviorPrediction {
  entityId: string;
  entityType: string;
  currentHeadingDeg: number;
  predictedTrajectory: Point[];
  intention: string;
  timeHorizonSec: number;
  conflictProbability: number; // 0 to 1
  conflictPoint?: Point;
}

export interface PathPlanningState {
  currentWaypointIdx: number;
  totalWaypoints: number;
  waypoints: Point[];
  plannedPathLength: number;
  remainingDistance: number;
  routeType: TurnType;
  alternativeRouteAvailable: boolean;
  hasObstacleOnPath: boolean;
}

export interface DecisionExplanation {
  timestamp: number;
  state: DrivingState;
  situation: string;
  inputs: {
    leadVehicleDistM?: number | null;
    signalColor?: SignalColor;
    pedestrianInCorridor?: boolean;
    emergencyApproaching?: boolean;
    speedLimitKmh?: number;
    distToStopLineM?: number;
  };
  decisionMade: string;
  reason: string;
  nextAction: string;
}

export interface ControlOutputs {
  steeringAngleDeg: number;
  throttlePct: number;
  brakePct: number;
  targetSpeedKmh: number;
  actualSpeedKmh: number;
  gear: 'P' | 'R' | 'N' | 'D';
}

export interface AutonomousAnalytics {
  totalDistanceMeters: number;
  avgSpeedKmh: number;
  maxSpeedKmh: number;
  stopCount: number;
  redSignalCompliancePct: number;
  pedestrianYields: number;
  obstacleAvoidances: number;
  completedRoutes: number;
  activeDrivingTimeSec: number;
  speedHistory: { time: string; speed: number; target: number }[];
  stateDistribution: Record<string, number>;
  safetyEvents: { id: string; time: number; type: 'info' | 'warning' | 'critical'; message: string }[];
}

export interface ManualVsAutonomousMetrics {
  stops: number;
  avgSpeedKmh: number;
  waitTimeSec: number;
  signalCompliancePct: number;
  pedestrianYields: number;
  routeCompletionTimeSec: number;
  fuelEfficiencyIndex: number;
}
