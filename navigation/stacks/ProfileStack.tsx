import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProfileScreen } from '../../modules/profile/presentation/screens/ProfileScreen';
import { MyOrdersScreen } from '../../modules/profile/presentation/screens/MyOrdersScreen';
import { MedicalProfileScreen } from '../../modules/profile/presentation/screens/MedicalProfileScreen';
import { SavedVaidyasScreen } from '../../modules/profile/presentation/screens/SavedVaidyasScreen';
import { PaymentMethodsScreen } from '../../modules/profile/presentation/screens/PaymentMethodsScreen';
import { PrivacySecurityScreen } from '../../modules/profile/presentation/screens/PrivacySecurityScreen';
import { HelpCenterScreen } from '../../modules/profile/presentation/screens/HelpCenterScreen';
import { AboutAmrutamScreen } from '../../modules/profile/presentation/screens/AboutAmrutamScreen';

const Stack = createNativeStackNavigator();

export const ProfileStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="MyOrders" component={MyOrdersScreen} />
      <Stack.Screen name="MedicalProfile" component={MedicalProfileScreen} />
      <Stack.Screen name="SavedVaidyas" component={SavedVaidyasScreen} />
      <Stack.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
      <Stack.Screen name="PrivacySecurity" component={PrivacySecurityScreen} />
      <Stack.Screen name="HelpCenter" component={HelpCenterScreen} />
      <Stack.Screen name="AboutAmrutam" component={AboutAmrutamScreen} />
    </Stack.Navigator>
  );
};
