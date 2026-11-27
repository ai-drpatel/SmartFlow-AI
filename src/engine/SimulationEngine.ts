import {
  Direction,
  SignalMode,
  SimEvent,
  SimStats,
  TrafficLevel,
  VehicleType,
  uid,
} from '@/types/simulation';
import { TrafficSignalController } from '@/engine/TrafficSignalController';
import { VehicleManager } from '@/engine/VehicleManager';
import { PedestrianManager } from '@/engine/PedestrianManager';
import { RoadRenderer } from '@/components/simulation/RoadRenderer';
import { VehicleRenderer } from '@/components/simulation/VehicleRenderer';
import { TrafficSignalRenderer } from '@/components/simulation/TrafficSignalRenderer';
import { PedestrianRenderer } from '@/components/simulation/PedestrianRenderer';

export class SimulationEngine {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private width: number = 800;
  private height: number = 600;

  private isRunning: boolean = false;
  private isPaused: boolean = false;
  private animFrameId: number | null = null;
  private lastTimestamp: number = 0;
  private speedMultiplier: number = 1;
  private elapsedTime: number = 0;

  private signalController: TrafficSignalController;
  private vehicleManager: VehicleManager;
  private pedestrianManager: PedestrianManager;

  private events: SimEvent[] = [];
  private onStatsListener: ((stats: SimStats) => void) | null = null;
  private statsThrottleTimer: number = 0;

  constructor() {
    this.signalController = new TrafficSignalController('fixed');
    this.vehicleManager = new VehicleManager(this.width, this.height);
    this.pedestrianManager = new PedestrianManager(this.width, this.height);

    // Initial welcome event
    this.addEvent({
      id: uid('evt'),
      time: Date.now(),
      cat: 'signal',
      msg: 'SmartFlow AI Simulation Engine Initialized. Fixed-time signal controller online.',
      type: 'info',
    });
  }

  public attachCanvas(canvas: HTMLCanvasElement): void {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.updateCanvasDimensions();
    this.renderCurrentFrame();
  }

  public detachCanvas(): void {
    this.stop();
    this.canvas = null;
    this.ctx = null;
  }

  public resize(width: number, height: number): void {
    this.width = width;
    this.height = height;
    this.vehicleManager.setDimensions(width, height);
    this.pedestrianManager.setDimensions(width, height);
    this.updateCanvasDimensions();
    this.renderCurrentFrame();
  }

  private updateCanvasDimensions(): void {
    if (!this.canvas) return;
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    if (this.ctx) {
      this.ctx.resetTransform?.();
      this.ctx.scale(dpr, dpr);
    }
  }

  public subscribeStats(listener: (stats: SimStats) => void): () => void {
    this.onStatsListener = listener;
    // Emit initial stats
    this.broadcastStats();
    return () => {
      if (this.onStatsListener === listener) {
        this.onStatsListener = null;
      }
    };
  }

  public start(): void {
    if (this.isRunning && !this.isPaused) return;

    this.isRunning = true;
    this.isPaused = false;
    this.lastTimestamp = performance.now();

    this.addEvent({
      id: uid('evt'),
      time: Date.now(),
      cat: 'signal',
      msg: 'Simulation Started. Vehicle generation and traffic signal controller active.',
      type: 'success',
    });

    this.loop();
  }

  public pause(): void {
    if (!this.isRunning || this.isPaused) return;
    this.isPaused = true;
    if (this.animFrameId !== null) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }

    this.addEvent({
      id: uid('evt'),
      time: Date.now(),
      cat: 'signal',
      msg: 'Simulation Paused.',
      type: 'warning',
    });

