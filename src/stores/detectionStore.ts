import { create } from 'zustand';
import {
  DetectedObjectClass,
  DetectionFilterConfig,
} from '@/types/detection';
import { ALL_DETECTION_CLASSES } from '@/utils/detectionColors';

interface DetectionStoreState {
  mode: 'simulation' | 'image';
  filterConfig: DetectionFilterConfig;

  // Actions
  setMode: (mode: 'simulation' | 'image') => void;
  setMinConfidence: (val: number) => void;
  setIouThreshold: (val: number) => void;
  toggleCategory: (cls: DetectedObjectClass) => void;
  selectAllCategories: () => void;
  selectVehicleCategories: () => void;
  selectPedestrianCategories: () => void;
  selectInfrastructureCategories: () => void;
  toggleDisplayOption: (
    key: 'showBoxes' | 'showLabels' | 'showConfidence' | 'showTrackingId' | 'showTrails'
  ) => void;
}

export const useDetectionStore = create<DetectionStoreState>((set) => ({
  mode: 'simulation',
  filterConfig: {
    selectedClasses: new Set<DetectedObjectClass>(ALL_DETECTION_CLASSES),
    minConfidence: 0.5,
    iouThreshold: 0.45,
    showBoxes: true,
    showLabels: true,
    showConfidence: true,
    showTrackingId: true,
    showTrails: false,
  },

  setMode: (mode) => set({ mode }),

  setMinConfidence: (minConfidence) =>
    set((state) => ({
      filterConfig: { ...state.filterConfig, minConfidence },
    })),

  setIouThreshold: (iouThreshold) =>
    set((state) => ({
      filterConfig: { ...state.filterConfig, iouThreshold },
    })),

  toggleCategory: (cls) =>
    set((state) => {
      const next = new Set(state.filterConfig.selectedClasses);
      if (next.has(cls)) {
        if (next.size > 1) next.delete(cls); // keep at least one
      } else {
        next.add(cls);
      }
      return { filterConfig: { ...state.filterConfig, selectedClasses: next } };
    }),

  selectAllCategories: () =>
    set((state) => ({
      filterConfig: {
        ...state.filterConfig,
        selectedClasses: new Set<DetectedObjectClass>(ALL_DETECTION_CLASSES),
      },
    })),

  selectVehicleCategories: () =>
    set((state) => ({
      filterConfig: {
        ...state.filterConfig,
        selectedClasses: new Set<DetectedObjectClass>([
          'car',
          'bus',
          'truck',
          'motorcycle',
          'autorickshaw',
        ]),
      },
    })),

  selectPedestrianCategories: () =>
    set((state) => ({
      filterConfig: {
        ...state.filterConfig,
        selectedClasses: new Set<DetectedObjectClass>(['pedestrian', 'bicycle']),
      },
    })),

  selectInfrastructureCategories: () =>
    set((state) => ({
      filterConfig: {
        ...state.filterConfig,
        selectedClasses: new Set<DetectedObjectClass>([
          'traffic_light',
          'traffic_sign',
        ]),
      },
    })),

  toggleDisplayOption: (key) =>
    set((state) => ({
      filterConfig: {
        ...state.filterConfig,
        [key]: !state.filterConfig[key],
      },
    })),
}));
