import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Sliders,
} from 'lucide-react';
import { PREDEFINED_SCENARIOS } from '@/data/guidedDemoData';
import { PredefinedScenario } from '@/types/presentation';
import { getSharedSimulationEngine } from '@/engine/SimulationEngine';
import { SimStats } from '@/types/simulation';

export const ScenarioDemonstrations: React.FC = () => {
  const engine = getSharedSimulationEngine();
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>('normal');
  const [activeScenario, setActiveScenario] = useState<PredefinedScenario | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(engine.isEngineRunning());
  const [stats, setStats] = useState<SimStats>(engine.getStats());

  useEffect(() => {
    const unsub = engine.subscribeStats((newStats) => {
      setStats(newStats);
      setIsRunning(engine.isEngineRunning());
    });
    return () => unsub();
  }, [engine]);

  const currentDef = PREDEFINED_SCENARIOS.find((s) => s.id === selectedScenarioId) || PREDEFINED_SCENARIOS[0];

  const handleLoadScenario = (scenario: PredefinedScenario) => {
    setActiveScenario(scenario);

    // Apply scenario parameters to shared simulation engine
    engine.reset();
    engine.setTrafficDensity(scenario.trafficDensity);
    engine.setSignalMode(scenario.signalMode);
    engine.setPedestriansEnabled(scenario.pedestrians);
    engine.setSpeed(scenario.speed);

    if (scenario.spawnEmergency) {
      // Spawn emergency vehicle after brief buffer so intersection begins populated
      setTimeout(() => {
        engine.spawnEmergency();
      }, 1200);
    }

    engine.start();
    setIsRunning(true);
  };

  const handleStartPause = () => {
    if (engine.isEngineRunning()) {
      engine.pause();
      setIsRunning(false);
    } else {
      if (engine.isEnginePaused()) {
        engine.resume();
      } else {
        engine.start();
      }
      setIsRunning(true);
    }
  };

  const handleReset = () => {
    engine.reset();
    setIsRunning(false);
    setActiveScenario(null);
  };

  const handleReturnToNormal = () => {
    engine.reset();
    engine.setTrafficDensity('medium');
    engine.setSignalMode('adaptive');
    engine.setPedestriansEnabled(true);
    engine.setSpeed(1);
    setActiveScenario(null);
    engine.start();
    setIsRunning(true);
  };

  return (
    <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border-subtle/70 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <Sliders size={18} />
          </div>
          <div>
            <h4 className="text-base font-bold text-text-primary">
              End-to-End Scenario Demonstrations
            </h4>
            <p className="text-xs text-text-secondary mt-0.5">
              Reproducible simulation experiments demonstrating nominal flow, heavy congestion, and emergency priority.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {activeScenario && (
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
              Active: {activeScenario.title.split('—')[0]}
            </span>
          )}
          <button
            onClick={handleReturnToNormal}
            className="text-xs px-2.5 py-1 rounded-lg border border-border-subtle bg-surface-dark text-text-muted hover:text-text-primary transition-all"
          >
            Reset to Normal
          </button>
        </div>
      </div>

      {/* Scenario Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {PREDEFINED_SCENARIOS.map((sc) => {
          const isSelected = sc.id === selectedScenarioId;
          const isCurrentActive = activeScenario?.id === sc.id;

          return (
            <div
              key={sc.id}
              onClick={() => setSelectedScenarioId(sc.id)}
              className={`p-4 rounded-xl border text-left cursor-pointer transition-all flex flex-col justify-between space-y-3 ${
                isSelected
                  ? 'bg-cyan/10 border-cyan shadow-[0_0_15px_rgba(0,217,255,0.15)] ring-1 ring-cyan/40'
                  : 'bg-surface-dark border-border-subtle hover:bg-surface-card hover:border-border-subtle/80'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-cyan font-mono">
                    {sc.badge}
                  </span>
                  {isCurrentActive ? (
                    <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-400 bg-emerald-500/15 px-1.5 py-0.5 rounded">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      RUNNING
                    </span>
                  ) : (
                    <span className="text-[10px] text-text-muted">Preset</span>
                  )}
                </div>
                <h5 className="text-sm font-bold text-text-primary">{sc.title}</h5>
                <p className="text-xs text-text-muted mt-0.5">{sc.subtitle}</p>
                <p className="text-xs text-text-secondary mt-2 leading-relaxed">{sc.description}</p>
              </div>

              <div className="pt-2 border-t border-border-subtle/50 flex items-center justify-between">
                <span className="text-[10px] font-mono text-text-muted capitalize">
                  Density: <strong className="text-text-primary">{sc.trafficDensity}</strong>
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedScenarioId(sc.id);
                    handleLoadScenario(sc);
                  }}
                  className="px-3 py-1 rounded-md text-xs font-bold bg-cyan text-surface-dark font-black hover:bg-cyan/90 transition-all flex items-center gap-1.5 shadow-[0_0_8px_rgba(0,217,255,0.3)]"
                >
                  <Play size={11} fill="currentColor" />
                  Load & Run
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Scenario Execution & Verification Panel */}
      <div className="bg-surface-dark rounded-xl p-4 border border-border-subtle space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border-subtle/50 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-text-primary">
                Scenario Control & Expected Verification
              </span>
              <span className="text-xs text-cyan font-mono">({currentDef.title})</span>
            </div>
            <p className="text-xs text-text-muted mt-0.5">
              Execute this predefined scenario to test automated behavior and compare outcomes.
            </p>
          </div>

          {/* Controls toolbar */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleLoadScenario(currentDef)}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan/20 border border-cyan/40 text-cyan hover:bg-cyan/30 transition-all flex items-center gap-1.5"
            >
              <Play size={12} fill="currentColor" />
              Load Preset
            </button>
            <button
              onClick={handleStartPause}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                isRunning
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
              }`}
            >
              {isRunning ? <Pause size={12} /> : <Play size={12} fill="currentColor" />}
              {isRunning ? 'Pause' : 'Resume'}
            </button>
            <button
              onClick={handleReset}
              className="p-1.5 rounded-lg text-text-muted hover:text-text-primary border border-border-subtle bg-surface-card"
              title="Reset Simulation"
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>

        {/* Real-Time Scenario Metrics & Verification */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-surface-card p-3 rounded-lg border border-border-subtle/50">
            <span className="text-[10px] text-text-muted uppercase font-mono block">Vehicles in Sim</span>
            <span className="text-lg font-black text-text-primary mt-0.5 block">{stats.vehicles}</span>
            <span className="text-[10px] text-emerald-400">Live Simulation</span>
          </div>

          <div className="bg-surface-card p-3 rounded-lg border border-border-subtle/50">
            <span className="text-[10px] text-text-muted uppercase font-mono block">Active Detections</span>
            <span className="text-lg font-black text-cyan mt-0.5 block">{stats.vehicles + stats.peds}</span>
            <span className="text-[10px] text-text-muted">YOLO BBoxes</span>
          </div>

          <div className="bg-surface-card p-3 rounded-lg border border-border-subtle/50">
            <span className="text-[10px] text-text-muted uppercase font-mono block">Average Delay</span>
            <span className="text-lg font-black text-amber-400 mt-0.5 block">{stats.avgWait.toFixed(1)}s</span>
            <span className="text-[10px] text-text-muted">Per vehicle queue</span>
          </div>

          <div className="bg-surface-card p-3 rounded-lg border border-border-subtle/50">
            <span className="text-[10px] text-text-muted uppercase font-mono block">Signal Phase</span>
            <span className="text-xs font-bold text-text-primary mt-1 block truncate">
              {stats.phase}
            </span>
            <span className="text-[10px] text-purple-300 font-mono capitalize">
              Mode: {stats.mode}
            </span>
          </div>
        </div>

        {/* Expected Verification Outcomes */}
        <div className="bg-surface-card p-3.5 rounded-lg border border-border-subtle/50 space-y-2">
          <span className="text-xs font-bold text-text-primary flex items-center gap-1.5">
            <CheckCircle2 size={13} className="text-cyan" />
            Empirical Criteria to Observe During Scenario
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
            {currentDef.expectedOutcomes.map((outcome, idx) => (
              <div key={idx} className="flex items-start gap-2 text-text-secondary">
                <span className="text-cyan font-mono font-bold text-[10px] mt-0.5">0{idx + 1}.</span>
                <span>{outcome}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-[11px] text-text-muted flex items-center justify-between border-t border-border-subtle/40 pt-2">
          <span>Simulation Outcome Disclaimer: Results derived from 2D car-following physics & Webster delay rules.</span>
          <span className="font-mono text-cyan">Academic Prototype</span>
        </div>
      </div>
    </div>
  );
};