    this.broadcastStats();
  }

  public resume(): void {
    if (!this.isRunning || !this.isPaused) return;
    this.isPaused = false;
    this.lastTimestamp = performance.now();

    this.addEvent({
      id: uid('evt'),
      time: Date.now(),
      cat: 'signal',
      msg: 'Simulation Resumed.',
      type: 'info',
    });

    this.loop();
  }

  public reset(): void {
    this.stop();
    this.elapsedTime = 0;
    this.vehicleManager.reset();
    this.pedestrianManager.reset();
    this.signalController.reset();

    this.addEvent({
      id: uid('evt'),
      time: Date.now(),
      cat: 'signal',
      msg: 'Simulation Reset to initial state.',
      type: 'info',
    });

    this.renderCurrentFrame();
    this.broadcastStats();
  }

  public stop(): void {
    this.isRunning = false;
    this.isPaused = false;
    if (this.animFrameId !== null) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
  }

  public setSpeed(speed: number): void {
    this.speedMultiplier = speed;
    this.addEvent({
      id: uid('evt'),
      time: Date.now(),
      cat: 'signal',
      msg: `Simulation Speed set to ${speed}x.`,
      type: 'info',
    });
  }

  public setTrafficDensity(density: TrafficLevel): void {
    this.vehicleManager.setDensityLevel(density, (e) => this.addEvent(e));
    this.broadcastStats();
  }

  public setSignalMode(mode: SignalMode): void {
    this.signalController.setMode(mode, (e) => this.addEvent(e));
    this.broadcastStats();
  }

  public setPedestriansEnabled(enabled: boolean): void {
    this.pedestrianManager.setEnabled(enabled);
    this.addEvent({
      id: uid('evt'),
      time: Date.now(),
      cat: 'pedestrian',
      msg: enabled ? 'Pedestrian crossing simulation enabled.' : 'Pedestrian simulation disabled.',
      type: 'info',
    });
    this.broadcastStats();
  }

  public spawnVehicle(type: VehicleType): void {
    this.vehicleManager.spawnSpecificVehicle(type, (e) => this.addEvent(e));
    this.broadcastStats();
  }

  public spawnEmergency(): void {
    this.vehicleManager.spawnEmergency(this.signalController, (e) => this.addEvent(e));
    this.broadcastStats();
  }

  public isEngineRunning(): boolean {
    return this.isRunning && !this.isPaused;
  }

  public isEnginePaused(): boolean {
    return this.isPaused;
  }

  private loop = (): void => {
    if (!this.isRunning || this.isPaused) return;

    const now = performance.now();
    const rawDt = (now - this.lastTimestamp) / 1000;
    this.lastTimestamp = now;

    // Clamp dt to avoid huge jumps on tab switch
    const dt = Math.min(0.08, rawDt) * this.speedMultiplier;
    this.elapsedTime += dt;

    // 1. Update Subsystems
    const vehicles = this.vehicleManager.getVehicles();
    this.signalController.update(dt, vehicles, (e) => this.addEvent(e));
    this.vehicleManager.update(dt, this.signalController, (e) => this.addEvent(e));
    this.pedestrianManager.update(dt, this.signalController, (e) => this.addEvent(e));

    // 2. Render Frame
    this.renderCurrentFrame();

    // 3. Throttle stats broadcast to 10Hz to prevent React over-rendering
    this.statsThrottleTimer += dt;
    if (this.statsThrottleTimer >= 0.1) {
      this.statsThrottleTimer = 0;
      this.broadcastStats();
    }

    this.animFrameId = requestAnimationFrame(this.loop);
  };

  private renderCurrentFrame(): void {
    if (!this.ctx) return;

    // 1. Draw Road & Markings
    RoadRenderer.render(this.ctx, this.width, this.height);

    // 2. Draw Traffic Signals & Countdown Timers
    const signals = this.signalController.getSignals();
    TrafficSignalRenderer.render(this.ctx, this.width, this.height, signals);

    // 3. Draw Pedestrians
    const pedestrians = this.pedestrianManager.getPedestrians();
    PedestrianRenderer.render(this.ctx, pedestrians);

    // 4. Draw Vehicles with headlights, brake lights & shadows
    const vehicles = this.vehicleManager.getVehicles();
    VehicleRenderer.render(this.ctx, vehicles);
  }

  private addEvent(event: SimEvent): void {
    this.events.unshift(event);
    if (this.events.length > 50) {
      this.events.pop(); // Cap at 50 events
    }
  }

  public getStats(): SimStats {
    const vehicles = this.vehicleManager.getVehicles();
    const passed = this.vehicleManager.getPassedCount();

    const byType: Record<VehicleType, number> = {
      car: 0,
      bus: 0,
      truck: 0,
      motorcycle: 0,
      autorickshaw: 0,
      emergency: 0,
    };

    let waitingCount = 0;
    let totalSpeed = 0;
    let totalWaitTime = 0;

    const approachQueues: Record<Direction, number> = {
      north: 0,
      south: 0,
      east: 0,
      west: 0,
    };

    const approachCounts: Record<Direction, number> = {
      north: 0,
      south: 0,
      east: 0,
      west: 0,
    };

    for (const v of vehicles) {
      byType[v.type] = (byType[v.type] || 0) + 1;
      approachCounts[v.approach]++;

      if (v.speed < 4 && !v.inIntersection && !v.cleared) {
        waitingCount++;
        approachQueues[v.approach]++;
      }

      totalSpeed += v.speed;
      totalWaitTime += v.waitTime;
    }

    const totalVehicles = vehicles.length;
    const avgSpeed = totalVehicles > 0 ? Math.round((totalSpeed / totalVehicles) * 0.36) : 0; // px/s to approx km/h
    const avgWait = totalVehicles > 0 ? Math.round((totalWaitTime / totalVehicles) * 10) / 10 : 0;

    // Approach densities
    const directions: Direction[] = ['north', 'south', 'east', 'west'];
    const approaches = directions.map((dir) => {
      const q = approachQueues[dir];
      const count = approachCounts[dir];
      const pct = Math.min(100, Math.round((q / 6) * 100));
      let level: TrafficLevel = 'low';
      if (pct >= 85 || q >= 5) level = 'critical';
      else if (pct >= 60 || q >= 3) level = 'high';
      else if (pct >= 30 || q >= 1) level = 'medium';

      return {
        dir,
        count,
        queue: q,
        level,
        pct,
      };
    });

    // Overall traffic level
    let overallLevel: TrafficLevel = 'low';
    if (totalVehicles >= 24 || waitingCount >= 10) overallLevel = 'critical';
    else if (totalVehicles >= 16 || waitingCount >= 6) overallLevel = 'high';
    else if (totalVehicles >= 8 || waitingCount >= 2) overallLevel = 'medium';

    return {
      vehicles: totalVehicles,
      byType,
      peds: this.pedestrianManager.getCount(),
      waiting: waitingCount,
      passed,
      level: overallLevel,
      avgSpeed,
      avgWait,
      approaches,
      signals: this.signalController.getSignals(),
      phase: this.signalController.getPhase(),
      events: [...this.events],
      mode: this.signalController.getMode(),
      adaptiveReason: this.signalController.getAdaptiveReason(),
      emergencyActive: this.vehicleManager.isEmergencyActive(),
      elapsed: Math.round(this.elapsedTime),
    };
  }

  private broadcastStats(): void {
    if (this.onStatsListener) {
      this.onStatsListener(this.getStats());
    }
  }

  public getSignalController(): TrafficSignalController {
    return this.signalController;
  }

  public getVehicleManager(): VehicleManager {
    return this.vehicleManager;
  }

  public getPedestrianManager(): PedestrianManager {
    return this.pedestrianManager;
  }
}

// Global shared singleton so pages and traffic intelligence share exact live state
let sharedSimulationInstance: SimulationEngine | null = null;

export function getSharedSimulationEngine(): SimulationEngine {
  if (!sharedSimulationInstance) {
    sharedSimulationInstance = new SimulationEngine();
  }
  return sharedSimulationInstance;
}
