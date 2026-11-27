import {
  Point,
  Direction,
  TurnType,
  VehiclePath,
  LANE_W,
  ROAD_HW,
  CROSSWALK_W,
  BEZIER_PTS,
  dist,
  lerp,
} from '@/types/simulation';

// Total distance from center to stop line before the crosswalk
export const STOP_LINE_OFFSET = ROAD_HW + CROSSWALK_W; // 78 + 18 = 96

/**
 * Cubic Bezier point computation
 */
function cubicBezier(p0: Point, p1: Point, p2: Point, p3: Point, t: number): Point {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;

  return {
    x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
    y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y,
  };
}

/**
 * Precomputes cumulative distances along waypoints for accurate distance-based motion.
 */
function buildVehiclePath(waypoints: Point[], stopDist: number, entryDist: number, exitDist: number): VehiclePath {
  const cumDist: number[] = [0];
  let total = 0;
  for (let i = 1; i < waypoints.length; i++) {
    total += dist(waypoints[i - 1], waypoints[i]);
    cumDist.push(total);
  }
  return {
    waypoints,
    cumDist,
    totalLength: total,
    stopDist,
    entryDist,
    exitDist,
  };
}

/**
 * Returns lane lateral offset from the divider (in px) for lane index 0, 1, 2.
 * Lane 0 = outer (furthest from divider): 2.5 * LANE_W
 * Lane 1 = middle: 1.5 * LANE_W
 * Lane 2 = inner (closest to divider): 0.5 * LANE_W
 */
export function getLaneOffset(lane: number): number {
  if (lane === 0) return 2.5 * LANE_W; // 65
  if (lane === 1) return 1.5 * LANE_W; // 39
  return 0.5 * LANE_W;                // 13
}

/**
 * Generates an India (left-hand driving) path through the four-way intersection.
 * Width and height represent the canvas coordinate space.
 */
