import { Vehicle, Point } from '@/types/simulation';
import { PerceivedEntity, BehaviorPrediction } from '@/types/autonomous';
import { getPathPointAtDistance } from '@/utils/roadGeometry';

export class BehaviorPredictor {
  public static predict(
    egoVehicle: Vehicle | null,
    perceivedEntities: PerceivedEntity[],
    allVehicles: Vehicle[]
  ): BehaviorPrediction[] {
    if (!egoVehicle) return [];

    const predictions: BehaviorPrediction[] = [];

    for (const entity of perceivedEntities) {
      if (entity.type === 'vehicle') {
        const fullVehicle = allVehicles.find((v) => v.id === entity.id);
        if (!fullVehicle) continue;

        // Project 2.5 seconds of movement along target's existing path
        const pts: Point[] = [{ ...fullVehicle.pos }];

        for (let step = 1; step <= 4; step++) {
          const sampleDist = fullVehicle.dist + (fullVehicle.speed * 2.5 * step) / 4;
          if (sampleDist < fullVehicle.path.totalLength) {
            const pt = getPathPointAtDistance(fullVehicle.path, sampleDist);
            pts.push(pt.point);
          }
        }

        let intention = 'Cruising along corridor';
        let conflictProb = 0.05;

        if (fullVehicle.type === 'emergency') {
          intention = 'Emergency high-speed transit - Preempting intersection';
          conflictProb = 0.85;
        } else if (fullVehicle.speed < 10) {
          intention = 'Decelerating or stopped at signal line';
          conflictProb = entity.relDistanceMeters < 8 ? 0.75 : 0.2;
        } else if (fullVehicle.inIntersection) {
          intention = `Executing ${fullVehicle.turn} maneuver through intersection`;
          conflictProb = 0.45;
        }

        predictions.push({
          entityId: entity.id,
          entityType: fullVehicle.type,
          currentHeadingDeg: Math.round((fullVehicle.angle * 180) / Math.PI),
          predictedTrajectory: pts,
          intention,
          timeHorizonSec: 2.5,
          conflictProbability: conflictProb,
          conflictPoint: pts[pts.length - 1],
        });
      } else if (entity.type === 'pedestrian') {
        // Pedestrian straight forward projection across crosswalk
        const pts: Point[] = [
          { ...entity.pos },
          { x: entity.pos.x, y: entity.pos.y + 15 },
          { x: entity.pos.x, y: entity.pos.y + 30 },
        ];

        predictions.push({
          entityId: entity.id,
          entityType: 'pedestrian',
          currentHeadingDeg: 90,
          predictedTrajectory: pts,
          intention: entity.subType === 'pedestrian_crossing' ? 'Crossing active crosswalk corridor' : 'Walking on sidewalk',
          timeHorizonSec: 3.0,
          conflictProbability: entity.subType === 'pedestrian_crossing' ? 0.8 : 0.1,
          conflictPoint: pts[1],
        });
      }
    }

    return predictions;
  }
}
