import {
  Vehicle,
  VehicleType,
  Direction,
  TurnType,
  VEHICLE_CONFIGS,
  TrafficLevel,
  SimEvent,
  uid,
  pickRandom,
  dist,
} from '@/types/simulation';
import { generatePath, getPathPointAtDistance } from '@/utils/roadGeometry';
import { TrafficSignalController } from '@/engine/TrafficSignalController';

const VEHICLE_SPAWN_WEIGHTS: { type: VehicleType; weight: number }[] = [
  { type: 'car', weight: 45 },
  { type: 'autorickshaw', weight: 22 },
  { type: 'motorcycle', weight: 18 },
  { type: 'bus', weight: 8 },
  { type: 'truck', weight: 7 },
];

export class VehicleManager {
  private vehicles: Vehicle[] = [];
  private width: number = 800;
  private height: number = 600;
  private densityLevel: TrafficLevel = 'medium';
  private spawnTimer: number = 0;
  private passedCount: number = 0;
  private emergencyActive: boolean = false;
  private emergencyVehicleId: string | null = null;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  public setDimensions(width: number, height: number): void {
    this.width = width;
    this.height = height;
  }

  public setDensityLevel(level: TrafficLevel, onEvent?: (evt: SimEvent) => void): void {
    if (this.densityLevel !== level) {
      this.densityLevel = level;
      onEvent?.({
        id: uid('evt'),
        time: Date.now(),
        cat: 'density',
        msg: `Traffic Density configured to ${level.toUpperCase()}. Spawning frequencies adjusted dynamically.`,
        type: 'info',
      });
    }
  }

  public getDensityLevel(): TrafficLevel {
    return this.densityLevel;
  }

  public getVehicles(): Vehicle[] {
    return this.vehicles;
  }

  public getPassedCount(): number {
    return this.passedCount;
  }

  public isEmergencyActive(): boolean {
    return this.emergencyActive;
  }

  public reset(): void {
    this.vehicles = [];
    this.spawnTimer = 0;
    this.passedCount = 0;
    this.emergencyActive = false;
    this.emergencyVehicleId = null;
  }

  /**
   * Spawns an emergency vehicle with siren and notifies signal controller.
   */
  public spawnEmergency(
    signalController: TrafficSignalController,
    onEvent?: (evt: SimEvent) => void
  ): boolean {
    if (this.emergencyActive) return false;

    // Pick an approach with fewest obstacles or random
    const approach: Direction = pickRandom(['north', 'south', 'east', 'west']);
    // Emergency vehicle prefers straight lane (lane 1)
    const turn: TurnType = 'straight';
    const lane = 1;

    const path = generatePath(approach, turn, lane, this.width, this.height);
    const cfg = VEHICLE_CONFIGS.emergency;

    const v: Vehicle = {
      id: uid('veh-emerg'),
      type: 'emergency',
      pos: { ...path.waypoints[0] },
      angle: 0,
      speed: cfg.maxSpeed * 0.7,
      maxSpeed: cfg.maxSpeed,
      accel: cfg.accel,
      decel: cfg.decel,
      w: cfg.w,
      h: cfg.h,
      color: cfg.colors[0],
      approach,
      turn,
      lane,
      path,
      dist: 0,
      inIntersection: false,
      cleared: false,
      waitTime: 0,
    };

    const initial = getPathPointAtDistance(path, 0);
    v.pos = initial.point;
    v.angle = initial.angle;

    this.vehicles.push(v);
    this.emergencyActive = true;
    this.emergencyVehicleId = v.id;

    signalController.triggerEmergencyPriority(approach, onEvent);

    onEvent?.({
      id: uid('evt'),
      time: Date.now(),
      cat: 'emergency',
      msg: `Emergency Ambulance deployed on ${approach.toUpperCase()} corridor. Priority signal preempted.`,
      type: 'warning',
    });

    return true;
  }

  /**
   * Manual vehicle spawn request from UI.
   */
  public spawnSpecificVehicle(
    type: VehicleType,
    onEvent?: (evt: SimEvent) => void
  ): boolean {
    const approaches: Direction[] = ['north', 'south', 'east', 'west'];
    const approach = pickRandom(approaches);

    // Turn selection based on realistic distribution
    const rand = Math.random();
    let turn: TurnType = 'straight';
    let lane = 1;

    if (rand < 0.25) {
      turn = 'left';
      lane = 0; // Outer lane for near left turn
    } else if (rand > 0.78) {
      turn = 'right';
      lane = 2; // Inner lane for sweeping right turn
    } else {
      turn = 'straight';
      lane = 1; // Middle lane
    }

    return this.createAndInsertVehicle(type, approach, turn, lane, onEvent);
  }

