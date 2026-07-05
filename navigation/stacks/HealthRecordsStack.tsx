import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HealthRecordsStackParamList } from '../types';
import { HealthRecordsListScreen } from '../../modules/health-records/presentation/screens/HealthRecordsListScreen';

const Stack = createNativeStackNavigator<HealthRecordsStackParamList>();

export const HealthRecordsStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: true,
      headerTitleAlign: 'center',
    }}
  >
    <Stack.Screen 
      name="RecordsList" 
      component={HealthRecordsListScreen} 
      options={{ title: 'Health Records' }}
    />
  </Stack.Navigator>
);
