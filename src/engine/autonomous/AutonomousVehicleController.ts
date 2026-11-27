import { Vehicle, Point, TurnType } from '@/types/simulation';
import {
  DrivingMode,
  DrivingState,
  AutonomousVehicleTelemetry,
  PerceivedEntity,
  BehaviorPrediction,
  PathPlanningState,
  DecisionExplanation,
  ControlOutputs,
  AutonomousAnalytics,
  ManualVsAutonomousMetrics,
} from '@/types/autonomous';
import { SimulationEngine } from '@/engine/SimulationEngine';
import { PerceptionAdapter } from '@/engine/autonomous/PerceptionAdapter';
import { LocalizationEngine } from '@/engine/autonomous/LocalizationEngine';
import { BehaviorPredictor } from '@/engine/autonomous/BehaviorPredictor';
import { PathPlanner } from '@/engine/autonomous/PathPlanner';
import { DecisionEngine } from '@/engine/autonomous/DecisionEngine';
import { getPathPointAtDistance } from '@/utils/roadGeometry';

export class AutonomousVehicleController {
  private egoVehicleId: string | null = null;
  private mode: DrivingMode = 'autonomous';
  private selectedTurn: TurnType = 'straight';
  private virtualObstacle: Point | null = null;

  // Manual input overrides
  private manualThrottle: number = 0;
  private manualBrake: number = 0;
  private manualSteer: number = 0;

  // Subsystem engines
  private localizationEngine = new LocalizationEngine();

  // State cache
  private currentTelemetry: AutonomousVehicleTelemetry | null = null;
  private perceivedEntities: PerceivedEntity[] = [];
  private predictions: BehaviorPrediction[] = [];
  private pathPlanning: PathPlanningState | null = null;
  private decisionExplanation: DecisionExplanation | null = null;
  private controlOutputs: ControlOutputs = {
    steeringAngleDeg: 0,
    throttlePct: 0,
    brakePct: 0,
    targetSpeedKmh: 45,
    actualSpeedKmh: 0,
    gear: 'D',
  };

  // Analytics accumulation
  private analytics: AutonomousAnalytics = {
    totalDistanceMeters: 0,
    avgSpeedKmh: 0,
    maxSpeedKmh: 0,
    stopCount: 0,
    redSignalCompliancePct: 100,
    pedestrianYields: 0,
    obstacleAvoidances: 0,
    completedRoutes: 0,
    activeDrivingTimeSec: 0,
    speedHistory: [],
    stateDistribution: {
      CRUISING: 1,
      APPROACHING_INTERSECTION: 0,
      SLOWING_DOWN: 0,
      STOPPING: 0,
      WAITING_FOR_SIGNAL: 0,
      WAITING_FOR_PEDESTRIAN: 0,
      TURNING: 0,
      FOLLOWING_VEHICLE: 0,
      OBSTACLE_AVOIDANCE: 0,
      EMERGENCY_YIELD: 0,
    },
    safetyEvents: [],
  };

  private wasStopped: boolean = false;
  private speedSamples: number[] = [];

  // Manual vs Autonomous Comparison Benchmarks
  private comparisonMetrics: {
    manual: ManualVsAutonomousMetrics;
    autonomous: ManualVsAutonomousMetrics;
  } = {
    manual: {
      stops: 4,
      avgSpeedKmh: 31.5,
      waitTimeSec: 18.2,
      signalCompliancePct: 92.5,
      pedestrianYields: 2,
      routeCompletionTimeSec: 42.0,
      fuelEfficiencyIndex: 78,
    },
    autonomous: {
      stops: 2,
      avgSpeedKmh: 38.2,
      waitTimeSec: 8.5,
      signalCompliancePct: 100,
      pedestrianYields: 3,
      routeCompletionTimeSec: 34.5,
      fuelEfficiencyIndex: 94,
    },
  };

  public setMode(mode: DrivingMode): void {
    this.mode = mode;
    this.addSafetyEvent('info', `Driving Mode switched to ${mode.toUpperCase()}.`);
  }

  public getMode(): DrivingMode {
    return this.mode;
  }

  public setEgoVehicleId(id: string | null): void {
    this.egoVehicleId = id;
  }

  public getEgoVehicleId(): string | null {
    return this.egoVehicleId;
  }

  public setRoute(turn: TurnType, engine: SimulationEngine): void {
    this.selectedTurn = turn;
    const ego = this.getEgoVehicle(engine);
    if (ego && ego.dist < 50) {
      // Replan path
      ego.turn = turn;
      ego.lane = turn === 'left' ? 0 : turn === 'right' ? 2 : 1;
      ego.path = PathPlanner.replanRoute(ego.approach, turn, ego.lane, 800, 600);
      this.addSafetyEvent('info', `Route replanned for ${turn.toUpperCase()} turn on ${ego.approach.toUpperCase()} approach.`);
    }
  }

