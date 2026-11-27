import { SimulationEngine } from '@/engine/SimulationEngine';
import { TrafficLevel, SignalColor } from '@/types/simulation';
import {
  ApproachDirection,
  ApproachTrafficData,
  PriorityWeights,
  SignalManagementState,
} from '@/types/trafficIntelligence';
import {
  TrafficPriorityCalculator,
  DEFAULT_PRIORITY_WEIGHTS,
} from '@/engine/traffic/TrafficPriorityCalculator';

export class TrafficMonitor {
  private starvationClocks: Record<ApproachDirection, number> = {
    north: 0,
    south: 0,
    east: 0,
    west: 0,
  };

  private lastUpdateTime: number = Date.now();

  /**
   * Evaluates all 4 approaches and extracts comprehensive real-time ITS monitoring data.
   */
  public updateAndExtract(
    engine: SimulationEngine,
    weights: PriorityWeights = DEFAULT_PRIORITY_WEIGHTS
  ): {
    approaches: ApproachTrafficData[];
    signalState: SignalManagementState;
    overallStats: {
      totalVehicles: number;
      totalWaiting: number;
      avgWaitTimeSec: number;
      overallDensityPct: number;
      congestionLevel: TrafficLevel;
      activeCorridor: string;
      throughputVehMin: number;
    };
  } {
    const now = Date.now();
    const dt = Math.max(0.016, (now - this.lastUpdateTime) / 1000);
    this.lastUpdateTime = now;

    const simStats = engine.getStats();
    const vehicles = engine.getVehicleManager()?.getVehicles() || [];
    const pedestrians = engine.getPedestrianManager()?.getPedestrians() || [];
    const signals = simStats.signals || [];

    const directions: ApproachDirection[] = ['north', 'south', 'east', 'west'];

    // Update starvation clocks
    for (const dir of directions) {
      const sig = signals.find((s) => s.dir === dir);
      if (sig?.color === 'green') {
        this.starvationClocks[dir] = 0; // Reset clock while receiving green
      } else {
        this.starvationClocks[dir] += dt;
      }
    }

    let grandTotalVehicles = 0;
    let grandTotalWaiting = 0;
    let sumWaitTime = 0;

    const approaches: ApproachTrafficData[] = directions.map((dir) => {
      // Vehicles on this approach
      const appVehicles = vehicles.filter((v) => v.approach === dir && !v.cleared);
      const totalVehicles = appVehicles.length;

      // Waiting vehicles (speed < 4 px/s before entering intersection)
      const waitingList = appVehicles.filter(
        (v) => v.speed < 4 && !v.inIntersection
      );
      const waitingCount = waitingList.length;
      const movingCount = totalVehicles - waitingCount;

      // Queue length (vehicles stacked behind stop line in longest lane)
      const laneQueues = [0, 0, 0];
      for (const w of waitingList) {
        if (w.lane >= 0 && w.lane < 3) {
          laneQueues[w.lane]++;
        }
      }
      const queueLength = Math.max(...laneQueues);

      // Average & Max wait time on this approach
      let totalWait = 0;
      let maxWait = 0;
      for (const v of appVehicles) {
        totalWait += v.waitTime;
        if (v.waitTime > maxWait) maxWait = v.waitTime;
      }
      const avgWaitTimeSec =
        totalVehicles > 0 ? Math.round((totalWait / totalVehicles) * 10) / 10 : 0;
      const maxWaitTimeSec = Math.round(maxWait * 10) / 10;

      // Available approach capacity is ~12 vehicles (3 lanes * 4 cars safe visual queue)
      const densityPct = Math.min(100, Math.round((totalVehicles / 10) * 100));

      let densityLevel: TrafficLevel = 'low';
      if (densityPct >= 76 || queueLength >= 5) densityLevel = 'critical';
      else if (densityPct >= 51 || queueLength >= 3) densityLevel = 'high';
      else if (densityPct >= 26 || queueLength >= 1) densityLevel = 'medium';

      // Pedestrians waiting at crosswalk across this approach
      const crossingType = dir === 'north' || dir === 'south' ? 'ns' : 'ew';
      const pedsWaiting = pedestrians.filter(
        (p) => p.crossing === crossingType && p.state === 'waiting'
      ).length;

      // Emergency vehicle presence
      const hasEmergency = appVehicles.some((v) => v.type === 'emergency');

      // Signal state
      const sig = signals.find((s) => s.dir === dir);
      const currentSignal: SignalColor = sig?.color || 'red';
      const signalTimerSec = sig?.timer || 0;

      // Priority calculation with starvation boost
      const timeSinceLastGreenSec = this.starvationClocks[dir];
      const priorityBreakdown = TrafficPriorityCalculator.calculatePriority(
        waitingCount,
        queueLength,
        avgWaitTimeSec,
        densityPct,
        pedsWaiting,
        timeSinceLastGreenSec,
        weights
      );

      grandTotalVehicles += totalVehicles;
      grandTotalWaiting += waitingCount;
      sumWaitTime += totalWait;

      // Flow rate estimation (vehicles per min based on current speed and volume)
      const flowRateVehMin = Math.round((movingCount * (simStats.avgSpeed / 15) + totalVehicles * 0.5) * 10) / 10;

      return {
        direction: dir,
        totalVehicles,
        waitingVehicles: waitingCount,
        movingVehicles: movingCount,
        queueLength,
        densityPct,
        densityLevel,
        avgWaitTimeSec,
        maxWaitTimeSec,
        flowRateVehMin,
        pedestriansWaiting: pedsWaiting,
        hasEmergency,
        currentSignal,
        signalTimerSec,
        priorityScore: priorityBreakdown.totalScore,
        priorityBreakdown,
        timeSinceLastGreen: Math.round(timeSinceLastGreenSec),
      };
    });

    // Determine current phase details
    const rawPhase = simStats.phase as any;
    let corridor: 'north_south' | 'east_west' | 'emergency' = 'north_south';
    let currentSignal: SignalColor = 'green';
    let nextScheduledPhase = 'East-West Phase (EW_GREEN)';

    if (rawPhase === 'NS_GREEN') {
      corridor = 'north_south';
      currentSignal = 'green';
      nextScheduledPhase = 'North-South Yellow Transition (3s)';
    } else if (rawPhase === 'NS_YELLOW') {
      corridor = 'north_south';
      currentSignal = 'yellow';
      nextScheduledPhase = 'All-Red Clearance (2s) → East-West Green';
    } else if (rawPhase === 'ALL_RED_1') {
      corridor = 'north_south';
      currentSignal = 'red';
      nextScheduledPhase = 'East-West Phase (EW_GREEN)';
    } else if (rawPhase === 'EW_GREEN') {
      corridor = 'east_west';
      currentSignal = 'green';
      nextScheduledPhase = 'East-West Yellow Transition (3s)';
    } else if (rawPhase === 'EW_YELLOW') {
      corridor = 'east_west';
      currentSignal = 'yellow';
      nextScheduledPhase = 'All-Red Clearance (2s) → North-South Green';
    } else if (rawPhase === 'ALL_RED_2') {
      corridor = 'east_west';
      currentSignal = 'red';
      nextScheduledPhase = 'North-South Phase (NS_GREEN)';
    } else if (rawPhase === 'EMERGENCY_PRIORITY') {
      corridor = 'emergency';
      currentSignal = 'green';
      nextScheduledPhase = 'Normal Adaptive Cycle Restoration';
    }

    const signalState: SignalManagementState = {
      currentPhase: rawPhase,
      corridor,
      currentSignal,
      countdownSec: signals[0]?.timer || 0,
      allocatedGreenSec: corridor === 'north_south' ? 20 : 20,
      minGreenSec: 10,
      maxGreenSec: 45,
      nextScheduledPhase,
      mode: simStats.mode,
      yellowDurationSec: 3,
      allRedDurationSec: 2,
    };

    const overallAvgWait =
      grandTotalVehicles > 0 ? Math.round((sumWaitTime / grandTotalVehicles) * 10) / 10 : 0;
    const avgDensity = Math.round(
      approaches.reduce((acc, a) => acc + a.densityPct, 0) / 4
    );

    let congestionLevel: TrafficLevel = 'low';
    if (avgDensity >= 76 || grandTotalWaiting >= 10) congestionLevel = 'critical';
    else if (avgDensity >= 51 || grandTotalWaiting >= 6) congestionLevel = 'high';
    else if (avgDensity >= 26 || grandTotalWaiting >= 2) congestionLevel = 'medium';

    return {
      approaches,
      signalState,
      overallStats: {
        totalVehicles: grandTotalVehicles,
        totalWaiting: grandTotalWaiting,
        avgWaitTimeSec: overallAvgWait,
        overallDensityPct: avgDensity,
        congestionLevel,
        activeCorridor: corridor === 'north_south' ? 'North-South' : corridor === 'east_west' ? 'East-West' : 'Emergency Corridor',
        throughputVehMin: Math.round(((simStats.passed || 0) / Math.max(1, (simStats.elapsed || 1) / 60)) * 10) / 10,
      },
    };
  }
}
