import React, { useEffect, useMemo, useState } from 'react';
import { Radio } from 'lucide-react';
import { usePageTitle } from '@/hooks/usePageTitle';
import PageHeader from '@/components/PageHeader';
import { SimulationEngine } from '@/engine/SimulationEngine';
import { SimulationCanvas } from '@/components/simulation/SimulationCanvas';
import { SimulationControls } from '@/components/simulation/SimulationControls';
import { LiveStatistics } from '@/components/simulation/LiveStatistics';
import { TrafficDensityPanel } from '@/components/simulation/TrafficDensityPanel';
import { SimulationEventLog } from '@/components/simulation/SimulationEventLog';
import { SimulationLegend } from '@/components/simulation/SimulationLegend';
import { SimStats } from '@/types/simulation';
import { useSimulationStore } from '@/stores/simulationStore';

const LiveSimulation: React.FC = () => {
  usePageTitle('Live Simulation');

  // Instantiate singleton engine instance for this page
  const engine = useMemo(() => new SimulationEngine(), []);
  const [stats, setStats] = useState<SimStats>(() => engine.getStats());

  // Subscribe to real-time engine stats
  useEffect(() => {
    const unsubscribe = engine.subscribeStats((newStats) => {
      setStats(newStats);

      // Sync high-level status with global simulation store
      const store = useSimulationStore.getState();
      if (engine.isEngineRunning()) {
        if (store.status !== 'running') store.start();
      } else if (engine.isEnginePaused()) {
        if (store.status !== 'paused') store.pause();
      } else {
        if (store.status !== 'idle') store.reset();
      }
    });

    // Start simulation automatically on page visit so user sees immediate action
    engine.start();

    return () => {
      unsubscribe();
      engine.stop();
    };
  }, [engine]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-8">
      {/* Page Header */}
      <PageHeader
        title="Live Traffic Simulation Engine"
        description="Autonomous four-way urban intersection simulator (LHT / India) with multi-category vehicles, pedestrian dynamics, and rule-based adaptive traffic signal intelligence."
        icon={Radio}
      />

      {/* Interactive Controls Toolbar */}
      <SimulationControls engine={engine} stats={stats} />

      {/* Main 2D Simulation Viewport */}
      <SimulationCanvas engine={engine} stats={stats} />

      {/* Live Statistics KPI Cards */}
      <LiveStatistics stats={stats} />

      {/* 4-Approach Traffic Density Meters & Adaptive AI Decision Panel */}
      <TrafficDensityPanel stats={stats} />

      {/* Bottom Grid: Live Event Log + Rules & Legend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SimulationEventLog events={stats.events} />
        <SimulationLegend />
      </div>
    </div>
  );
};

export default LiveSimulation;
