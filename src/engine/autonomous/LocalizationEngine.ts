import { Vehicle } from '@/types/simulation';

export interface LocalizationState {
  xMeters: number;
  yMeters: number;
  headingDeg: number;
  currentLane: number;
  distanceToNextWaypointM: number;
  estimatedSpeedKmh: number;
  gpsHdop: number; // 0.8 to 1.2 (Good GNSS dilution of precision)
  imuYawRateDegS: number;
  wheelOdometryTicks: number;
  localizationConfidencePct: number;
}

export class LocalizationEngine {
  private static readonly METERS_PER_PIXEL = 0.04;
  private odometryCounter: number = 0;

  public update(egoVehicle: Vehicle | null): LocalizationState {
    if (!egoVehicle) {
      return {
        xMeters: 0,
        yMeters: 0,
        headingDeg: 0,
        currentLane: 1,
        distanceToNextWaypointM: 0,
        estimatedSpeedKmh: 0,
        gpsHdop: 1.0,
        imuYawRateDegS: 0,
        wheelOdometryTicks: 0,
        localizationConfidencePct: 98.5,
      };
    }

    this.odometryCounter += Math.round(egoVehicle.speed * 0.1);

    const xM = Math.round(egoVehicle.pos.x * LocalizationEngine.METERS_PER_PIXEL * 10) / 10;
    const yM = Math.round(egoVehicle.pos.y * LocalizationEngine.METERS_PER_PIXEL * 10) / 10;

    let headingDeg = Math.round((egoVehicle.angle * 180) / Math.PI);
    while (headingDeg < 0) headingDeg += 360;
    while (headingDeg >= 360) headingDeg -= 360;

    // Estimate distance to next waypoint
    let nextWpDistPx = 15;
    const cumDists = egoVehicle.path.cumDist;
    for (let i = 0; i < cumDists.length; i++) {
      if (cumDists[i] > egoVehicle.dist) {
        nextWpDistPx = cumDists[i] - egoVehicle.dist;
        break;
      }
    }
    const distNextWpM = Math.round(nextWpDistPx * LocalizationEngine.METERS_PER_PIXEL * 10) / 10;

    // Simulated IMU yaw rate
    const yawRate = egoVehicle.inIntersection ? 12.4 : 0.2;

    return {
      xMeters: xM,
      yMeters: yM,
      headingDeg,
      currentLane: egoVehicle.lane,
      distanceToNextWaypointM: distNextWpM,
      estimatedSpeedKmh: Math.round(egoVehicle.speed * 0.36),
      gpsHdop: 0.85,
      imuYawRateDegS: yawRate,
      wheelOdometryTicks: this.odometryCounter,
      localizationConfidencePct: 99.2,
    };
  }
}
