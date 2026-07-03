import { create } from 'zustand';

interface AuthState {
  isLoggedIn: boolean;
  setLoggedIn: (status: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: false, // Default to false for auth flow
  setLoggedIn: (status) => set({ isLoggedIn: status }),
}));
