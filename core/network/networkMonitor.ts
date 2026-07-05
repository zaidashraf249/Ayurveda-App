import NetInfo, { NetInfoState } from '@react-native-community/netinfo';
import { create } from 'zustand';

interface NetworkState {
  isConnected: boolean;
  isInternetReachable: boolean | null;
  type: string;
  updateNetworkState: (state: NetInfoState) => void;
}

export const useNetworkStore = create<NetworkState>((set) => ({
  isConnected: true,
  isInternetReachable: true,
  type: 'unknown',
  updateNetworkState: (state) => set({
    isConnected: !!state.isConnected,
    isInternetReachable: state.isInternetReachable,
    type: state.type,
  }),
}));

export const initializeNetworkMonitoring = () => {
  return NetInfo.addEventListener((state) => {
    useNetworkStore.getState().updateNetworkState(state);
  });
};
