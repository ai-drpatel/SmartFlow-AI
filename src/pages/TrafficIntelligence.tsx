import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Brain,
  Car,
  AlertTriangle,
  Clock,
  Layers,
  Activity,
  Users,
  Siren,
  Sparkles,
} from 'lucide-react';
import { usePageTitle } from '@/hooks/usePageTitle';
import PageHeader from '@/components/PageHeader';
import { getSharedSimulationEngine } from '@/engine/SimulationEngine';
import { TrafficMonitor } from '@/engine/traffic/TrafficMonitor';
import { TrafficMetricsCollector, TimelineDataPoint } from '@/engine/traffic/TrafficMetricsCollector';
import { AdaptiveSignalOptimizer } from '@/engine/traffic/AdaptiveSignalOptimizer';
import { useTrafficIntelligenceStore } from '@/stores/trafficIntelligenceStore';
import {
  ApproachTrafficData,
  DecisionLogEntry,
  SignalManagementState,
  PerformanceScorecard,
} from '@/types/trafficIntelligence';
import { TrafficLevel } from '@/types/simulation';
import { TrafficDirectionCard } from '@/components/traffic/TrafficDirectionCard';
import { SignalManagementPanel } from '@/components/traffic/SignalManagementPanel';
import { PriorityScorePanel } from '@/components/traffic/PriorityScorePanel';
import { TrafficDecisionEnginePanel } from '@/components/traffic/TrafficDecisionEnginePanel';
import { TrafficAnalyticsCharts } from '@/components/traffic/TrafficAnalyticsCharts';
import { TrafficComparisonMode } from '@/components/traffic/TrafficComparisonMode';
import { TrafficScorecard } from '@/components/traffic/TrafficScorecard';

const defaultSignalState: SignalManagementState = {
  currentPhase: 'NS_GREEN',
  corridor: 'north_south',
  currentSignal: 'green',
  countdownSec: 20,
  allocatedGreenSec: 20,
  minGreenSec: 10,
  maxGreenSec: 45,
  nextScheduledPhase: 'North-South Yellow (3s) → East-West Phase',
  mode: 'fixed',
  yellowDurationSec: 3,
  allRedDurationSec: 2,
};

const defaultScorecard: PerformanceScorecard = {
  waitingTimeIndex: 82,
  queueEfficiency: 78,
  vehicleThroughput: 14.2,
  signalUtilization: 85,
  congestionIndex: 28,
};

