import {
  Direction,
  SignalColor,
  SignalMode,
  SignalState,
  SimEvent,
  Vehicle,
  uid,
} from '@/types/simulation';

export type SignalPhase =
  | 'NS_GREEN'
  | 'NS_YELLOW'
  | 'ALL_RED_1'
  | 'EW_GREEN'
  | 'EW_YELLOW'
  | 'ALL_RED_2'
  | 'EMERGENCY_PRIORITY';

export interface PhaseTimingConfig {
  nsGreen: number;
  nsYellow: number;
  allRed1: number;
  ewGreen: number;
  ewYellow: number;
  allRed2: number;
  minAdaptiveGreen: number;
  maxAdaptiveGreen: number;
}

export const DEFAULT_TIMINGS: PhaseTimingConfig = {
  nsGreen: 20,
  nsYellow: 3,
  allRed1: 2,
  ewGreen: 20,
  ewYellow: 3,
  allRed2: 2,
  minAdaptiveGreen: 12,
  maxAdaptiveGreen: 32,
};

export class TrafficSignalController {
  private phase: SignalPhase = 'NS_GREEN';
  private timer: number = DEFAULT_TIMINGS.nsGreen;
  private mode: SignalMode = 'fixed';
  private timings: PhaseTimingConfig = { ...DEFAULT_TIMINGS };
  private adaptiveReason: string = 'Normal cycle operating';
  private hasExtendedCurrentGreen: boolean = false;
  private emergencyActive: boolean = false;
  private emergencyDirection: Direction | null = null;
  private resumePhaseAfterEmergency: SignalPhase = 'NS_GREEN';

  constructor(initialMode: SignalMode = 'fixed') {
    this.mode = initialMode;
    this.timer = this.timings.nsGreen;
  }

  public setMode(mode: SignalMode, onEvent?: (evt: SimEvent) => void): void {
    if (this.mode !== mode) {
      this.mode = mode;
      const msg =
        mode === 'adaptive'
          ? 'Switched to Adaptive AI Signal Management (Demand-Responsive Controller)'
          : 'Switched to Fixed-Time Signal Cycle (20s Green / 3s Yellow / 2s Clearance)';
      onEvent?.({
        id: uid('evt'),
        time: Date.now(),
        cat: 'signal',
        msg,
        type: 'info',
      });
    }
  }

  public getMode(): SignalMode {
    return this.mode;
  }

  public getPhase(): SignalPhase {
    return this.phase;
  }

  public getTimer(): number {
    return Math.max(0, Math.ceil(this.timer));
  }

  public getAdaptiveReason(): string {
    return this.adaptiveReason;
  }

  public triggerEmergencyPriority(
    direction: Direction,
    onEvent?: (evt: SimEvent) => void
  ): void {
    this.emergencyActive = true;
    this.emergencyDirection = direction;
    this.resumePhaseAfterEmergency =
      direction === 'north' || direction === 'south' ? 'EW_GREEN' : 'NS_GREEN';

    const isNS = direction === 'north' || direction === 'south';

    // If already in corresponding green, hold it
    if ((isNS && this.phase === 'NS_GREEN') || (!isNS && this.phase === 'EW_GREEN')) {
      this.phase = 'EMERGENCY_PRIORITY';
      this.timer = 99; // held until cleared
    } else {
      // Transition through yellow quickly
      if (this.phase === 'NS_GREEN') {
        this.phase = 'NS_YELLOW';
        this.timer = 2;
      } else if (this.phase === 'EW_GREEN') {
        this.phase = 'EW_YELLOW';
        this.timer = 2;
      } else {
        this.phase = 'EMERGENCY_PRIORITY';
        this.timer = 99;
      }
    }

    onEvent?.({
      id: uid('evt'),
      time: Date.now(),
      cat: 'emergency',
      msg: `Emergency Preemption: Priority corridor granted to ${direction.toUpperCase()} approach. All conflicting traffic held at RED.`,
      type: 'warning',
    });
  }

  public clearEmergencyPriority(onEvent?: (evt: SimEvent) => void): void {
    if (this.emergencyActive) {
      this.emergencyActive = false;
      this.emergencyDirection = null;
      this.phase = this.resumePhaseAfterEmergency;
      this.timer =
        this.resumePhaseAfterEmergency === 'NS_GREEN'
          ? this.timings.nsGreen
          : this.timings.ewGreen;

      onEvent?.({
        id: uid('evt'),
        time: Date.now(),
        cat: 'emergency',
        msg: 'Emergency vehicle cleared intersection. Normal signal cycle restored.',
        type: 'success',
      });
    }
  }

  public isEmergencyActive(): boolean {
    return this.emergencyActive;
  }

