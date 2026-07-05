import NetInfo from '@react-native-community/netinfo';
import { useOfflineQueueStore } from './offlineQueueStore';
import { apiClient } from '../network/apiClient';

export class SyncManager {
  private static isSyncing = false;

  static init() {
    NetInfo.addEventListener(state => {
      if (state.isConnected && state.isInternetReachable) {
        this.sync();
      }
    });
  }

  static async sync() {
    if (this.isSyncing) return;
    this.isSyncing = true;

    const store = useOfflineQueueStore.getState();
    const queue = [...store.queue];

    if (queue.length === 0) {
      this.isSyncing = false;
      return;
    }

    console.log(`[SyncManager] Syncing ${queue.length} offline requests...`);

    for (const request of queue) {
      try {
        console.log(`[SyncManager] Executing request ${request.url}`);
        await apiClient.request({
          url: request.url,
          method: request.method,
          data: request.body,
          headers: request.headers,
        });
        
        // Remove from queue upon success
        store.dequeue(request.id);
      } catch (error) {
        console.error(`[SyncManager] Failed to sync request ${request.url}:`, error);
        // We keep it in the queue if it fails, maybe retry later
      }
    }

    this.isSyncing = false;
  }
}
