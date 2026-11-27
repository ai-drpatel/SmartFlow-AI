import { create } from 'zustand';
import { LabModuleId } from '@/types/lab';

const ALL_MODULE_IDS: LabModuleId[] = [
  'cnn-explorer',
  'yolo-pipeline',
  'detection-fundamentals',
  'lane-detection',
  'pedestrian-recognition',
  'traffic-signs',
  'sensor-fusion',
  'training-lifecycle',
];

interface LabStoreState {
  activeModuleId: LabModuleId;
  completedModules: string[];
  setActiveModule: (id: LabModuleId) => void;
  markModuleCompleted: (id: LabModuleId) => void;
  goToNextModule: () => void;
  goToPrevModule: () => void;
  resetProgress: () => void;
}

export const useLabStore = create<LabStoreState>((set, get) => ({
  activeModuleId: 'cnn-explorer',
  completedModules: ['cnn-explorer'],

  setActiveModule: (id: LabModuleId) => {
    set((state) => {
      const nextCompleted = state.completedModules.includes(id)
        ? state.completedModules
        : [...state.completedModules, id];
      return {
        activeModuleId: id,
        completedModules: nextCompleted,
      };
    });
  },

  markModuleCompleted: (id: LabModuleId) => {
    set((state) => {
      if (state.completedModules.includes(id)) return state;
      return { completedModules: [...state.completedModules, id] };
    });
  },

  goToNextModule: () => {
    const { activeModuleId } = get();
    const currIdx = ALL_MODULE_IDS.indexOf(activeModuleId);
    if (currIdx < ALL_MODULE_IDS.length - 1) {
      const nextId = ALL_MODULE_IDS[currIdx + 1];
      get().setActiveModule(nextId);
    }
  },

  goToPrevModule: () => {
    const { activeModuleId } = get();
    const currIdx = ALL_MODULE_IDS.indexOf(activeModuleId);
    if (currIdx > 0) {
      const prevId = ALL_MODULE_IDS[currIdx - 1];
      get().setActiveModule(prevId);
    }
  },

  resetProgress: () => {
    set({
      activeModuleId: 'cnn-explorer',
      completedModules: ['cnn-explorer'],
    });
  },
}));
