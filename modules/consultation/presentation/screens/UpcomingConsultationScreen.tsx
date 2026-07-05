import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { Text, Loader, ErrorState, EmptyState, Card } from '../../../../shared/components';
import { useUpcomingBookings } from '../../application/hooks/useUpcomingBookings';

export const UpcomingConsultationScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation<any>();
  // Using a mock user id for Phase 3B
  const { data: bookings, isLoading, error, refetch } = useUpcomingBookings('user-1');

  if (isLoading) return <Loader fullScreen />;
  if (error) return <ErrorState message="Could not fetch bookings." onRetry={refetch} />;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text variant="titleLg">Upcoming Consultations</Text>
      </View>

      <View style={{ flex: 1 }}>
        <FlatList
          data={bookings}
          keyExtractor={(item) => item.appointmentId}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<EmptyState title="No upcoming bookings" description="You don't have any scheduled consultations." />}
          renderItem={({ item }) => (
            <Card style={styles.card} onPress={() => navigation.navigate('BookingDetails', { bookingId: item.appointmentId })}>
              <Text variant="headlineMd">Booking ID: {item.appointmentId}</Text>
              <Text variant="bodyMd" color={theme.colors.onSurfaceVariant}>Status: {item.status}</Text>
            </Card>
          )}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
  },
  list: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
    padding: 16,
  }
});