export function generatePath(
  approach: Direction,
  turn: TurnType,
  lane: number,
  width: number,
  height: number
): VehiclePath {
  const cx = width / 2;
  const cy = height / 2;
  const inOffset = getLaneOffset(lane);
  const outOffset = getLaneOffset(lane === 2 ? 2 : lane === 0 ? 0 : 1);

  const waypoints: Point[] = [];
  const buffer = 100; // spawn/despawn distance off-canvas

  // Coordinates of stop line before entering intersection
  let stopDist = 0;
  let entryDist = 0;
  let exitDist = 0;

  if (approach === 'north') {
    // Coming from North (y < cy), driving South (+y)
    // Left-hand traffic: drives on East side (x = cx + inOffset)
    const inX = cx + inOffset;
    const startPt: Point = { x: inX, y: -buffer };
    const preStopPt: Point = { x: inX, y: cy - STOP_LINE_OFFSET - 40 };
    const stopPt: Point = { x: inX, y: cy - STOP_LINE_OFFSET };
    const boxEntryPt: Point = { x: inX, y: cy - ROAD_HW };

    waypoints.push(startPt, preStopPt, stopPt, boxEntryPt);

    if (turn === 'straight') {
      // Continues South along x = inX down to bottom
      const boxExitPt: Point = { x: inX, y: cy + ROAD_HW };
      const endPt: Point = { x: inX, y: height + buffer };
      waypoints.push(boxExitPt, endPt);
    } else if (turn === 'left') {
      // Near turn to East (moves East +x).
      // Target road is East outgoing: South side of horizontal divider in left-hand drive?
      // Wait: On East road, vehicles heading East are on the North side of horizontal divider (y = cy - outOffset)
      const outY = cy - outOffset;
      const boxExitPt: Point = { x: cx + ROAD_HW, y: outY };
      const endPt: Point = { x: width + buffer, y: outY };

      // Smooth curve inside intersection
      const p0 = boxEntryPt;
      const p3 = boxExitPt;
      const p1 = { x: inX, y: cy - ROAD_HW / 2 };
      const p2 = { x: cx + ROAD_HW / 2, y: outY };

      for (let i = 1; i < BEZIER_PTS; i++) {
        waypoints.push(cubicBezier(p0, p1, p2, p3, i / BEZIER_PTS));
      }
      waypoints.push(boxExitPt, endPt);
    } else if (turn === 'right') {
      // Across turn to West (moves West -x).
      // On West road, vehicles heading West are on the South side of horizontal divider (y = cy + outOffset)
      const outY = cy + outOffset;
      const boxExitPt: Point = { x: cx - ROAD_HW, y: outY };
      const endPt: Point = { x: -buffer, y: outY };

      const p0 = boxEntryPt;
      const p3 = boxExitPt;
      const p1 = { x: inX, y: cy + 10 };
      const p2 = { x: cx - 10, y: outY };

      for (let i = 1; i < BEZIER_PTS; i++) {
        waypoints.push(cubicBezier(p0, p1, p2, p3, i / BEZIER_PTS));
      }
      waypoints.push(boxExitPt, endPt);
    }
  } else if (approach === 'south') {
    // Coming from South (y > cy), driving North (-y)
    // Left-hand traffic: drives on West side (x = cx - inOffset)
    const inX = cx - inOffset;
    const startPt: Point = { x: inX, y: height + buffer };
    const preStopPt: Point = { x: inX, y: cy + STOP_LINE_OFFSET + 40 };
    const stopPt: Point = { x: inX, y: cy + STOP_LINE_OFFSET };
    const boxEntryPt: Point = { x: inX, y: cy + ROAD_HW };

    waypoints.push(startPt, preStopPt, stopPt, boxEntryPt);

    if (turn === 'straight') {
      const boxExitPt: Point = { x: inX, y: cy - ROAD_HW };
      const endPt: Point = { x: inX, y: -buffer };
      waypoints.push(boxExitPt, endPt);
    } else if (turn === 'left') {
      // Near turn to West (moves West -x)
      // Westbound outgoing is on South side: y = cy + outOffset
      const outY = cy + outOffset;
      const boxExitPt: Point = { x: cx - ROAD_HW, y: outY };
      const endPt: Point = { x: -buffer, y: outY };

      const p0 = boxEntryPt;
      const p3 = boxExitPt;
      const p1 = { x: inX, y: cy + ROAD_HW / 2 };
      const p2 = { x: cx - ROAD_HW / 2, y: outY };

      for (let i = 1; i < BEZIER_PTS; i++) {
        waypoints.push(cubicBezier(p0, p1, p2, p3, i / BEZIER_PTS));
      }
      waypoints.push(boxExitPt, endPt);
    } else if (turn === 'right') {
      // Across turn to East (moves East +x)
      // Eastbound outgoing is on North side: y = cy - outOffset
      const outY = cy - outOffset;
      const boxExitPt: Point = { x: cx + ROAD_HW, y: outY };
      const endPt: Point = { x: width + buffer, y: outY };

      const p0 = boxEntryPt;
      const p3 = boxExitPt;
      const p1 = { x: inX, y: cy - 10 };
      const p2 = { x: cx + 10, y: outY };

      for (let i = 1; i < BEZIER_PTS; i++) {
        waypoints.push(cubicBezier(p0, p1, p2, p3, i / BEZIER_PTS));
      }
      waypoints.push(boxExitPt, endPt);
    }
  } else if (approach === 'east') {
    // Coming from East (x > cx), driving West (-x)
    // Left-hand traffic: drives on South side (y = cy + inOffset)
    const inY = cy + inOffset;
    const startPt: Point = { x: width + buffer, y: inY };
    const preStopPt: Point = { x: cx + STOP_LINE_OFFSET + 40, y: inY };
    const stopPt: Point = { x: cx + STOP_LINE_OFFSET, y: inY };
    const boxEntryPt: Point = { x: cx + ROAD_HW, y: inY };

    waypoints.push(startPt, preStopPt, stopPt, boxEntryPt);

    if (turn === 'straight') {
      const boxExitPt: Point = { x: cx - ROAD_HW, y: inY };
      const endPt: Point = { x: -buffer, y: inY };
      waypoints.push(boxExitPt, endPt);
    } else if (turn === 'left') {
      // Near turn to South (moves South +y)
      // Southbound outgoing is on East side: x = cx + outOffset
      const outX = cx + outOffset;
      const boxExitPt: Point = { x: outX, y: cy + ROAD_HW };
      const endPt: Point = { x: outX, y: height + buffer };

      const p0 = boxEntryPt;
      const p3 = boxExitPt;
      const p1 = { x: cx + ROAD_HW / 2, y: inY };
      const p2 = { x: outX, y: cy + ROAD_HW / 2 };

      for (let i = 1; i < BEZIER_PTS; i++) {
        waypoints.push(cubicBezier(p0, p1, p2, p3, i / BEZIER_PTS));
      }
      waypoints.push(boxExitPt, endPt);
    } else if (turn === 'right') {
      // Across turn to North (moves North -y)
      // Northbound outgoing is on West side: x = cx - outOffset
      const outX = cx - outOffset;
      const boxExitPt: Point = { x: outX, y: cy - ROAD_HW };
      const endPt: Point = { x: outX, y: -buffer };

      const p0 = boxEntryPt;
      const p3 = boxExitPt;
      const p1 = { x: cx - 10, y: inY };
      const p2 = { x: outX, y: cy + 10 };

      for (let i = 1; i < BEZIER_PTS; i++) {
        waypoints.push(cubicBezier(p0, p1, p2, p3, i / BEZIER_PTS));
      }
      waypoints.push(boxExitPt, endPt);
    }
  } else if (approach === 'west') {
    // Coming from West (x < cx), driving East (+x)
    // Left-hand traffic: drives on North side (y = cy - inOffset)
    const inY = cy - inOffset;
    const startPt: Point = { x: -buffer, y: inY };
    const preStopPt: Point = { x: cx - STOP_LINE_OFFSET - 40, y: inY };
    const stopPt: Point = { x: cx - STOP_LINE_OFFSET, y: inY };
    const boxEntryPt: Point = { x: cx - ROAD_HW, y: inY };

    waypoints.push(startPt, preStopPt, stopPt, boxEntryPt);

    if (turn === 'straight') {
      const boxExitPt: Point = { x: cx + ROAD_HW, y: inY };
      const endPt: Point = { x: width + buffer, y: inY };
      waypoints.push(boxExitPt, endPt);
    } else if (turn === 'left') {
      // Near turn to North (moves North -y)
      // Northbound outgoing is on West side: x = cx - outOffset
      const outX = cx - outOffset;
      const boxExitPt: Point = { x: outX, y: cy - ROAD_HW };
      const endPt: Point = { x: outX, y: -buffer };

      const p0 = boxEntryPt;
      const p3 = boxExitPt;
      const p1 = { x: cx - ROAD_HW / 2, y: inY };
      const p2 = { x: outX, y: cy - ROAD_HW / 2 };

      for (let i = 1; i < BEZIER_PTS; i++) {
        waypoints.push(cubicBezier(p0, p1, p2, p3, i / BEZIER_PTS));
      }
      waypoints.push(boxExitPt, endPt);
    } else if (turn === 'right') {
      // Across turn to South (moves South +y)
      // Southbound outgoing is on East side: x = cx + outOffset
      const outX = cx + outOffset;
      const boxExitPt: Point = { x: outX, y: cy + ROAD_HW };
      const endPt: Point = { x: outX, y: height + buffer };

      const p0 = boxEntryPt;
      const p3 = boxExitPt;
      const p1 = { x: cx + 10, y: inY };
      const p2 = { x: outX, y: cy - 10 };

      for (let i = 1; i < BEZIER_PTS; i++) {
        waypoints.push(cubicBezier(p0, p1, p2, p3, i / BEZIER_PTS));
      }
      waypoints.push(boxExitPt, endPt);
    }
  }

  // Calculate critical distance points
  // Waypoint 2 is stop line, waypoint 3 is box entry
  let d = 0;
  for (let i = 1; i <= 2; i++) {
    d += dist(waypoints[i - 1], waypoints[i]);
  }
  stopDist = d;
  d += dist(waypoints[2], waypoints[3]);
  entryDist = d;

  // Box exit distance is before the final off-canvas waypoint
  const exitIdx = waypoints.length - 2;
  let exitD = 0;
  for (let i = 1; i <= exitIdx; i++) {
    exitD += dist(waypoints[i - 1], waypoints[i]);
  }
  exitDist = exitD;

  return buildVehiclePath(waypoints, stopDist, entryDist, exitDist);
}

