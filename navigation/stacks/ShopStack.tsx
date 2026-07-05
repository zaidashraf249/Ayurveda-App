import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ShopStackParamList } from '../types';
import { ProductListScreen } from '../../modules/shop/presentation/screens/ProductListScreen';
import { ProductDetailsScreen } from '../../modules/shop/presentation/screens/ProductDetailsScreen';
import { CartScreen } from '../../modules/shop/presentation/screens/CartScreen';
import { CheckoutScreen } from '../../modules/shop/presentation/screens/CheckoutScreen';
import { ThankYouScreen } from '../../modules/shop/presentation/screens/ThankYouScreen';

const Stack = createNativeStackNavigator<ShopStackParamList>();

export const ShopStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: true }}>
    <Stack.Screen name="ProductList" component={ProductListScreen} options={{ title: 'Shop' }} />
    <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} options={{ title: 'Product Details' }} />
    <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Your Cart' }} />
    <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: 'Secure Checkout' }} />
    <Stack.Screen name="ThankYou" component={ThankYouScreen} options={{ headerShown: false }} />
  </Stack.Navigator>
);