  private createAndInsertVehicle(
    type: VehicleType,
    approach: Direction,
    turn: TurnType,
    lane: number,
    onEvent?: (evt: SimEvent) => void
  ): boolean {
    const path = generatePath(approach, turn, lane, this.width, this.height);
    const cfg = VEHICLE_CONFIGS[type];

    // Check if spawn point is already blocked by a nearby vehicle
    const spawnBlocked = this.vehicles.some(
      (v) => v.approach === approach && v.lane === lane && v.dist < 55
    );

    if (spawnBlocked) {
      return false; // Defer spawn to prevent collision
    }

    const v: Vehicle = {
      id: uid('veh'),
      type,
      pos: { ...path.waypoints[0] },
      angle: 0,
      speed: cfg.maxSpeed * 0.6,
      maxSpeed: cfg.maxSpeed * (0.88 + Math.random() * 0.24), // subtle driver variance
      accel: cfg.accel,
      decel: cfg.decel,
      w: cfg.w,
      h: cfg.h,
      color: pickRandom(cfg.colors),
      approach,
      turn,
      lane,
      path,
      dist: 0,
      inIntersection: false,
      cleared: false,
      waitTime: 0,
    };

    const initial = getPathPointAtDistance(path, 0);
    v.pos = initial.point;
    v.angle = initial.angle;

    this.vehicles.push(v);

    if (this.vehicles.length % 8 === 0) {
      onEvent?.({
        id: uid('evt'),
        time: Date.now(),
        cat: 'vehicle',
        msg: `${type.toUpperCase()} entered ${approach.toUpperCase()} approach (Lane ${lane + 1}, turning ${turn}).`,
        type: 'info',
      });
    }

    return true;
  }

  private spawnRandomVehicle(onEvent?: (evt: SimEvent) => void): void {
    // Pick vehicle type based on weighted distribution
    const totalWeight = VEHICLE_SPAWN_WEIGHTS.reduce((acc, item) => acc + item.weight, 0);
    let r = Math.random() * totalWeight;
    let chosenType: VehicleType = 'car';

    for (const item of VEHICLE_SPAWN_WEIGHTS) {
      if (r <= item.weight) {
        chosenType = item.type;
        break;
      }
      r -= item.weight;
    }

    const approaches: Direction[] = ['north', 'south', 'east', 'west'];
    const approach = pickRandom(approaches);

    // Distribution: 60% straight, 22% left, 18% right
    const rand = Math.random();
    let turn: TurnType = 'straight';
    let lane = 1;

    if (rand < 0.22) {
      turn = 'left';
      lane = 0;
    } else if (rand > 0.82) {
      turn = 'right';
      lane = 2;
    } else {
      turn = 'straight';
      lane = 1;
    }

    this.createAndInsertVehicle(chosenType, approach, turn, lane, onEvent);
  }

  public update(
    dt: number,
    signalController: TrafficSignalController,
    onEvent?: (evt: SimEvent) => void
  ): void {
    // 1. Automatic Spawn handling
    const spawnInterval =
      this.densityLevel === 'low'
        ? 2.8
        : this.densityLevel === 'high'
        ? 1.0
        : 1.8;

    this.spawnTimer += dt;
    const maxActiveVehicles =
      this.densityLevel === 'low'
        ? 14
        : this.densityLevel === 'high'
        ? 34
        : 22;

    if (this.spawnTimer >= spawnInterval && this.vehicles.length < maxActiveVehicles) {
      this.spawnTimer = 0;
      this.spawnRandomVehicle(onEvent);
    }

    // 2. Physics & Car-Following Updates
    for (let i = this.vehicles.length - 1; i >= 0; i--) {
      const v = this.vehicles[i];

      // Track in-intersection state
      const wasInIntersection = v.inIntersection;
      v.inIntersection = v.dist >= v.path.entryDist && v.dist <= v.path.exitDist;

      if (!wasInIntersection && v.inIntersection && v.type === 'emergency') {
        onEvent?.({
          id: uid('evt'),
          time: Date.now(),
          cat: 'emergency',
          msg: 'Emergency vehicle currently traversing intersection box.',
          type: 'warning',
        });
      }

      if (v.dist > v.path.exitDist) {
        v.cleared = true;
      }

      // Track wait time if vehicle is stationary or crawling
      if (v.speed < 4) {
        v.waitTime += dt;
      }

      // Check if emergency vehicle cleared intersection
      if (v.id === this.emergencyVehicleId && v.cleared) {
        this.emergencyActive = false;
        this.emergencyVehicleId = null;
        signalController.clearEmergencyPriority(onEvent);
      }

      // Compute desired acceleration / braking using Intelligent Car Following Model
      const targetAccel = this.calculateAcceleration(v, signalController);

      // Apply acceleration with speed clamping
      v.speed = Math.max(0, Math.min(v.maxSpeed, v.speed + targetAccel * dt));
      v.dist += v.speed * dt;

      // Update spatial coordinates & angle along path
      const { point, angle } = getPathPointAtDistance(v.path, v.dist);
      v.pos = point;
      v.angle = angle;

      // Despawn when completed path
      if (v.dist >= v.path.totalLength) {
        this.vehicles.splice(i, 1);
        this.passedCount++;
      }
    }
  }

