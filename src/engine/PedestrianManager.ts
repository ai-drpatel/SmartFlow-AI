import {
  Pedestrian,
  Point,
  ROAD_HW,
  CROSSWALK_W,
  SIDEWALK_W,
  uid,
  pickRandom,
  dist,
  SimEvent,
} from '@/types/simulation';
import { TrafficSignalController } from '@/engine/TrafficSignalController';

const PED_COLORS = [
  '#38BDF8', // cyan
  '#F472B6', // pink
  '#34D399', // emerald
  '#FBBF24', // amber
  '#A78BFA', // violet
  '#F87171', // red
  '#E2E8F0', // white
];

export class PedestrianManager {
  private pedestrians: Pedestrian[] = [];
  private spawnTimer: number = 0;
  private enabled: boolean = true;
  private width: number = 800;
  private height: number = 600;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  public setDimensions(width: number, height: number): void {
    this.width = width;
    this.height = height;
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.pedestrians = [];
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public getPedestrians(): Pedestrian[] {
    return this.pedestrians;
  }

  public getCount(): number {
    return this.pedestrians.length;
  }

  public reset(): void {
    this.pedestrians = [];
    this.spawnTimer = 0;
  }

  public update(
    dt: number,
    signalController: TrafficSignalController,
    onEvent?: (evt: SimEvent) => void
  ): void {
    if (!this.enabled) return;

    // Automatic spawning every 2.5 - 4.5 seconds
    this.spawnTimer += dt;
    if (this.spawnTimer >= 3.0 && this.pedestrians.length < 14) {
      this.spawnTimer = 0;
      this.spawnRandomPedestrian();
    }

    // Update each pedestrian
    for (let i = this.pedestrians.length - 1; i >= 0; i--) {
      const ped = this.pedestrians[i];
      const targetWp = ped.waypoints[ped.wpIndex];

      if (!targetWp) {
        this.pedestrians.splice(i, 1);
        continue;
      }

      const d = dist(ped.pos, targetWp);

      // Check if pedestrian is waiting at the crosswalk curb (wpIndex === 1)
      if (ped.wpIndex === 1) {
        const pedSig = signalController.getPedestrianSignal(ped.crossing);
        if (pedSig === 'walk') {
          if (ped.state === 'waiting') {
            ped.state = 'crossing';
            onEvent?.({
              id: uid('evt'),
              time: Date.now(),
              cat: 'pedestrian',
              msg: `Pedestrians crossing on ${ped.crossing.toUpperCase()} zebra crossing (WALK phase).`,
              type: 'info',
            });
          }
        } else {
          // If signal is WAIT, wait at curb
          if (d < 4) {
            ped.state = 'waiting';
            continue; // Stop moving
          }
        }
      }

      // Move towards target waypoint
      if (d < 4) {
        ped.wpIndex++;
        if (ped.wpIndex >= ped.waypoints.length) {
          // Completed path, remove
          this.pedestrians.splice(i, 1);
          continue;
        }
      } else {
        const moveDist = Math.min(d, ped.speed * dt);
        const angle = Math.atan2(targetWp.y - ped.pos.y, targetWp.x - ped.pos.x);
        ped.pos.x += Math.cos(angle) * moveDist;
        ped.pos.y += Math.sin(angle) * moveDist;
      }
    }
  }

  public spawnRandomPedestrian(): void {
    const cx = this.width / 2;
    const cy = this.height / 2;

    const crosswalkOffset = ROAD_HW + CROSSWALK_W / 2;
    const curbOffset = ROAD_HW + SIDEWALK_W / 2;

    // 4 Crossings:
    // 0: North crosswalk (West to East or East to West) across NS road
    // 1: South crosswalk (West to East or East to West) across NS road
    // 2: West crosswalk (North to South or South to North) across EW road
    // 3: East crosswalk (North to South or South to North) across EW road
    const choice = Math.floor(Math.random() * 4);
    const reverse = Math.random() > 0.5;

    let waypoints: Point[] = [];
    let crossing: 'ns' | 'ew' = 'ns';

    if (choice === 0) {
      // North Crosswalk across NS vertical road
      crossing = 'ns';
      const y = cy - crosswalkOffset;
      const leftCurb = { x: cx - curbOffset - 25, y };
      const leftWait = { x: cx - ROAD_HW - 4, y };
      const rightExit = { x: cx + ROAD_HW + 4, y };
      const rightDest = { x: cx + curbOffset + 25, y };

      waypoints = reverse
        ? [rightDest, rightExit, leftWait, leftCurb]
        : [leftCurb, leftWait, rightExit, rightDest];
    } else if (choice === 1) {
      // South Crosswalk across NS vertical road
      crossing = 'ns';
      const y = cy + crosswalkOffset;
      const leftCurb = { x: cx - curbOffset - 25, y };
      const leftWait = { x: cx - ROAD_HW - 4, y };
      const rightExit = { x: cx + ROAD_HW + 4, y };
      const rightDest = { x: cx + curbOffset + 25, y };

      waypoints = reverse
        ? [rightDest, rightExit, leftWait, leftCurb]
        : [leftCurb, leftWait, rightExit, rightDest];
    } else if (choice === 2) {
      // West Crosswalk across EW horizontal road
      crossing = 'ew';
      const x = cx - crosswalkOffset;
      const topCurb = { x, y: cy - curbOffset - 25 };
      const topWait = { x, y: cy - ROAD_HW - 4 };
      const bottomExit = { x, y: cy + ROAD_HW + 4 };
      const bottomDest = { x, y: cy + curbOffset + 25 };

      waypoints = reverse
        ? [bottomDest, bottomExit, topWait, topCurb]
        : [topCurb, topWait, bottomExit, bottomDest];
    } else {
      // East Crosswalk across EW horizontal road
      crossing = 'ew';
      const x = cx + crosswalkOffset;
      const topCurb = { x, y: cy - curbOffset - 25 };
      const topWait = { x, y: cy - ROAD_HW - 4 };
      const bottomExit = { x, y: cy + ROAD_HW + 4 };
      const bottomDest = { x, y: cy + curbOffset + 25 };

      waypoints = reverse
        ? [bottomDest, bottomExit, topWait, topCurb]
        : [topCurb, topWait, bottomExit, bottomDest];
    }

    const ped: Pedestrian = {
      id: uid('ped'),
      pos: { ...waypoints[0] },
      speed: 22 + Math.random() * 14, // 22 to 36 px/s
      state: 'walking',
      waypoints,
      wpIndex: 1,
      crossing,
      color: pickRandom(PED_COLORS),
    };

    this.pedestrians.push(ped);
  }
}
