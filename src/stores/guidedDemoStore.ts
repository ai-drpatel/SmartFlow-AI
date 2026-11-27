import { create } from 'zustand';

interface GuidedDemoState {
  isOpen: boolean;
  openDemo: () => void;
  closeDemo: () => void;
}

export const useGuidedDemoStore = create<GuidedDemoState>((set) => ({
  isOpen: false,
  openDemo: () => set({ isOpen: true }),
  closeDemo: () => set({ isOpen: false }),
}));