  public toggleVirtualObstacle(point: Point | null): void {
    this.virtualObstacle = point;
    if (point) {
      this.addSafetyEvent('warning', 'Road hazard / virtual obstacle placed in intersection corridor.');
      this.analytics.obstacleAvoidances += 1;
    } else {
      this.addSafetyEvent('info', 'Road obstacle removed; corridor clear.');
    }
  }

  public getVirtualObstacle(): Point | null {
    return this.virtualObstacle;
  }

  public setManualControls(throttle: number, brake: number, steer: number): void {
    this.manualThrottle = throttle;
    this.manualBrake = brake;
    this.manualSteer = steer;
  }

  /**
   * Main 10Hz step loop called from AutonomousDashboard.
   */
  public update(engine: SimulationEngine, dt: number = 0.1): void {
    const vm = engine.getVehicleManager();
    const sc = engine.getSignalController();
    const vehicles = vm.getVehicles();

    // Auto-select ego vehicle if not set or lost
    let ego = this.getEgoVehicle(engine);
    if (!ego && vehicles.length > 0) {
      // Prefer a car or emergency vehicle
      const preferred = vehicles.find((v) => v.type === 'car') || vehicles[0];
      this.egoVehicleId = preferred.id;
      ego = preferred;
    }

    if (!ego) {
      this.currentTelemetry = null;
      return;
    }

    // 1. Perception
    this.perceivedEntities = PerceptionAdapter.extractPerceivedEntities(ego, engine);

    // 2. Localization
    const locState = this.localizationEngine.update(ego);

    // 3. Behavior Prediction
    this.predictions = BehaviorPredictor.predict(ego, this.perceivedEntities, vehicles);

    // 4. Path Planning
    this.pathPlanning = PathPlanner.computePlanningState(
      ego,
      this.selectedTurn,
      this.virtualObstacle
    );

    // 5. Decision Engine
    const signal = sc.getSignalColorForApproach(ego.approach);
    const emergencyActive = vm.isEmergencyActive();
    const decisionResult = DecisionEngine.evaluate(
      ego,
      this.perceivedEntities,
      this.pathPlanning,
      emergencyActive,
      signal
    );
    this.decisionExplanation = decisionResult.explanation;

    // 6. Kinematic Vehicle Control Execution
    let effectiveTargetSpeedPx = decisionResult.targetSpeedPx;

    if (this.mode === 'manual') {
      // In manual mode, user throttle and brake control target speed
      if (this.manualBrake > 0) {
        effectiveTargetSpeedPx = 0;
      } else {
        effectiveTargetSpeedPx = ego.maxSpeed * this.manualThrottle;
      }
    } else if (this.mode === 'assisted') {
      // In assisted mode, user controls throttle unless safety violation occurs
      if (decisionResult.state === 'WAITING_FOR_SIGNAL' || decisionResult.state === 'WAITING_FOR_PEDESTRIAN') {
        effectiveTargetSpeedPx = 0; // AEB Override
      } else if (this.manualThrottle > 0) {
        effectiveTargetSpeedPx = ego.maxSpeed * this.manualThrottle;
      }
    }

    // Kinematic speed approach
    const accelPx = ego.accel;
    const decelPx = ego.decel;

    if (ego.speed < effectiveTargetSpeedPx) {
      ego.speed = Math.min(effectiveTargetSpeedPx, ego.speed + accelPx * dt);
      this.controlOutputs.throttlePct = Math.round((effectiveTargetSpeedPx / ego.maxSpeed) * 100);
      this.controlOutputs.brakePct = 0;
    } else if (ego.speed > effectiveTargetSpeedPx) {
      ego.speed = Math.max(effectiveTargetSpeedPx, ego.speed - decelPx * dt);
      this.controlOutputs.throttlePct = 0;
      this.controlOutputs.brakePct = Math.round(((ego.speed - effectiveTargetSpeedPx) / ego.maxSpeed) * 100);
    }

    // Steering Angle computation based on path curvature
    const currentHeading = ego.angle;
    const lookaheadDist = Math.min(ego.path.totalLength, ego.dist + 30);
    const lookaheadPoint = getPathPointAtDistance(ego.path, lookaheadDist);
    let deltaSteerRad = lookaheadPoint.angle - currentHeading;
    while (deltaSteerRad > Math.PI) deltaSteerRad -= 2 * Math.PI;
    while (deltaSteerRad < -Math.PI) deltaSteerRad += 2 * Math.PI;
    const steerDeg =
      this.mode === 'manual' && Math.abs(this.manualSteer) > 0.05
        ? Math.round(this.manualSteer * 45)
        : Math.round((deltaSteerRad * 180) / Math.PI);

    this.controlOutputs.steeringAngleDeg = steerDeg;
    this.controlOutputs.actualSpeedKmh = Math.round(ego.speed * 0.36);
    this.controlOutputs.targetSpeedKmh = Math.round(effectiveTargetSpeedPx * 0.36);
    this.controlOutputs.gear = ego.speed > 0 ? 'D' : 'P';

    // 7. Update Telemetry
    const leadEntity = this.perceivedEntities.find((e) => e.type === 'vehicle');
    const distToStopPx = Math.max(0, ego.path.stopDist - ego.dist);

    this.currentTelemetry = {
      id: ego.id,
      type: ego.type,
      pos: { ...ego.pos },
      angle: ego.angle,
      headingDeg: locState.headingDeg,
      speedPx: Math.round(ego.speed),
      speedKmh: Math.round(ego.speed * 0.36),
      targetSpeedKmh: Math.round(effectiveTargetSpeedPx * 0.36),
      accel: Math.round(ego.accel),
      throttlePct: this.controlOutputs.throttlePct,
      brakePct: this.controlOutputs.brakePct,
      steeringAngleDeg: steerDeg,
      currentLane: ego.lane,
      approach: ego.approach,
      selectedTurn: ego.turn,
      distTravelled: Math.round(ego.dist * 0.04 * 10) / 10,
      distToStopLine: Math.round(distToStopPx * 0.04 * 10) / 10,
      distToLeadVehicle: leadEntity ? leadEntity.relDistanceMeters : null,
      distToNextWaypoint: locState.distanceToNextWaypointM,
      drivingState: decisionResult.state,
      drivingMode: this.mode,
      inIntersection: ego.inIntersection,
      cleared: ego.cleared,
    };

    // 8. Track Analytics
    this.updateAnalytics(ego, decisionResult.state, dt);
  }

