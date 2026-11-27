import { create } from 'zustand';
import { PriorityWeights } from '@/types/trafficIntelligence';
import { DEFAULT_PRIORITY_WEIGHTS } from '@/engine/traffic/TrafficPriorityCalculator';

interface TrafficIntelligenceState {
  weights: PriorityWeights;
  timeWindow: '1min' | '5min' | 'all';

  // Actions
  setWeight: (key: keyof PriorityWeights, value: number) => void;
  resetWeights: () => void;
  setTimeWindow: (w: '1min' | '5min' | 'all') => void;
}

export const useTrafficIntelligenceStore = create<TrafficIntelligenceState>((set) => ({
  weights: { ...DEFAULT_PRIORITY_WEIGHTS },
  timeWindow: '5min',

  setWeight: (key, value) =>
    set((state) => ({
      weights: {
        ...state.weights,
        [key]: Math.max(0, Math.min(1, Math.round(value * 100) / 100)),
      },
    })),

  resetWeights: () =>
    set({
      weights: { ...DEFAULT_PRIORITY_WEIGHTS },
    }),

  setTimeWindow: (timeWindow) => set({ timeWindow }),
}));