  /**
   * Updates signal timer by dt seconds. In adaptive mode, queries waiting vehicles to optimize phases.
   */
  public update(
    dt: number,
    vehicles: Vehicle[],
    onEvent?: (evt: SimEvent) => void
  ): void {
    if (this.phase === 'EMERGENCY_PRIORITY') {
      // Emergency priority is held until manually cleared by vehicle manager
      return;
    }

    this.timer -= dt;

    // Check for Adaptive AI decisions mid-phase
    if (this.mode === 'adaptive' && !this.emergencyActive) {
      this.evaluateAdaptiveDecisions(vehicles, onEvent);
    }

    if (this.timer <= 0) {
      this.transitionPhase(vehicles, onEvent);
    }
  }

  private evaluateAdaptiveDecisions(
    vehicles: Vehicle[],
    onEvent?: (evt: SimEvent) => void
  ): void {
    if (this.phase === 'NS_GREEN') {
      const nsQueue = this.countWaiting(vehicles, ['north', 'south']);
      const ewQueue = this.countWaiting(vehicles, ['east', 'west']);

      // Green extension: NS has high queue and timer is running low (< 3s)
      if (this.timer <= 3 && !this.hasExtendedCurrentGreen && nsQueue >= 4) {
        const extension = Math.min(
          8,
          this.timings.maxAdaptiveGreen - (this.timings.nsGreen - this.timer)
        );
        if (extension > 2) {
          this.timer += extension;
          this.hasExtendedCurrentGreen = true;
          this.adaptiveReason = `NS queue high (${nsQueue} vehicles vs EW ${ewQueue}). Green extended by ${Math.round(extension)}s.`;
          onEvent?.({
            id: uid('evt'),
            time: Date.now(),
            cat: 'adaptive',
            msg: `Adaptive AI Controller: ${this.adaptiveReason}`,
            type: 'info',
          });
        }
      }
      // Early cutoff: NS has 0 waiting, EW has heavy queue (> 4), and min green satisfied
      else if (nsQueue === 0 && ewQueue >= 4 && this.timer > 3 && this.timer < 10) {
        this.timer = 0.5; // Trigger transition immediately
        this.adaptiveReason = `NS corridor empty while EW has ${ewQueue} waiting. Early green termination triggered.`;
        onEvent?.({
          id: uid('evt'),
          time: Date.now(),
          cat: 'adaptive',
          msg: `Adaptive AI Controller: ${this.adaptiveReason}`,
          type: 'info',
        });
      }
    } else if (this.phase === 'EW_GREEN') {
      const ewQueue = this.countWaiting(vehicles, ['east', 'west']);
      const nsQueue = this.countWaiting(vehicles, ['north', 'south']);

      if (this.timer <= 3 && !this.hasExtendedCurrentGreen && ewQueue >= 4) {
        const extension = Math.min(
          8,
          this.timings.maxAdaptiveGreen - (this.timings.ewGreen - this.timer)
        );
        if (extension > 2) {
          this.timer += extension;
          this.hasExtendedCurrentGreen = true;
          this.adaptiveReason = `EW queue high (${ewQueue} vehicles vs NS ${nsQueue}). Green extended by ${Math.round(extension)}s.`;
          onEvent?.({
            id: uid('evt'),
            time: Date.now(),
            cat: 'adaptive',
            msg: `Adaptive AI Controller: ${this.adaptiveReason}`,
            type: 'info',
          });
        }
      } else if (ewQueue === 0 && nsQueue >= 4 && this.timer > 3 && this.timer < 10) {
        this.timer = 0.5;
        this.adaptiveReason = `EW corridor empty while NS has ${nsQueue} waiting. Early green termination triggered.`;
        onEvent?.({
          id: uid('evt'),
          time: Date.now(),
          cat: 'adaptive',
          msg: `Adaptive AI Controller: ${this.adaptiveReason}`,
          type: 'info',
        });
      }
    }
  }

