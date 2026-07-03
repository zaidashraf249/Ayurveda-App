import { create } from 'zustand';

interface ConnectivityState {
  isOnline: boolean;
  setOnline: (status: boolean) => void;
}

export const useConnectivityStore = create<ConnectivityState>((set) => ({
  isOnline: true,
  setOnline: (status) => set({ isOnline: status }),
}));
