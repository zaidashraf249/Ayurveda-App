import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ConsultationStack } from './stacks/ConsultationStack';
import { ShopStack } from './stacks/ShopStack';
import { HealthRecordsStack } from './stacks/HealthRecordsStack';

const Tab = createBottomTabNavigator();

export const MainTabNavigator = () => (
  <Tab.Navigator screenOptions={{ headerShown: false }}>
    <Tab.Screen name="ConsultationTab" component={ConsultationStack} />
    <Tab.Screen name="ShopTab" component={ShopStack} />
    <Tab.Screen name="HealthRecordsTab" component={HealthRecordsStack} />
  </Tab.Navigator>
);
