import { Vehicle } from '@/types/simulation';
import { PerceivedEntity } from '@/types/autonomous';
import { SimulationEngine } from '@/engine/SimulationEngine';

export class PerceptionAdapter {
  private static readonly METERS_PER_PIXEL = 0.04; // 25 px = 1 meter (~3.6m lane = 90px)
  private static readonly SENSOR_HORIZON_PX = 320; // ~12.8 meters perception radius

  public static extractPerceivedEntities(
    egoVehicle: Vehicle | null,
    engine: SimulationEngine
  ): PerceivedEntity[] {
    if (!egoVehicle) return [];

    const entities: PerceivedEntity[] = [];
    const vm = engine.getVehicleManager();
    const pm = engine.getPedestrianManager();
    const sc = engine.getSignalController();

    const egoPos = egoVehicle.pos;
    const egoAngle = egoVehicle.angle;

    // 1. Detect Nearby Vehicles
    const allVehicles = vm.getVehicles();
    for (const v of allVehicles) {
      if (v.id === egoVehicle.id) continue;

      const dx = v.pos.x - egoPos.x;
      const dy = v.pos.y - egoPos.y;
      const distPx = Math.sqrt(dx * dx + dy * dy);

      if (distPx <= this.SENSOR_HORIZON_PX) {
        const distMeters = Math.round(distPx * this.METERS_PER_PIXEL * 10) / 10;
        const relSpeedKmh = Math.round((v.speed - egoVehicle.speed) * 0.36);

        // Angle in degrees relative to ego heading
        const angleToEntity = Math.atan2(dy, dx);
        let relAngleDeg = ((angleToEntity - egoAngle) * 180) / Math.PI;
        while (relAngleDeg > 180) relAngleDeg -= 360;
        while (relAngleDeg < -180) relAngleDeg += 360;

        let risk: 'safe' | 'caution' | 'critical' = 'safe';
        if (distMeters < 3.5) risk = 'critical';
        else if (distMeters < 8.0) risk = 'caution';

        entities.push({
          id: v.id,
          type: 'vehicle',
          subType: v.type,
          pos: { ...v.pos },
          relDistanceMeters: distMeters,
          relSpeedKmh,
          angleDeg: Math.round(relAngleDeg),
          bbox: {
            x: Math.round(v.pos.x - v.w / 2),
            y: Math.round(v.pos.y - v.h / 2),
            w: v.w,
            h: v.h,
          },
          confidence: v.type === 'emergency' ? 0.98 : 0.94,
          trackingStatus: 'active',
          riskLevel: risk,
          direction: v.approach,
        });
      }
    }

    // 2. Detect Pedestrians
    const allPeds = pm.getPedestrians();
    for (const p of allPeds) {
      const dx = p.pos.x - egoPos.x;
      const dy = p.pos.y - egoPos.y;
      const distPx = Math.sqrt(dx * dx + dy * dy);

      if (distPx <= this.SENSOR_HORIZON_PX) {
        const distMeters = Math.round(distPx * this.METERS_PER_PIXEL * 10) / 10;
        const relSpeedKmh = Math.round(p.speed * 0.36);

        const angleToEntity = Math.atan2(dy, dx);
        let relAngleDeg = ((angleToEntity - egoAngle) * 180) / Math.PI;
        while (relAngleDeg > 180) relAngleDeg -= 360;
        while (relAngleDeg < -180) relAngleDeg += 360;

        let risk: 'safe' | 'caution' | 'critical' = 'safe';
        if (distMeters < 4.0 && p.state === 'crossing') risk = 'critical';
        else if (distMeters < 10.0) risk = 'caution';

        entities.push({
          id: p.id,
          type: 'pedestrian',
          subType: p.state === 'crossing' ? 'pedestrian_crossing' : 'pedestrian_sidewalk',
          pos: { ...p.pos },
          relDistanceMeters: distMeters,
          relSpeedKmh,
          angleDeg: Math.round(relAngleDeg),
          bbox: {
            x: Math.round(p.pos.x - 7),
            y: Math.round(p.pos.y - 7),
            w: 14,
            h: 14,
          },
          confidence: 0.91,
          trackingStatus: 'active',
          riskLevel: risk,
        });
      }
    }

    // 3. Detect Relevant Traffic Signal
    const signals = sc.getSignals();
    const egoSignal = signals.find((s) => s.dir === egoVehicle.approach);
    if (egoSignal) {
      const stopLineDist = egoVehicle.path.stopDist - egoVehicle.dist;
      if (stopLineDist > -20 && stopLineDist < 250) {
        entities.push({
          id: `signal-${egoVehicle.approach}`,
          type: 'signal',
          subType: `signal_${egoSignal.color}`,
          pos: { ...egoPos }, // Anchor to approach corridor
          relDistanceMeters: Math.max(0, Math.round(stopLineDist * this.METERS_PER_PIXEL * 10) / 10),
          relSpeedKmh: 0,
          angleDeg: 0,
          bbox: { x: 0, y: 0, w: 20, h: 40 },
          confidence: 0.99,
          trackingStatus: 'active',
          riskLevel: egoSignal.color === 'red' ? 'critical' : egoSignal.color === 'yellow' ? 'caution' : 'safe',
          signalColor: egoSignal.color,
          direction: egoVehicle.approach,
        });
      }
    }

    return entities;
  }
}
