import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Stethoscope, ShoppingBag, ClipboardList, User } from 'lucide-react-native';
import { ConsultationStack } from './stacks/ConsultationStack';
import { ShopStack } from './stacks/ShopStack';
import { HealthRecordsStack } from './stacks/HealthRecordsStack';
import { HomeStack } from './stacks/HomeStack';
import { ProfileStack } from './stacks/ProfileStack';

const Tab = createBottomTabNavigator();

export const MainTabNavigator = () => (
  <Tab.Navigator 
    screenOptions={({ route }) => ({ 
      headerShown: false,
      tabBarIcon: ({ color, size }) => {
        if (route.name === 'HomeTab') {
          return <Home size={size} color={color} />;
        } else if (route.name === 'ConsultationTab') {
          return <Stethoscope size={size} color={color} />;
        } else if (route.name === 'ShopTab') {
          return <ShoppingBag size={size} color={color} />;
        } else if (route.name === 'HealthRecordsTab') {
          return <ClipboardList size={size} color={color} />;
        } else if (route.name === 'ProfileTab') {
          return <User size={size} color={color} />;
        }
        return null;
      },
    })}
  >
    <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: 'Home' }} />
    <Tab.Screen name="ConsultationTab" component={ConsultationStack} options={{ title: 'Consult' }} />
    <Tab.Screen name="ShopTab" component={ShopStack} options={{ title: 'Shop' }} />
    <Tab.Screen name="HealthRecordsTab" component={HealthRecordsStack} options={{ title: 'Records' }} />
    <Tab.Screen name="ProfileTab" component={ProfileStack} options={{ title: 'Profile' }} />
  </Tab.Navigator>
);