const TrafficIntelligence: React.FC = () => {
  usePageTitle('Traffic Intelligence');

  // Shared simulation engine instance
  const engine = useMemo(() => getSharedSimulationEngine(), []);
  const monitor = useMemo(() => new TrafficMonitor(), []);
  const collector = useMemo(() => new TrafficMetricsCollector(), []);

  const { weights, timeWindow } = useTrafficIntelligenceStore();

  const [approaches, setApproaches] = useState<ApproachTrafficData[]>([]);
  const [signalState, setSignalState] = useState<SignalManagementState>(defaultSignalState);
  const [overallStats, setOverallStats] = useState<{
    totalVehicles: number;
    totalWaiting: number;
    avgWaitTimeSec: number;
    overallDensityPct: number;
    congestionLevel: TrafficLevel;
    activeCorridor: string;
    throughputVehMin: number;
  }>({
    totalVehicles: 0,
    totalWaiting: 0,
    avgWaitTimeSec: 0,
    overallDensityPct: 0,
    congestionLevel: 'low',
    activeCorridor: 'North-South',
    throughputVehMin: 0,
  });

  const [scorecard, setScorecard] = useState<PerformanceScorecard>(defaultScorecard);
  const [currentDecision, setCurrentDecision] = useState<DecisionLogEntry>({
    id: 'dec-init',
    timestamp: Date.now(),
    selectedCorridor: 'North-South',
    allocatedGreenSec: 20,
    reason: 'Initial demand-responsive evaluation underway.',
    conditionDetected: 'Intersection Flow Monitoring Active',
    influencingFactors: {
      queueLength: 2,
      densityPct: 35,
      avgWaitSec: 12,
      priorityScore: 45,
      pedestriansCount: 1,
    },
    decisionType: 'phase_switch',
  });

  const [decisionHistory, setDecisionHistory] = useState<DecisionLogEntry[]>([]);
  const [timelineHistory, setTimelineHistory] = useState<TimelineDataPoint[]>([]);
  const lastPhaseRef = useRef<string>('');

  // Start engine if idle so live metrics stream in
  useEffect(() => {
    if (!engine.isEngineRunning()) {
      engine.start();
    }
  }, [engine]);

  // Main ITS Monitoring & Optimization Loop at 10Hz (100ms)
  useEffect(() => {
    const interval = setInterval(() => {
      // 1. Extract live approach and signal state from simulation engine
      const {
        approaches: updatedApps,
        signalState: updatedSig,
        overallStats: updatedOverall,
      } = monitor.updateAndExtract(engine, weights);

      setApproaches(updatedApps);
      setSignalState(updatedSig);
      setOverallStats(updatedOverall);

      const simStats = engine.getStats();

      // 2. Sample data into historical collector
      collector.recordSample(
        updatedApps,
        updatedSig.allocatedGreenSec,
        updatedSig.corridor,
        simStats.passed || 0
      );

      // 3. Update timeline history
      setTimelineHistory(collector.getHistory(timeWindow));

      // 4. Update performance scorecard
      const newScorecard = collector.calculateScorecard(
        updatedApps,
        simStats.passed || 0,
        simStats.elapsed || 1
      );
      setScorecard(newScorecard);

      // 5. Evaluate Adaptive AI Decision whenever phase transitions
      if (updatedSig.currentPhase !== lastPhaseRef.current) {
        lastPhaseRef.current = updatedSig.currentPhase;

        if (updatedSig.currentSignal === 'green') {
          const decision = AdaptiveSignalOptimizer.evaluateDecision(
            updatedApps,
            updatedSig
          );
          setCurrentDecision(decision);
          setDecisionHistory((prev) => [decision, ...prev.slice(0, 15)]);
        }
      }
    }, 100);

    return () => clearInterval(interval);
  }, [engine, monitor, collector, weights, timeWindow]);

  // Calculate comparison data for Comparison Mode
  const comparisonData = useMemo(() => {
    return collector.calculateComparison(
      signalState.mode,
      approaches,
      engine.getStats().passed || 0,
      engine.getStats().elapsed || 1
    );
  }, [collector, signalState.mode, approaches, engine]);

  // Find top priority approach
  const topApproach = useMemo(() => {
    if (approaches.length === 0) return null;
    return [...approaches].sort((a, b) => b.priorityScore - a.priorityScore)[0];
  }, [approaches]);

  const vehicleBreakdown = engine.getStats().byType || {
    car: 0,
    bus: 0,
    truck: 0,
    motorcycle: 0,
    autorickshaw: 0,
  };

  const hasEmergencyInIntersection = approaches.some((a) => a.hasEmergency);
  const totalPedsWaiting = approaches.reduce((acc, a) => acc + a.pedestriansWaiting, 0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <PageHeader
        title="Traffic Intelligence & Adaptive Signal Optimization"
        description="Dynamic intelligent transportation management system analyzing vehicle queues, approach densities, and pedestrian demands to optimize signal phase splits."
        icon={Brain}
      />

      {/* Section A: Overall Traffic Overview (6 KPI Cards + Status Banners) */}
      <div className="space-y-3">
        {/* KPI Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="bg-glass-card rounded-xl p-3.5 border border-border-subtle">
            <div className="flex items-center justify-between text-text-muted mb-1">
              <span className="text-[10px] uppercase font-bold tracking-wider">Approaching</span>
              <Car size={15} className="text-cyan" />
            </div>
            <div className="text-2xl font-bold font-mono text-cyan">
              {overallStats.totalVehicles}
            </div>
            <span className="text-[11px] text-text-secondary">active on approaches</span>
          </div>

          <div className="bg-glass-card rounded-xl p-3.5 border border-border-subtle">
            <div className="flex items-center justify-between text-text-muted mb-1">
              <span className="text-[10px] uppercase font-bold tracking-wider">Queue Total</span>
              <AlertTriangle
                size={15}
                className={overallStats.totalWaiting > 5 ? 'text-traffic-amber' : 'text-text-muted'}
              />
            </div>
            <div className="text-2xl font-bold font-mono text-traffic-amber">
              {overallStats.totalWaiting}
            </div>
            <span className="text-[11px] text-text-secondary">waiting at stop lines</span>
          </div>

          <div className="bg-glass-card rounded-xl p-3.5 border border-border-subtle">
            <div className="flex items-center justify-between text-text-muted mb-1">
              <span className="text-[10px] uppercase font-bold tracking-wider">Mean Delay</span>
              <Clock size={15} className="text-primary-light" />
            </div>
            <div className="text-2xl font-bold font-mono text-text-primary">
              {overallStats.avgWaitTimeSec}
              <span className="text-xs text-text-muted font-normal ml-1">s</span>
            </div>
            <span className="text-[11px] text-text-secondary">stop line wait time</span>
          </div>

          <div className="bg-glass-card rounded-xl p-3.5 border border-border-subtle">
            <div className="flex items-center justify-between text-text-muted mb-1">
              <span className="text-[10px] uppercase font-bold tracking-wider">Density</span>
              <Layers size={15} className="text-cyan" />
            </div>
            <div className="text-2xl font-bold font-mono text-cyan">
              {overallStats.overallDensityPct}%
            </div>
            <span className="text-[11px] text-text-secondary capitalize">
              {overallStats.congestionLevel} Congestion
            </span>
          </div>

          <div className="bg-glass-card rounded-xl p-3.5 border border-border-subtle">
            <div className="flex items-center justify-between text-text-muted mb-1">
              <span className="text-[10px] uppercase font-bold tracking-wider">Throughput</span>
              <Activity size={15} className="text-emerald-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-emerald-400">
              {overallStats.throughputVehMin}
              <span className="text-xs text-text-muted font-normal ml-1">v/m</span>
            </div>
            <span className="text-[11px] text-text-secondary">vehicles processed</span>
          </div>

          <div className="bg-glass-card rounded-xl p-3.5 border border-border-subtle">
            <div className="flex items-center justify-between text-text-muted mb-1">
              <span className="text-[10px] uppercase font-bold tracking-wider">Signal Mode</span>
              <Sparkles size={15} className="text-cyan" />
            </div>
            <div className="text-base font-bold font-mono text-text-primary capitalize mt-1">
              {signalState.mode === 'adaptive' ? 'Adaptive AI' : 'Fixed-Time'}
            </div>
            <span className="text-[11px] text-text-secondary">{signalState.countdownSec}s remaining</span>
          </div>
        </div>

        {/* Status Banners: Pedestrians & Emergency Alerts */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-surface-dark/60 p-3 rounded-xl border border-border-subtle text-xs">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Users size={15} className={totalPedsWaiting > 0 ? 'text-emerald-400' : 'text-text-muted'} />
              <span className="text-text-secondary">Pedestrian Crossing Demand:</span>
              <span className="font-mono font-bold text-text-primary">
                {totalPedsWaiting} pedestrians waiting
              </span>
            </div>

            <div className="h-4 w-px bg-border-subtle hidden sm:block" />

            <div className="flex items-center gap-2">
              <Siren
                size={15}
                className={hasEmergencyInIntersection ? 'text-red-400 animate-spin' : 'text-text-muted'}
              />
              <span className="text-text-secondary">Emergency Corridor Status:</span>
              <span
                className={`font-semibold ${
                  hasEmergencyInIntersection
                    ? 'text-red-400 font-mono font-bold'
                    : 'text-text-muted'
                }`}
              >
                {hasEmergencyInIntersection ? 'PREEMPTION ACTIVE' : 'Clear / Nominal'}
              </span>
            </div>
          </div>

          <div className="text-[11px] font-mono text-cyan">
            Active Corridor: {overallStats.activeCorridor}
          </div>
        </div>
      </div>

      {/* Section B: Directional Monitoring (4 Approach Cards) */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">
          Directional Approach Monitoring
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {approaches.map((app) => (
            <TrafficDirectionCard
              key={app.direction}
              data={app}
              isSelectedForNextGreen={app.direction === topApproach?.direction}
            />
          ))}
        </div>
      </div>

      {/* Section C: Signal Phase & Timing Management Panel */}
      <SignalManagementPanel signalState={signalState} engine={engine} />

      {/* Section D: Traffic Priority Scoring Engine */}
      <PriorityScorePanel approaches={approaches} />

      {/* Section E: AI Decision Explanation Engine Panel */}
      <TrafficDecisionEnginePanel
        currentDecision={currentDecision}
        decisionHistory={decisionHistory}
      />

      {/* Section G: Traffic Analytics & 6 Recharts Telemetry Visualizations */}
      <TrafficAnalyticsCharts
        approaches={approaches}
        history={timelineHistory}
        maxQueues={collector.getMaxQueues()}
        vehicleBreakdown={vehicleBreakdown}
      />

      {/* Section H: Fixed vs Adaptive Comparison Benchmark */}
      <TrafficComparisonMode
        comparisonData={comparisonData}
        activeMode={signalState.mode}
        onSwitchMode={(mode) => engine.setSignalMode(mode)}
      />

      {/* Section I: ITS Performance Scorecard */}
      <TrafficScorecard scorecard={scorecard} />
    </div>
  );
};

export default TrafficIntelligence;
