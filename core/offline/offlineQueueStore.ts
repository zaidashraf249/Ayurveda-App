import { create } from 'zustand';
import { persist, createJSONStorage, StateStorage } from 'zustand/middleware';
import { storage } from '../storage/mmkv';

export interface QueuedRequest {
  id: string;
  url: string;
  method: string;
  body?: any;
  headers?: any;
  timestamp: number;
}

interface OfflineQueueState {
  queue: QueuedRequest[];
  enqueue: (request: Omit<QueuedRequest, 'id' | 'timestamp'>) => void;
  dequeue: (id: string) => void;
  clearQueue: () => void;
}

const zustandStorage: StateStorage = {
  setItem: (name, value) => storage.set(name, value),
  getItem: (name) => storage.getString(name) ?? null,
  removeItem: (name) => storage.delete(name),
};

export const useOfflineQueueStore = create<OfflineQueueState>()(
  persist(
    (set) => ({
      queue: [],
      enqueue: (request) => set((state) => ({
        queue: [...state.queue, { ...request, id: Math.random().toString(36).substring(7), timestamp: Date.now() }],
      })),
      dequeue: (id) => set((state) => ({
        queue: state.queue.filter((req) => req.id !== id),
      })),
      clearQueue: () => set({ queue: [] }),
    }),
    {
      name: 'offline-queue-storage',
      storage: createJSONStorage(() => zustandStorage),
    }
  )
);
