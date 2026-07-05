import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { Text, Button, Card, Divider, Loader, ErrorState } from '../../../../shared/components';
import { CancelBookingModal } from '../components/CancelBookingModal';
import { useUpcomingBookings } from '../../application/hooks/useUpcomingBookings';
import { useNavigation } from '@react-navigation/native';

export const BookingDetailsScreen = ({ route }: any) => {
  const theme = useTheme();
  const bookingId = route?.params?.bookingId;
  const navigation = useNavigation<any>();
  
  const { data: bookings, isLoading, error } = useUpcomingBookings('user-1');
  const booking = bookings?.find((b) => b.id === bookingId);
  const slot = { id: booking?.slotId || 'mock', doctorId: 'doc-1', isAvailable: true, startTime: new Date(), endTime: new Date() }; // Mocked slot for modal
  
  const [isCancelModalVisible, setCancelModalVisible] = useState(false);

  if (isLoading) return <Loader fullScreen />;
  if (error || !booking) return <ErrorState message="Could not fetch booking details." onRetry={() => {}} />;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text variant="titleLg" style={styles.title}>Booking Details</Text>
        
        <Card style={styles.card}>
          <Text variant="headlineMd" color={theme.colors.onSurfaceVariant}>Booking ID</Text>
          <Text variant="headlineMd" style={styles.value}>{booking.id}</Text>
          <Divider thickness={1} />
          
          <Text variant="bodyMd" color={theme.colors.onSurfaceVariant}>Status</Text>
          <Text variant="headlineMd" color={theme.colors.primary} style={styles.value}>{booking.status}</Text>
          <Divider thickness={1} />

          <Text variant="bodyMd" color={theme.colors.onSurfaceVariant}>Symptoms</Text>
          <Text variant="bodyMd" style={styles.value}>{booking.symptoms}</Text>
        </Card>
      </ScrollView>

      {booking.status === 'CONFIRMED' && (
        <View style={styles.footer}>
          <Button 
            title="Cancel Booking" 
            variant="outline" 
            onPress={() => setCancelModalVisible(true)} 
          />
        </View>
      )}

      {slot && (
        <CancelBookingModal 
          visible={isCancelModalVisible}
          booking={booking}
          slot={slot}
          onClose={() => setCancelModalVisible(false)}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    padding: 16,
  },
  title: {
    marginBottom: 16,
  },
  card: {
    padding: 16,
  },
  value: {
    marginTop: 4,
  },
  divider: {
    marginVertical: 12,
  },
  footer: {
    padding: 16,
  }
});