  private transitionPhase(
    vehicles: Vehicle[],
    onEvent?: (evt: SimEvent) => void
  ): void {
    this.hasExtendedCurrentGreen = false;

    switch (this.phase) {
      case 'NS_GREEN':
        this.phase = 'NS_YELLOW';
        this.timer = this.timings.nsYellow;
        onEvent?.({
          id: uid('evt'),
          time: Date.now(),
          cat: 'signal',
          msg: 'Signal Transition: North-South phase changing to YELLOW.',
          type: 'warning',
        });
        break;

      case 'NS_YELLOW':
        this.phase = 'ALL_RED_1';
        this.timer = this.timings.allRed1;
        break;

      case 'ALL_RED_1':
        this.phase = 'EW_GREEN';
        if (this.mode === 'adaptive') {
          const ewQueue = this.countWaiting(vehicles, ['east', 'west']);
          const allocated = Math.min(
            this.timings.maxAdaptiveGreen,
            Math.max(this.timings.minAdaptiveGreen, 16 + ewQueue * 2)
          );
          this.timer = allocated;
          this.adaptiveReason = `Allocated ${allocated}s green to East-West based on demand (Queue: ${ewQueue}).`;
        } else {
          this.timer = this.timings.ewGreen;
          this.adaptiveReason = 'Fixed-Time EW 20s active';
        }
        onEvent?.({
          id: uid('evt'),
          time: Date.now(),
          cat: 'signal',
          msg: 'Signal Transition: East-West phase turned GREEN. Pedestrian NS crosswalk WALK.',
          type: 'success',
        });
        break;

      case 'EW_GREEN':
        this.phase = 'EW_YELLOW';
        this.timer = this.timings.ewYellow;
        onEvent?.({
          id: uid('evt'),
          time: Date.now(),
          cat: 'signal',
          msg: 'Signal Transition: East-West phase changing to YELLOW.',
          type: 'warning',
        });
        break;

      case 'EW_YELLOW':
        this.phase = 'ALL_RED_2';
        this.timer = this.timings.allRed2;
        break;

      case 'ALL_RED_2':
        this.phase = 'NS_GREEN';
        if (this.mode === 'adaptive') {
          const nsQueue = this.countWaiting(vehicles, ['north', 'south']);
          const allocated = Math.min(
            this.timings.maxAdaptiveGreen,
            Math.max(this.timings.minAdaptiveGreen, 16 + nsQueue * 2)
          );
          this.timer = allocated;
          this.adaptiveReason = `Allocated ${allocated}s green to North-South based on demand (Queue: ${nsQueue}).`;
        } else {
          this.timer = this.timings.nsGreen;
          this.adaptiveReason = 'Fixed-Time NS 20s active';
        }
        onEvent?.({
          id: uid('evt'),
          time: Date.now(),
          cat: 'signal',
          msg: 'Signal Transition: North-South phase turned GREEN. Pedestrian EW crosswalk WALK.',
          type: 'success',
        });
        break;
    }
  }

  private countWaiting(vehicles: Vehicle[], directions: Direction[]): number {
    return vehicles.filter(
      (v) =>
        directions.includes(v.approach) &&
        !v.inIntersection &&
        !v.cleared &&
        v.speed < 5
    ).length;
  }

  /**
   * Returns current signal color for a specific approach.
   */
  public getSignalColorForApproach(approach: Direction): SignalColor {
    if (this.phase === 'EMERGENCY_PRIORITY') {
      const isPriorityDir =
        approach === this.emergencyDirection ||
        (this.emergencyDirection === 'north' && approach === 'south') ||
        (this.emergencyDirection === 'south' && approach === 'north') ||
        (this.emergencyDirection === 'east' && approach === 'west') ||
        (this.emergencyDirection === 'west' && approach === 'east');
      return isPriorityDir ? 'green' : 'red';
    }

    if (approach === 'north' || approach === 'south') {
      if (this.phase === 'NS_GREEN') return 'green';
      if (this.phase === 'NS_YELLOW') return 'yellow';
      return 'red';
    } else {
      if (this.phase === 'EW_GREEN') return 'green';
      if (this.phase === 'EW_YELLOW') return 'yellow';
      return 'red';
    }
  }

  /**
   * Returns pedestrian crosswalk signal ('walk' | 'wait') for crosswalk across that approach road.
   */
  public getPedestrianSignal(crossing: 'ns' | 'ew'): 'walk' | 'wait' {
    if (this.phase === 'EMERGENCY_PRIORITY') return 'wait';

    // When EW vehicles are Green, pedestrians crossing NS road (parallel to EW) have WALK
    if (crossing === 'ns') {
      return this.phase === 'EW_GREEN' ? 'walk' : 'wait';
    }
    // When NS vehicles are Green, pedestrians crossing EW road (parallel to NS) have WALK
    return this.phase === 'NS_GREEN' ? 'walk' : 'wait';
  }

  /**
   * Returns complete signal state objects for all 4 approaches.
   */
  public getSignals(): SignalState[] {
    const directions: Direction[] = ['north', 'south', 'east', 'west'];
    const timerVal = this.getTimer();

    return directions.map((dir) => ({
      dir,
      color: this.getSignalColorForApproach(dir),
      pedSignal: dir === 'north' || dir === 'south' ? this.getPedestrianSignal('ns') : this.getPedestrianSignal('ew'),
      timer: timerVal,
    }));
  }

  public reset(): void {
    this.phase = 'NS_GREEN';
    this.timer = this.timings.nsGreen;
    this.hasExtendedCurrentGreen = false;
    this.emergencyActive = false;
    this.emergencyDirection = null;
    this.adaptiveReason = 'Controller reset to default state';
  }
}
