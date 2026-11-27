import { create } from 'zustand';
import { DrivingMode } from '@/types/autonomous';
import { TurnType } from '@/types/simulation';

interface AutonomousStoreState {
  drivingMode: DrivingMode;
  selectedVehicleId: string | null;
  selectedRouteTurn: TurnType;
  showBoundingBoxes: boolean;
  showLabels: boolean;
  showTrackingIds: boolean;
  showLaneBoundaries: boolean;
  showPedestrianZones: boolean;
  showSignalStatus: boolean;
  showSensorRays: boolean;
  showPredictedTrajectory: boolean;
  manualThrottle: number;
  manualBrake: number;
  manualSteer: number;

  // Actions
  setDrivingMode: (mode: DrivingMode) => void;
  setSelectedVehicleId: (id: string | null) => void;
  setSelectedRouteTurn: (turn: TurnType) => void;
  toggleOption: (
    key:
      | 'showBoundingBoxes'
      | 'showLabels'
      | 'showTrackingIds'
      | 'showLaneBoundaries'
      | 'showPedestrianZones'
      | 'showSignalStatus'
      | 'showSensorRays'
      | 'showPredictedTrajectory'
  ) => void;
  setManualControls: (throttle: number, brake: number, steer: number) => void;
  resetControls: () => void;
}

export const useAutonomousStore = create<AutonomousStoreState>((set) => ({
  drivingMode: 'autonomous',
  selectedVehicleId: null,
  selectedRouteTurn: 'straight',
  showBoundingBoxes: true,
  showLabels: true,
  showTrackingIds: true,
  showLaneBoundaries: true,
  showPedestrianZones: true,
  showSignalStatus: true,
  showSensorRays: true,
  showPredictedTrajectory: true,
  manualThrottle: 0.6,
  manualBrake: 0,
  manualSteer: 0,

  setDrivingMode: (drivingMode) => set({ drivingMode }),
  setSelectedVehicleId: (selectedVehicleId) => set({ selectedVehicleId }),
  setSelectedRouteTurn: (selectedRouteTurn) => set({ selectedRouteTurn }),
  toggleOption: (key) => set((s) => ({ [key]: !s[key] })),
  setManualControls: (manualThrottle, manualBrake, manualSteer) =>
    set({ manualThrottle, manualBrake, manualSteer }),
  resetControls: () =>
    set({
      manualThrottle: 0.6,
      manualBrake: 0,
      manualSteer: 0,
      selectedRouteTurn: 'straight',
    }),
}));
