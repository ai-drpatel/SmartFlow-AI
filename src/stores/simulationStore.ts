import { create } from 'zustand';
import type { SimulationState } from '@/types';
import { defaultSignals } from '@/data/demo';

interface SimulationStore extends SimulationState {
  start: () => void;
  pause: () => void;
  reset: () => void;
  setSpeed: (speed: number) => void;
}

export const useSimulationStore = create<SimulationStore>((set) => ({
  status: 'idle',
  speed: 1,
  vehicleCount: 0,
  pedestrianCount: 0,
  trafficDensity: 0,
  elapsedTime: 0,
  signals: defaultSignals,

  start: () => set({ status: 'running' }),
  pause: () => set({ status: 'paused' }),
  reset: () =>
    set({
      status: 'idle',
      speed: 1,
      vehicleCount: 0,
      pedestrianCount: 0,
      trafficDensity: 0,
      elapsedTime: 0,
      signals: defaultSignals,
    }),
  setSpeed: (speed: number) => set({ speed }),
}));