/**
 * Given a distance along the path, returns the interpolated Point and tangent angle (in radians).
 */
export function getPathPointAtDistance(path: VehiclePath, distance: number): { point: Point; angle: number } {
  const { waypoints, cumDist, totalLength } = path;
  const d = Math.max(0, Math.min(distance, totalLength));

  if (d <= 0) {
    const p0 = waypoints[0];
    const p1 = waypoints[1] || p0;
    return { point: { ...p0 }, angle: Math.atan2(p1.y - p0.y, p1.x - p0.x) };
  }

  if (d >= totalLength) {
    const last = waypoints[waypoints.length - 1];
    const prev = waypoints[waypoints.length - 2] || last;
    return { point: { ...last }, angle: Math.atan2(last.y - prev.y, last.x - prev.x) };
  }

  // Binary search or linear scan for the segment
  let i = 1;
  while (i < cumDist.length && cumDist[i] < d) {
    i++;
  }

  const d0 = cumDist[i - 1];
  const d1 = cumDist[i];
  const t = (d - d0) / (d1 - d0 || 1);

  const p0 = waypoints[i - 1];
  const p1 = waypoints[i];

  return {
    point: {
      x: lerp(p0.x, p1.x, t),
      y: lerp(p0.y, p1.y, t),
    },
    angle: Math.atan2(p1.y - p0.y, p1.x - p0.x),
  };
}