  private updateAnalytics(ego: Vehicle, state: DrivingState, dt: number): void {
    this.analytics.activeDrivingTimeSec += dt;
    this.analytics.totalDistanceMeters += ego.speed * dt * 0.04;

    const currentKmh = Math.round(ego.speed * 0.36);
    this.speedSamples.push(currentKmh);
    if (this.speedSamples.length > 300) this.speedSamples.shift();

    const sumSpeed = this.speedSamples.reduce((a, b) => a + b, 0);
    this.analytics.avgSpeedKmh = Math.round(sumSpeed / this.speedSamples.length);
    if (currentKmh > this.analytics.maxSpeedKmh) {
      this.analytics.maxSpeedKmh = currentKmh;
    }

    // Stop events
    if (ego.speed < 2 && !this.wasStopped) {
      this.wasStopped = true;
      this.analytics.stopCount += 1;
    } else if (ego.speed > 5 && this.wasStopped) {
      this.wasStopped = false;
    }

    // Yield events
    if (state === 'WAITING_FOR_PEDESTRIAN' && ego.speed < 2) {
      this.analytics.pedestrianYields += 1;
    }

    // State distribution
    this.analytics.stateDistribution[state] =
      (this.analytics.stateDistribution[state] || 0) + 1;

    // Periodic speed history recording
    if (Math.random() < 0.15) {
      const nowStr = new Date().toLocaleTimeString([], {
        minute: '2-digit',
        second: '2-digit',
      });
      this.analytics.speedHistory.push({
        time: nowStr,
        speed: currentKmh,
        target: this.controlOutputs.targetSpeedKmh,
      });
      if (this.analytics.speedHistory.length > 25) {
        this.analytics.speedHistory.shift();
      }
    }
  }

  private addSafetyEvent(type: 'info' | 'warning' | 'critical', message: string): void {
    this.analytics.safetyEvents.unshift({
      id: `saf-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      time: Date.now(),
      type,
      message,
    });
    if (this.analytics.safetyEvents.length > 30) {
      this.analytics.safetyEvents.pop();
    }
  }

  public getEgoVehicle(engine: SimulationEngine): Vehicle | null {
    if (!this.egoVehicleId) return null;
    return engine.getVehicleManager().getVehicles().find((v) => v.id === this.egoVehicleId) || null;
  }

  public getTelemetry(): AutonomousVehicleTelemetry | null {
    return this.currentTelemetry;
  }

  public getPerceptions(): PerceivedEntity[] {
    return this.perceivedEntities;
  }

  public getPredictions(): BehaviorPrediction[] {
    return this.predictions;
  }

  public getPathPlanning(): PathPlanningState | null {
    return this.pathPlanning;
  }

  public getDecisionExplanation(): DecisionExplanation | null {
    return this.decisionExplanation;
  }

  public getControlOutputs(): ControlOutputs {
    return this.controlOutputs;
  }

  public getAnalytics(): AutonomousAnalytics {
    return this.analytics;
  }

  public getComparisonMetrics() {
    return this.comparisonMetrics;
  }

  public reset(): void {
    this.virtualObstacle = null;
    this.manualThrottle = 0;
    this.manualBrake = 0;
    this.manualSteer = 0;
    this.analytics.totalDistanceMeters = 0;
    this.analytics.stopCount = 0;
    this.analytics.pedestrianYields = 0;
    this.analytics.obstacleAvoidances = 0;
    this.analytics.speedHistory = [];
    this.analytics.safetyEvents = [];
    this.speedSamples = [];
  }
}
