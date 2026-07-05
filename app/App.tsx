import React, { useEffect } from 'react';
import { AppProviders } from './AppProviders';
import { RootNavigator } from '../navigation/RootNavigator';
import { SyncManager } from '../core/offline/syncManager';

const App = () => {
  useEffect(() => {
    SyncManager.init();
  }, []);

  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
};

export default App;
