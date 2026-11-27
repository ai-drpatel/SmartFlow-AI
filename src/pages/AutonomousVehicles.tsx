import React, { useEffect, useMemo, useState } from 'react';
import { usePageTitle } from '@/hooks/usePageTitle';
import PageHeader from '@/components/PageHeader';
import { Car, Shield } from 'lucide-react';
import { getSharedSimulationEngine } from '@/engine/SimulationEngine';
import { AutonomousVehicleController } from '@/engine/autonomous/AutonomousVehicleController';
import { useAutonomousStore } from '@/stores/autonomousStore';
import { TurnType, VehicleType } from '@/types/simulation';

import { AutonomousHeader } from '@/components/autonomous/AutonomousHeader';
import { AutonomousSimulatorView } from '@/components/autonomous/AutonomousSimulatorView';
import { VehicleStatusPanel } from '@/components/autonomous/VehicleStatusPanel';
import { PerceptionPanel } from '@/components/autonomous/PerceptionPanel';
import { LocalizationPanel } from '@/components/autonomous/LocalizationPanel';
import { PredictionPanel } from '@/components/autonomous/PredictionPanel';
import { PathPlanningPanel } from '@/components/autonomous/PathPlanningPanel';
import { DecisionEnginePanel } from '@/components/autonomous/DecisionEnginePanel';
import { VehicleControlPanel } from '@/components/autonomous/VehicleControlPanel';
import { AutonomousPipelineBar } from '@/components/autonomous/AutonomousPipelineBar';
import { DrivingAnalyticsPanel } from '@/components/autonomous/DrivingAnalyticsPanel';
import { AutonomousVsManualCard } from '@/components/autonomous/AutonomousVsManualCard';

const AutonomousVehicles: React.FC = () => {
  usePageTitle('Autonomous Vehicles');

  // Shared simulation engine instance
  const engine = useMemo(() => getSharedSimulationEngine(), []);
  const controller = useMemo(() => new AutonomousVehicleController(), []);

  const { drivingMode, selectedRouteTurn, setSelectedRouteTurn } = useAutonomousStore();

  const [, setTick] = useState<number>(0);

  // Sync mode changes with controller
  useEffect(() => {
    controller.setMode(drivingMode);
  }, [controller, drivingMode]);

  // Start engine if idle
  useEffect(() => {
    if (!engine.isEngineRunning()) {
      engine.start();
    }
  }, [engine]);

  // 10 Hz telemetry and decision evaluation loop
  useEffect(() => {
    const interval = setInterval(() => {
      controller.update(engine, 0.1);
      setTick((prev) => prev + 1);
    }, 100);

    return () => clearInterval(interval);
  }, [engine, controller]);

  const vehicles = engine.getVehicleManager().getVehicles();
  const telemetry = controller.getTelemetry();
  const perceptions = controller.getPerceptions();
  const predictions = controller.getPredictions();
  const pathPlanning = controller.getPathPlanning();
  const decisionExplanation = controller.getDecisionExplanation();
  const controlOutputs = controller.getControlOutputs();
  const analytics = controller.getAnalytics();
  const comparisonMetrics = controller.getComparisonMetrics();
  const virtualObstacle = controller.getVirtualObstacle();

  const handleSelectVehicle = (id: string) => {
    controller.setEgoVehicleId(id);
  };

  const handleSpawnVehicle = (type: VehicleType) => {
    engine.getVehicleManager().spawnSpecificVehicle(type);
  };

  const handleReset = () => {
    controller.reset();
  };

  const handleSelectTurn = (turn: TurnType) => {
    setSelectedRouteTurn(turn);
    controller.setRoute(turn, engine);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Autonomous Vehicle Intelligence"
        description="Explore how self-driving vehicles perceive surroundings, predict road-user behavior, plan collision-free paths, and govern motion."
        icon={Car}
      />

      {/* Main Command Header (Mode selector, start/pause, ego vehicle selector) */}
      <AutonomousHeader
        engine={engine}
        vehicles={vehicles}
        selectedVehicleId={controller.getEgoVehicleId()}
        onSelectVehicle={handleSelectVehicle}
        onSpawnVehicle={handleSpawnVehicle}
        onReset={handleReset}
      />

      {/* 7-Stage End-to-End Autonomous Driving Pipeline Bar */}
      <AutonomousPipelineBar />

      {/* Central Interactive Simulation Viewport */}
      <AutonomousSimulatorView
        engine={engine}
        telemetry={telemetry}
        perceptions={perceptions}
        predictions={predictions}
        pathPlanning={pathPlanning}
        virtualObstacle={virtualObstacle}
        onToggleObstacle={(pt) => controller.toggleVirtualObstacle(pt)}
      />

      {/* Live Vehicle Telemetry & Status Panel */}
      <VehicleStatusPanel telemetry={telemetry} />

      {/* Perception & Localization Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PerceptionPanel perceptions={perceptions} />
        <LocalizationPanel telemetry={telemetry} />
      </div>

      {/* Prediction & Path Planning Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PredictionPanel predictions={predictions} />
        <PathPlanningPanel
          pathPlanning={pathPlanning}
          selectedTurn={selectedRouteTurn}
          onSelectTurn={handleSelectTurn}
        />
      </div>

      {/* Decision Engine & Vehicle Actuation Control Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DecisionEnginePanel explanation={decisionExplanation} />
        <VehicleControlPanel
          controlOutputs={controlOutputs}
          drivingMode={drivingMode}
          onSetManualControls={(t, b, s) => controller.setManualControls(t, b, s)}
        />
      </div>

      {/* Driving Analytics & Safety Scoring */}
      <DrivingAnalyticsPanel analytics={analytics} />

      {/* Autonomous vs Manual Driver Benchmark Comparison */}
      <AutonomousVsManualCard metrics={comparisonMetrics} />

      {/* Academic Disclaimer */}
      <div className="bg-surface-dark rounded-xl p-4 border border-border-subtle flex items-start gap-3">
        <Shield size={20} className="text-cyan flex-shrink-0 mt-0.5" />
        <p className="text-xs text-text-muted leading-relaxed">
          <span className="font-semibold text-text-primary">Educational Autonomous Demonstration</span> — This system uses deterministic kinematic vehicle models, geometric sensor horizon projection, and state-machine decision rules to teach autonomous driving concepts. It does not replace automotive ASIL-certified software or physical hardware.
        </p>
      </div>
    </div>
  );
};

export default AutonomousVehicles;
