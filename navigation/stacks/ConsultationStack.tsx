import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ConsultationStackParamList } from '../types';
import { DoctorListScreen } from '../../modules/consultation/presentation/screens/DoctorListScreen';
import { DoctorDetailsScreen } from '../../modules/consultation/presentation/screens/DoctorDetailsScreen';
import { AvailableSlotsScreen } from '../../modules/consultation/presentation/screens/AvailableSlotsScreen';
import { BookingConfirmationScreen } from '../../modules/consultation/presentation/screens/BookingConfirmationScreen';
import { BookingSuccessScreen } from '../../modules/consultation/presentation/screens/BookingSuccessScreen';
import { BookingDetailsScreen } from '../../modules/consultation/presentation/screens/BookingDetailsScreen';
import { MyAppointmentsScreen } from '../../modules/consultation/presentation/screens/MyAppointmentsScreen';
import { VideoConsultationScreen } from '../../modules/consultation/presentation/screens/VideoConsultationScreen';

const Stack = createNativeStackNavigator<ConsultationStackParamList>();

export const ConsultationStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: true }}>
    <Stack.Screen name="DoctorList" component={DoctorListScreen} options={{ title: 'Consultation' }} />
    <Stack.Screen name="DoctorDetails" component={DoctorDetailsScreen} options={{ title: 'Doctor Details' }} />
    <Stack.Screen name="AvailableSlots" component={AvailableSlotsScreen} options={{ title: 'Available Slots' }} />
    <Stack.Screen name="BookingConfirmation" component={BookingConfirmationScreen} options={{ title: 'Confirm Booking' }} />
    <Stack.Screen name="BookingSuccess" component={BookingSuccessScreen} options={{ title: 'Booking Confirmed', headerBackVisible: false }} />
    <Stack.Screen name="BookingDetails" component={BookingDetailsScreen} options={{ title: 'Booking Details' }} />
    <Stack.Screen name="MyAppointments" component={MyAppointmentsScreen} options={{ title: 'My Appointments' }} />
    <Stack.Screen name="VideoConsultation" component={VideoConsultationScreen} options={{ headerShown: false }} />
  </Stack.Navigator>
);
