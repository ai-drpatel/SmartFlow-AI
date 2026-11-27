import { Vehicle, SignalColor } from '@/types/simulation';
import {
  DrivingState,
  PerceivedEntity,
  DecisionExplanation,
  PathPlanningState,
} from '@/types/autonomous';

export class DecisionEngine {
  public static evaluate(
    egoVehicle: Vehicle | null,
    perceivedEntities: PerceivedEntity[],
    pathPlanning: PathPlanningState,
    emergencyActive: boolean,
    signalColor: SignalColor = 'green'
  ): {
    state: DrivingState;
    targetSpeedPx: number;
    explanation: DecisionExplanation;
  } {
    if (!egoVehicle) {
      return {
        state: 'IDLE',
        targetSpeedPx: 0,
        explanation: {
          timestamp: Date.now(),
          state: 'IDLE',
          situation: 'No active autonomous demonstration vehicle assigned.',
          inputs: {},
          decisionMade: 'Hold in standby mode.',
          reason: 'Waiting for vehicle selection or route initialization.',
          nextAction: 'Select an ego vehicle or spawn autonomous test unit.',
        },
      };
    }

    const distToStopPx = egoVehicle.path.stopDist - egoVehicle.dist;
    const distToStopM = Math.round(distToStopPx * 0.04 * 10) / 10;
    const isPastStopLine = egoVehicle.dist > egoVehicle.path.stopDist;
    const isCompleted = egoVehicle.dist >= egoVehicle.path.totalLength - 15;

    // Check for Lead Vehicle
    const leadVehicle = perceivedEntities.find(
      (e) => e.type === 'vehicle' && Math.abs(e.angleDeg) < 30 && e.relDistanceMeters < 12
    );

    // Check for Crossing Pedestrian
    const crosswalkPed = perceivedEntities.find(
      (e) => e.type === 'pedestrian' && e.subType === 'pedestrian_crossing' && e.relDistanceMeters < 8
    );

    // Check for Obstacle
    const obstacleOnPath = pathPlanning.hasObstacleOnPath;

    // Target default cruise speed based on vehicle type
    const normalMaxSpeed = egoVehicle.maxSpeed;

    // 1. ARRIVED
    if (isCompleted) {
      return {
        state: 'ARRIVED',
        targetSpeedPx: 0,
        explanation: {
          timestamp: Date.now(),
          state: 'ARRIVED',
          situation: 'Vehicle has traversed entire planned route to exit corridor.',
          inputs: { speedLimitKmh: Math.round(normalMaxSpeed * 0.36) },
          decisionMade: 'Bring vehicle to complete stop at terminus.',
          reason: 'Waypoint buffer exhausted; destination successfully reached.',
          nextAction: 'Re-arm route planner for subsequent demonstration cycle.',
        },
      };
    }

    // 2. EMERGENCY YIELD
    if (emergencyActive && egoVehicle.type !== 'emergency') {
      return {
        state: 'EMERGENCY_YIELD',
        targetSpeedPx: 0,
        explanation: {
          timestamp: Date.now(),
          state: 'EMERGENCY_YIELD',
          situation: 'Emergency siren beacon detected on intersecting corridor.',
          inputs: { emergencyApproaching: true, distToStopLineM: distToStopM },
          decisionMade: 'Immediate deceleration & pull-over stop.',
          reason: 'Priority preemption mandates complete right-of-way clearance for emergency units.',
          nextAction: 'Maintain halt until emergency beacon is extinguished.',
        },
      };
    }

    // 3. OBSTACLE AVOIDANCE
    if (obstacleOnPath) {
      return {
        state: 'OBSTACLE_AVOIDANCE',
        targetSpeedPx: normalMaxSpeed * 0.2,
        explanation: {
          timestamp: Date.now(),
          state: 'OBSTACLE_AVOIDANCE',
          situation: 'Physical road hazard / virtual obstacle detected on lane corridor ahead.',
          inputs: { speedLimitKmh: Math.round(normalMaxSpeed * 0.36) },
          decisionMade: 'Clamping forward velocity to 20% and evaluating detour lateral clearance.',
          reason: 'Obstacle intersects planned vehicle bounding envelope.',
          nextAction: 'Evaluate lateral lane shift or stop before contact horizon.',
        },
      };
    }

    // 4. WAITING FOR PEDESTRIAN
    if (crosswalkPed) {
      return {
        state: 'WAITING_FOR_PEDESTRIAN',
        targetSpeedPx: 0,
        explanation: {
          timestamp: Date.now(),
          state: 'WAITING_FOR_PEDESTRIAN',
          situation: `Pedestrian (${crosswalkPed.id}) occupying crosswalk corridor at ${crosswalkPed.relDistanceMeters}m.`,
          inputs: { pedestrianInCorridor: true, distToStopLineM: distToStopM },
          decisionMade: 'Full brake application prior to crosswalk boundary.',
          reason: 'ISO 26262 VRU safety mandate requires vehicle halt until crosswalk corridor clears.',
          nextAction: 'Monitor pedestrian exit boundary before resuming throttle.',
        },
      };
    }

    // 5. RED SIGNAL
    if (signalColor === 'red' && !isPastStopLine && distToStopPx < 180) {
      if (distToStopPx < 20) {
        return {
          state: 'WAITING_FOR_SIGNAL',
          targetSpeedPx: 0,
          explanation: {
            timestamp: Date.now(),
            state: 'WAITING_FOR_SIGNAL',
            situation: `Traffic Signal is RED on ${egoVehicle.approach.toUpperCase()} approach. At stop line (${distToStopM}m).`,
            inputs: { signalColor: 'red', distToStopLineM: distToStopM },
            decisionMade: 'Hold vehicle stationary behind stop line.',
            reason: 'Traffic signal phase is in opposing right-of-way clearance.',
            nextAction: 'Wait for green signal transition broadcast.',
          },
        };
      } else {
        return {
          state: 'SLOWING_DOWN',
          targetSpeedPx: normalMaxSpeed * 0.35,
          explanation: {
            timestamp: Date.now(),
            state: 'SLOWING_DOWN',
            situation: `Red signal ahead at ${distToStopM}m.`,
            inputs: { signalColor: 'red', distToStopLineM: distToStopM },
            decisionMade: 'Initiate controlled deceleration towards stop line.',
            reason: 'Kinematic comfort profile prevents abrupt jerk deceleration.',
            nextAction: 'Smoothly coast into stop queue.',
          },
        };
      }
    }

    // 6. YELLOW SIGNAL
    if (signalColor === 'yellow' && !isPastStopLine && distToStopPx < 160) {
      if (distToStopPx > 70) {
        return {
          state: 'SLOWING_DOWN',
          targetSpeedPx: normalMaxSpeed * 0.3,
          explanation: {
            timestamp: Date.now(),
            state: 'SLOWING_DOWN',
            situation: `Signal turned YELLOW. Distance to stop line is ${distToStopM}m.`,
            inputs: { signalColor: 'yellow', distToStopLineM: distToStopM },
            decisionMade: 'Safe stopping distance is available; preparing stop.',
            reason: 'Vehicle has sufficient headway to halt comfortably without crossing stop line.',
            nextAction: 'Transition into stationary hold.',
          },
        };
      } else {
        // Dilemma zone: already too close to stop safely, clear intersection
        return {
          state: 'APPROACHING_INTERSECTION',
          targetSpeedPx: normalMaxSpeed * 0.8,
          explanation: {
            timestamp: Date.now(),
            state: 'APPROACHING_INTERSECTION',
            situation: `Signal is YELLOW but vehicle is inside dilemma zone (${distToStopM}m to stop line).`,
            inputs: { signalColor: 'yellow', distToStopLineM: distToStopM },
            decisionMade: 'Proceed smoothly through intersection to clear conflict zone.',
            reason: 'Hard emergency stop would cause vehicle to skid past stop line into crosswalk.',
            nextAction: 'Traverse intersection promptly.',
          },
        };
      }
    }

    // 7. FOLLOWING VEHICLE
    if (leadVehicle) {
      if (leadVehicle.relDistanceMeters < 3.2) {
        return {
          state: 'STOPPING',
          targetSpeedPx: 0,
          explanation: {
            timestamp: Date.now(),
            state: 'STOPPING',
            situation: `Lead vehicle (${leadVehicle.subType}) stopped ahead at ${leadVehicle.relDistanceMeters}m.`,
            inputs: { leadVehicleDistM: leadVehicle.relDistanceMeters },
            decisionMade: 'Full brake application to preserve safe 3m buffer.',
            reason: 'Avoid collision with queuing traffic ahead.',
            nextAction: 'Wait for lead vehicle headway expansion.',
          },
        };
      } else {
        return {
          state: 'FOLLOWING_VEHICLE',
          targetSpeedPx: Math.max(normalMaxSpeed * 0.4, normalMaxSpeed * (leadVehicle.relDistanceMeters / 12)),
          explanation: {
            timestamp: Date.now(),
            state: 'FOLLOWING_VEHICLE',
            situation: `Adaptive Cruise Control following lead ${leadVehicle.subType} at ${leadVehicle.relDistanceMeters}m.`,
            inputs: { leadVehicleDistM: leadVehicle.relDistanceMeters },
            decisionMade: 'Modulate throttle to match lead vehicle velocity and maintain 2-second time gap.',
            reason: 'IDM (Intelligent Driver Model) car-following distance tracking.',
            nextAction: 'Maintain headway and track forward braking signals.',
          },
        };
      }
    }

    // 8. TURNING
    if (egoVehicle.inIntersection && egoVehicle.turn !== 'straight') {
      return {
        state: 'TURNING',
        targetSpeedPx: normalMaxSpeed * 0.55,
        explanation: {
          timestamp: Date.now(),
          state: 'TURNING',
          situation: `Executing ${egoVehicle.turn.toUpperCase()} turn maneuver across intersection geometry.`,
          inputs: { speedLimitKmh: Math.round(normalMaxSpeed * 0.55 * 0.36) },
          decisionMade: 'Limit lateral acceleration by capping turn speed to 55%.',
          reason: 'Centrifugal tire grip envelope limits turning speed for passenger stability.',
          nextAction: 'Complete curve trajectory and align with destination lane.',
        },
      };
    }

    // 9. APPROACHING INTERSECTION
    if (!isPastStopLine && distToStopPx < 220) {
      return {
        state: 'APPROACHING_INTERSECTION',
        targetSpeedPx: normalMaxSpeed * 0.75,
        explanation: {
          timestamp: Date.now(),
          state: 'APPROACHING_INTERSECTION',
          situation: `Approaching intersection boundary on ${egoVehicle.approach.toUpperCase()} corridor (${distToStopM}m).`,
          inputs: { signalColor, distToStopLineM: distToStopM },
          decisionMade: 'Maintain heightened sensor readiness and slight deceleration.',
          reason: 'Intersection is highest risk zone for turning cross-traffic conflicts.',
          nextAction: 'Scan crosswalk and confirm signal green phase.',
        },
      };
    }

    // 10. CRUISING
    return {
      state: 'CRUISING',
      targetSpeedPx: normalMaxSpeed,
      explanation: {
        timestamp: Date.now(),
        state: 'CRUISING',
        situation: 'Corridor clear of obstacles, lead vehicles, and red signals.',
        inputs: { speedLimitKmh: Math.round(normalMaxSpeed * 0.36) },
        decisionMade: 'Cruise at nominal lane target speed.',
        reason: 'Optimal traffic flow progression along assigned path.',
        nextAction: 'Continue lane-keeping and horizon scanning.',
      },
    };
  }
}
