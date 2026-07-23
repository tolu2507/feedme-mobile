import { create } from 'zustand';

interface LocationState {
  selectedLocation: string | null;
  setLocation: (location: string) => void;
}

export const useLocationStore = create<LocationState>((set) => ({
  selectedLocation: null,
  setLocation: (location) => set({ selectedLocation: location }),
}));
