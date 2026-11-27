import {
  PriorityScoreBreakdown,
  PriorityWeights,
} from '@/types/trafficIntelligence';

export const DEFAULT_PRIORITY_WEIGHTS: PriorityWeights = {
  waitingVehicles: 0.30,
  queueLength: 0.25,
  waitingTime: 0.20,
  trafficDensity: 0.15,
  pedestrianDemand: 0.10,
};

export class TrafficPriorityCalculator {
  /**
   * Calculates normalized 0-100 priority score with anti-starvation boost.
   */
  public static calculatePriority(
    waitingCount: number,
    queueLength: number,
    avgWaitSec: number,
    densityPct: number,
    pedestriansWaiting: number,
    timeSinceLastGreenSec: number,
    weights: PriorityWeights = DEFAULT_PRIORITY_WEIGHTS
  ): PriorityScoreBreakdown {
    // 1. Normalize individual inputs to 0 - 100 scales
    // Maximum normal expected queue per approach is ~8 vehicles
    const normalizedWaiting = Math.min(100, (waitingCount / 8) * 100);
    // Queue length normalized (8 vehicles ~ 100%)
    const normalizedQueue = Math.min(100, (queueLength / 8) * 100);
    // Wait time normalized (40 seconds max expected wait ~ 100%)
    const normalizedWaitTime = Math.min(100, (avgWaitSec / 40) * 100);
    // Density is already 0 - 100%
    const normalizedDensity = Math.min(100, Math.max(0, densityPct));
    // Pedestrian waiting count (5 pedestrians ~ 100%)
    const normalizedPedestrian = Math.min(100, (pedestriansWaiting / 5) * 100);

    // 2. Weighted component scores
    const waitingScore = normalizedWaiting * weights.waitingVehicles;
    const queueScore = normalizedQueue * weights.queueLength;
    const waitTimeScore = normalizedWaitTime * weights.waitingTime;
    const densityScore = normalizedDensity * weights.trafficDensity;
    const pedestrianScore = normalizedPedestrian * weights.pedestrianDemand;

    // 3. Anti-Starvation Boost
    // If approach hasn't had green in > 45s, add progressive boost to prevent lockout
    let starvationBoost = 0;
    if (timeSinceLastGreenSec > 45) {
      starvationBoost = Math.min(35, (timeSinceLastGreenSec - 45) * 1.2);
    }

    const rawTotal =
      waitingScore +
      queueScore +
      waitTimeScore +
      densityScore +
      pedestrianScore +
      starvationBoost;

    const totalScore = Math.min(100, Math.round(rawTotal));

    return {
      waitingScore: Math.round(waitingScore * 10) / 10,
      queueScore: Math.round(queueScore * 10) / 10,
      waitTimeScore: Math.round(waitTimeScore * 10) / 10,
      densityScore: Math.round(densityScore * 10) / 10,
      pedestrianScore: Math.round(pedestrianScore * 10) / 10,
      starvationBoost: Math.round(starvationBoost * 10) / 10,
      totalScore,
    };
  }
}
