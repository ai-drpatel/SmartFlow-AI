import {
  ApproachTrafficData,
  DecisionLogEntry,
  SignalManagementState,
} from '@/types/trafficIntelligence';

export class AdaptiveSignalOptimizer {
  /**
   * Computes dynamic green time based on traffic density and queue length.
   */
  public static calculateDynamicGreenTime(
    densityPct: number,
    queueCount: number,
    minGreen: number = 10,
    maxGreen: number = 45
  ): {
    allocatedGreen: number;
    tier: 'low' | 'medium' | 'high' | 'critical';
    rationale: string;
  } {
    let rawTime = 20;
    let tier: 'low' | 'medium' | 'high' | 'critical' = 'medium';
    let rationale = '';

    if (densityPct < 25 && queueCount <= 1) {
      rawTime = 12;
      tier = 'low';
      rationale = 'Low traffic density detected (< 25%). Quick 12s cycle allocated to minimize intersection idling.';
    } else if (densityPct < 50 && queueCount <= 3) {
      rawTime = 20;
      tier = 'medium';
      rationale = 'Moderate traffic density (25-50%). Standard 20s green allocated for steady flow.';
    } else if (densityPct < 75 || queueCount <= 5) {
      rawTime = 30;
      tier = 'high';
      rationale = 'High congestion detected (> 50%). Extended 30s green allocated to flush queue accumulation.';
    } else {
      rawTime = 40;
      tier = 'critical';
      rationale = 'Critical queue length detected (> 75%). Maximum 40s green allocated with safety clearance bounds.';
    }

    const allocatedGreen = Math.min(maxGreen, Math.max(minGreen, rawTime));
    return { allocatedGreen, tier, rationale };
  }

  /**
   * Evaluates corridor priority and formats an explainable AI decision entry.
   */
  public static evaluateDecision(
    approaches: ApproachTrafficData[],
    currentSignalState: SignalManagementState
  ): DecisionLogEntry {
    const north = approaches.find((a) => a.direction === 'north')!;
    const south = approaches.find((a) => a.direction === 'south')!;
    const east = approaches.find((a) => a.direction === 'east')!;
    const west = approaches.find((a) => a.direction === 'west')!;

    // North-South combined corridor demand
    const nsWaiting = north.waitingVehicles + south.waitingVehicles;
    const nsMaxQueue = Math.max(north.queueLength, south.queueLength);
    const nsAvgWait = Math.round(((north.avgWaitTimeSec + south.avgWaitTimeSec) / 2) * 10) / 10;
    const nsDensity = Math.round((north.densityPct + south.densityPct) / 2);
    const nsPriority = Math.round((north.priorityScore + south.priorityScore) / 2);
    const nsPeds = north.pedestriansWaiting + south.pedestriansWaiting;

    // East-West combined corridor demand
    const ewWaiting = east.waitingVehicles + west.waitingVehicles;
    const ewMaxQueue = Math.max(east.queueLength, west.queueLength);
    const ewAvgWait = Math.round(((east.avgWaitTimeSec + west.avgWaitTimeSec) / 2) * 10) / 10;
    const ewDensity = Math.round((east.densityPct + west.densityPct) / 2);
    const ewPriority = Math.round((east.priorityScore + west.priorityScore) / 2);
    const ewPeds = east.pedestriansWaiting + west.pedestriansWaiting;

    const nsHasEmergency = north.hasEmergency || south.hasEmergency;
    const ewHasEmergency = east.hasEmergency || west.hasEmergency;

    // Emergency Preemption Check
    if (nsHasEmergency || ewHasEmergency) {
      const emgCorridor = nsHasEmergency ? 'North-South' : 'East-West';
      return {
        id: `dec-${Date.now()}`,
        timestamp: Date.now(),
        selectedCorridor: emgCorridor,
        allocatedGreenSec: 99,
        reason: `Emergency Vehicle priority override active on ${emgCorridor} corridor. Conflicting directions held at RED.`,
        conditionDetected: 'Safety-Critical Emergency Vehicle Preemption',
        influencingFactors: {
          queueLength: 0,
          densityPct: 100,
          avgWaitSec: 0,
          priorityScore: 100,
          pedestriansCount: 0,
        },
        decisionType: 'emergency_preemption',
      };
    }

    const isNSActive = currentSignalState.corridor === 'north_south';
    const isEWActive = currentSignalState.corridor === 'east_west';

    // Anti-starvation check: if a corridor has waited > 50s, it must get next green
    const nsStarvation = Math.max(north.timeSinceLastGreen, south.timeSinceLastGreen);
    const ewStarvation = Math.max(east.timeSinceLastGreen, west.timeSinceLastGreen);

    let chosenCorridor = 'North-South';
    let chosenFactors = {
      queueLength: nsMaxQueue,
      densityPct: nsDensity,
      avgWaitSec: nsAvgWait,
      priorityScore: nsPriority,
      pedestriansCount: nsPeds,
    };
    let conditionDetected = 'Standard Demand-Responsive Optimization';
    let reason = '';
    let decisionType: DecisionLogEntry['decisionType'] = 'phase_switch';

    if (ewStarvation > 50 && !isEWActive) {
      chosenCorridor = 'East-West';
      chosenFactors = {
        queueLength: ewMaxQueue,
        densityPct: ewDensity,
        avgWaitSec: ewAvgWait,
        priorityScore: ewPriority,
        pedestriansCount: ewPeds,
      };
      conditionDetected = 'Anti-Starvation Protocol Triggered';
      reason = `East-West corridor has waited ${ewStarvation}s without green. Priority override granted to prevent vehicle starvation.`;
    } else if (nsStarvation > 50 && !isNSActive) {
      chosenCorridor = 'North-South';
      conditionDetected = 'Anti-Starvation Protocol Triggered';
      reason = `North-South corridor has waited ${nsStarvation}s without green. Priority override granted to prevent vehicle starvation.`;
    } else if (ewPriority > nsPriority) {
      chosenCorridor = 'East-West';
      chosenFactors = {
        queueLength: ewMaxQueue,
        densityPct: ewDensity,
        avgWaitSec: ewAvgWait,
        priorityScore: ewPriority,
        pedestriansCount: ewPeds,
      };
      reason = `East-West selected (Priority: ${ewPriority} vs NS: ${nsPriority}). High queue (${ewWaiting} vehicles, avg delay ${ewAvgWait}s).`;
    } else {
      chosenCorridor = 'North-South';
      reason = `North-South selected (Priority: ${nsPriority} vs EW: ${ewPriority}). Vehicle volume (${nsWaiting} vehicles, density ${nsDensity}%).`;
    }

    const { allocatedGreen, rationale } = this.calculateDynamicGreenTime(
      chosenFactors.densityPct,
      chosenFactors.queueLength
    );

    return {
      id: `dec-${Date.now()}`,
      timestamp: Date.now(),
      selectedCorridor: chosenCorridor,
      allocatedGreenSec: allocatedGreen,
      reason: `${reason} ${rationale}`,
      conditionDetected,
      influencingFactors: chosenFactors,
      decisionType,
    };
  }
}
