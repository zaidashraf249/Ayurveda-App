import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { Text, Button, Loader, ErrorState, Chip } from '../../../../shared/components';
import { useDoctor } from '../../application/hooks/useDoctor';
import { useAvailableSlots } from '../../application/hooks/useAvailableSlots';
import { useBookConsultation } from '../../application/hooks/useBookConsultation';
import { Star, ShieldCheck, Clock, FileText } from 'lucide-react-native';

export const DoctorDetailsScreen = () => {
  const route = useRoute<any>();
  const doctorId = route?.params?.doctorId || 'DOC001';
  const { colors, typography, spacing, radius } = useTheme();
  const navigation = useNavigation<any>();
  
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<string>('');

  const { data: doctor, isLoading: isDoctorLoading, error: doctorError, refetch: refetchDoctor } = useDoctor(doctorId);
  const { data: slots, isLoading: isSlotsLoading, error: slotsError, refetch: refetchSlots } = useAvailableSlots(doctorId);
  const { mutate: bookConsultation, isPending: isBooking } = useBookConsultation();

  // Set default selected date once slots load
  useEffect(() => {
    if (slots && slots.length > 0 && !selectedDate) {
      // Find the first date from slots (assuming we group them or they are just one day for now)
      // Actually, slots API returns array of slots for a day in our mock
      // Let's just pick the date from today if not set
      const today = new Date().toISOString().split('T')[0];
      setSelectedDate(today);
    }
  }, [slots]);

  if (isDoctorLoading) return <Loader fullScreen />;
  if (doctorError || !doctor) return <ErrorState message="Could not fetch doctor details." onRetry={refetchDoctor} />;

  // Filter slots to show only the ones for selected date (in a real app, slots API would return multiple days)
  // For this mock, `slots` might just be one array of Slot objects from availability.json.
  // We will filter out expired slots.
  const validSlots = (slots || []).filter(s => !s.isExpired);

  const handleBookConsultation = () => {
    if (!selectedSlot) {
      Alert.alert('Select a Slot', 'Please select an available time slot to proceed.');
      return;
    }
    
    // Simulate finding the selected slot
    const slotObj = validSlots.find(s => s.startTime === selectedSlot);
    if (!slotObj?.isAvailable) {
      Alert.alert('Slot Unavailable', 'This slot is already booked. Please select another slot.');
      return;
    }

    bookConsultation(
      {
        patientId: 'USER001',
        doctorId: doctor.id,
        doctorName: `Dr. ${doctor.firstName} ${doctor.lastName}`,
        doctorImage: doctor.profileImage,
        slotDate: selectedDate,
        slotTime: selectedSlot,
        consultationFee: doctor.consultationFee,
        paymentStatus: 'UNPAID'
      },
      {
        onSuccess: () => {
          navigation.navigate('BookingSuccess', { doctorId: doctor.id });
        },
        onError: (err: any) => {
          Alert.alert('Booking Failed', err?.message || 'Someone just booked this slot, or an error occurred. Please try again.');
        }
      }
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: '#F7FFF7' }]}>
      <View style={[styles.headerCard, { backgroundColor: colors.surface }]}>
        <View style={styles.headerTop}>
          <Image source={{ uri: doctor.profileImage }} style={styles.avatar} />
          <View style={styles.headerInfo}>
            <Text style={[{ color: colors.onSurface }, typography.variants.headlineMd]}>Dr. {doctor.firstName} {doctor.lastName}</Text>
            <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodyMd]}>{doctor.specialization}</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <View style={styles.statIcon}><FileText size={16} color={colors.primary} /></View>
            <Text style={[{ color: colors.onSurfaceVariant, fontSize: 10 }]}>Experience</Text>
            <Text style={[{ color: colors.onSurface }, typography.variants.labelMd]}>{doctor.experienceYears} Yrs</Text>
          </View>
          <View style={styles.statBox}>
            <View style={styles.statIcon}><ShieldCheck size={16} color={colors.primary} /></View>
            <Text style={[{ color: colors.onSurfaceVariant, fontSize: 10 }]}>Reviews</Text>
            <Text style={[{ color: colors.onSurface }, typography.variants.labelMd]}>{doctor.reviewsCount}</Text>
          </View>
          <View style={styles.statBox}>
            <View style={styles.statIcon}><Star size={16} color="#FFC107" /></View>
            <Text style={[{ color: colors.onSurfaceVariant, fontSize: 10 }]}>Rating</Text>
            <Text style={[{ color: colors.onSurface }, typography.variants.labelMd]}>{doctor.rating}</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[{ color: colors.onSurface, marginBottom: spacing.md }, typography.variants.titleLg]}>About</Text>
        <Text style={[{ color: colors.onSurfaceVariant, lineHeight: 24 }, typography.variants.bodyMd]}>{doctor.aboutText}</Text>
      </View>

      <View style={styles.section}>
        <Text style={[{ color: colors.onSurface, marginBottom: spacing.md }, typography.variants.titleLg]}>Qualifications</Text>
        <View style={styles.chipRow}>
          {doctor.qualifications.map((q: string) => (
            <View key={q} style={styles.chip}><Chip label={q} /></View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.slotsHeader}>
          <Text style={[{ color: colors.onSurface }, typography.variants.titleLg]}>Available Slots</Text>
        </View>
        
        {isSlotsLoading ? <Loader /> : slotsError ? <ErrorState message="Could not fetch slots" onRetry={refetchSlots} /> : (
          <View style={styles.timeSlotsRow}>
            {validSlots.length === 0 ? <Text style={{ color: colors.onSurfaceVariant }}>No slots available.</Text> : validSlots.map((slot) => {
              const isSelected = selectedSlot === slot.startTime;
              const isAvailable = slot.isAvailable;
              return (
                <TouchableOpacity 
                  key={slot.slotId} 
                  disabled={!isAvailable}
                  style={[
                    styles.timeSlot, 
                    isSelected ? { backgroundColor: '#E8F5E9', borderColor: colors.primary, borderWidth: 1 } : { borderColor: colors.outline, borderWidth: 1 },
                    !isAvailable && { backgroundColor: '#F5F5F5', opacity: 0.5 }
                  ]}
                  onPress={() => setSelectedSlot(slot.startTime)}
                >
                  <Text style={[{ color: isSelected ? colors.primary : (isAvailable ? colors.onSurfaceVariant : colors.outline) }, typography.variants.labelMd]}>{slot.startTime}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </View>

      <View style={[styles.footer, { backgroundColor: '#FFF' }]}>
        <View style={styles.priceContainer}>
          <Text style={[{ color: colors.onSurfaceVariant, fontSize: 10 }]}>Consultation Fee</Text>
          <Text style={[{ color: colors.onSurface }, typography.variants.headlineMd]}>₹{doctor.consultationFee}</Text>
        </View>
        <Button 
          title={isBooking ? "Booking..." : "Book Consultation"} 
          disabled={isBooking}
          onPress={handleBookConsultation} 
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerCard: { padding: 24, borderBottomLeftRadius: 32, borderBottomRightRadius: 32, elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, marginBottom: 16 },
  headerTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  avatar: { width: 80, height: 80, borderRadius: 40, marginRight: 16 },
  headerInfo: { flex: 1 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16 },
  statBox: { alignItems: 'center' },
  statIcon: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#F5F9F5', justifyContent: 'center', alignItems: 'center', marginBottom: 4 },
  section: { paddingHorizontal: 24, paddingBottom: 24 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { marginRight: 8, marginBottom: 8 },
  slotsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  dateScroll: { marginBottom: 16 },
  dateBox: { width: 64, height: 80, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  timeSlotsRow: { flexDirection: 'row', flexWrap: 'wrap' },
  timeSlot: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, marginRight: 12, marginBottom: 12 },
  footer: { padding: 24, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopLeftRadius: 24, borderTopRightRadius: 24, elevation: 16, shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.1, shadowRadius: 12 },
  priceContainer: { flex: 1 }
});
