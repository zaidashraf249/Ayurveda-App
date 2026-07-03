import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, StyleSheet } from 'react-native';

const Stack = createNativeStackNavigator();

const DummyScreen = ({ route }: any) => (
  <View style={styles.container}>
    <Text>{route.name} Screen</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export const ConsultationStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="DoctorList" component={DummyScreen} />
  </Stack.Navigator>
);
