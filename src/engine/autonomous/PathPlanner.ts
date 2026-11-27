import { Point, Direction, TurnType, Vehicle, VehiclePath } from '@/types/simulation';
import { generatePath, getPathPointAtDistance } from '@/utils/roadGeometry';
import { PathPlanningState } from '@/types/autonomous';

export class PathPlanner {
  public static computePlanningState(
    egoVehicle: Vehicle | null,
    selectedTurn: TurnType,
    virtualObstacle: Point | null = null
  ): PathPlanningState {
    if (!egoVehicle) {
      return {
        currentWaypointIdx: 0,
        totalWaypoints: 0,
        waypoints: [],
        plannedPathLength: 0,
        remainingDistance: 0,
        routeType: selectedTurn,
        alternativeRouteAvailable: true,
        hasObstacleOnPath: false,
      };
    }

    const path = egoVehicle.path;
    const waypoints = path.waypoints;
    const totalLength = path.totalLength;
    const remainingDist = Math.max(0, totalLength - egoVehicle.dist);

    // Find current waypoint index
    let currentWpIdx = 0;
    for (let i = 0; i < path.cumDist.length; i++) {
      if (path.cumDist[i] >= egoVehicle.dist) {
        currentWpIdx = i;
        break;
      }
    }

    // Check if virtual obstacle is along the planned path
    let hasObstacle = false;
    if (virtualObstacle) {
      for (let d = egoVehicle.dist; d < totalLength; d += 15) {
        const pt = getPathPointAtDistance(path, d).point;
        const distToObstacle = Math.hypot(pt.x - virtualObstacle.x, pt.y - virtualObstacle.y);
        if (distToObstacle < 25) {
          hasObstacle = true;
          break;
        }
      }
    }

    return {
      currentWaypointIdx: currentWpIdx,
      totalWaypoints: waypoints.length,
      waypoints: [...waypoints],
      plannedPathLength: Math.round(totalLength * 0.04 * 10) / 10,
      remainingDistance: Math.round(remainingDist * 0.04 * 10) / 10,
      routeType: egoVehicle.turn,
      alternativeRouteAvailable: true,
      hasObstacleOnPath: hasObstacle,
    };
  }

  /**
   * Generates a new path if user requests route switch (straight, left, right).
   */
  public static replanRoute(
    approach: Direction,
    turn: TurnType,
    lane: number,
    width: number,
    height: number
  ): VehiclePath {
    return generatePath(approach, turn, lane, width, height);
  }
}
