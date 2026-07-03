import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, StyleSheet } from 'react-native';

const Stack = createNativeStackNavigator();

const DummyLoginScreen = () => (
  <View style={styles.container}>
    <Text>Login Screen</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export const AuthNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen name="Login" component={DummyLoginScreen} />
  </Stack.Navigator>
);
