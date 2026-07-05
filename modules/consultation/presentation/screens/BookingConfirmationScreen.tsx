import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { Text, Button, Card, Input } from '../../../../shared/components';
import { useBookConsultation } from '../../application/hooks/useBookConsultation';
import { Slot } from '../../domain';

export const BookingConfirmationScreen = ({ route }: any) => {
  const theme = useTheme();
  const slot: Slot = route?.params?.slot; // Assuming slot is passed
  const doctorId = route?.params?.doctorId || 'doc-1';
  const [symptoms, setSymptoms] = useState('');
  const navigation = useNavigation<any>();
  
  const { mutate: bookConsultation, isPending } = useBookConsultation();

  const handleBook = () => {
    bookConsultation({
      userId: 'user-1', // Mock user
      doctorId,
      slot,
      amountPaid: 500, // Mock amount
      symptoms,
    }, {
      onSuccess: (booking) => {
        navigation.navigate('BookingSuccess', { bookingId: booking.id });
      }
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text variant="headlineMd" style={styles.title}>Confirm Booking</Text>
        
        <Card style={styles.card}>
          <Text variant="headlineMd">Appointment Details</Text>
          {slot && (
            <Text variant="bodyMd" style={styles.detailText}>
              Date: {slot.startTime.toDateString()}{'\n'}
              Time: {slot.startTime.toLocaleTimeString()}
            </Text>
          )}
        </Card>

        <Input 
          label="Symptoms (Optional)" 
          placeholder="Briefly describe your symptoms"
          value={symptoms}
          onChangeText={setSymptoms}
          multiline
        />
      </ScrollView>

      <View style={styles.footer}>
        <Button 
          title="Confirm & Pay" 
          loading={isPending}
          onPress={handleBook} 
        />
      </View>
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
    marginBottom: 24,
    padding: 16,
  },
  detailText: {
    marginTop: 8,
    lineHeight: 24,
  },
  footer: {
    padding: 16,
  }
});