  /**
   * Calculates car-following acceleration/braking with collision prevention and traffic signal respect.
   */
  private calculateAcceleration(
    v: Vehicle,
    signalController: TrafficSignalController
  ): number {
    const isEmergency = v.type === 'emergency';

    // 1. Free-flow acceleration towards maximum speed
    const freeAccel = v.accel * (1 - Math.pow(v.speed / v.maxSpeed, 4));

    let minInteractionAccel = freeAccel;

    // 2. Lead Vehicle Interaction in the same lane
    let nearestLeadDist = Infinity;
    let leadSpeed = 0;

    for (const other of this.vehicles) {
      if (other.id === v.id) continue;

      // Check if other is ahead in the same approach and same lane
      if (other.approach === v.approach && other.lane === v.lane) {
        const gap = other.dist - other.h / 2 - (v.dist + v.h / 2);
        if (gap > 0 && gap < nearestLeadDist) {
          nearestLeadDist = gap;
          leadSpeed = other.speed;
        }
      }
    }

    if (nearestLeadDist < 120) {
      // Desired safe gap s*(v, delta_v) = s0 + v * T + (v * delta_v) / (2 * sqrt(a * b))
      const s0 = 10; // minimum standstill distance (px)
      const T = 1.2; // safe time headway (s)
      const deltaV = v.speed - leadSpeed;
      const safeGap = s0 + Math.max(0, v.speed * T + (v.speed * deltaV) / (2 * Math.sqrt(v.accel * v.decel)));

      const carFollowAccel = -v.decel * Math.pow(safeGap / Math.max(1, nearestLeadDist), 2);
      if (carFollowAccel < minInteractionAccel) {
        minInteractionAccel = carFollowAccel;
      }
    }

    // 3. Traffic Signal Interaction
    if (!v.inIntersection && !v.cleared) {
      const distToStopLine = v.path.stopDist - (v.dist + v.h / 2);

      // If approaching stop line
      if (distToStopLine > -8 && distToStopLine < 140) {
        const signalColor = signalController.getSignalColorForApproach(v.approach);

        // Emergency vehicles ignore red light under priority
        const mustStopForSignal =
          !isEmergency &&
          (signalColor === 'red' || (signalColor === 'yellow' && distToStopLine > 24));

        if (mustStopForSignal) {
          const s0 = 6; // distance to stop line
          const brakeAccel =
            distToStopLine <= 4
              ? -v.decel * 1.5 // Full brake at stop line
              : -Math.pow(v.speed, 2) / (2 * Math.max(2, distToStopLine - s0));

          if (brakeAccel < minInteractionAccel) {
            minInteractionAccel = Math.max(-v.decel * 1.6, brakeAccel);
          }
        }
      }
    }

    // 4. Yielding on Right Turns in intersection (Left-hand traffic crossing yield)
    if (v.inIntersection && v.turn === 'right' && !isEmergency) {
      const opposingApproach: Direction =
        v.approach === 'north'
          ? 'south'
          : v.approach === 'south'
          ? 'north'
          : v.approach === 'east'
          ? 'west'
          : 'east';

      // Check for oncoming straight vehicles inside or near intersection
      const oncomingRisk = this.vehicles.some(
        (other) =>
          other.approach === opposingApproach &&
          other.turn === 'straight' &&
          other.inIntersection &&
          dist(v.pos, other.pos) < 65
      );

      if (oncomingRisk && v.speed > 8) {
        minInteractionAccel = Math.min(minInteractionAccel, -v.decel * 0.9);
      }
    }

    return Math.max(-v.decel * 1.8, Math.min(v.accel, minInteractionAccel));
  }
}
