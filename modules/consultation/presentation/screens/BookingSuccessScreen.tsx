import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { Text } from '../../../../shared/components';
import { Check, Calendar as CalendarIcon, Clock, Video, Home } from 'lucide-react-native';

export const BookingSuccessScreen = () => {
  const { colors, typography, spacing, radius } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  // Dummy doctor data for the success screen
  const doctor = {
    name: 'Dr. Anjali Sharma',
    specialty: 'Ayurvedic Practitioner',
    imageUrl: 'https://i.pravatar.cc/150?img=32',
    date: 'Oct 24, 2023',
    time: '4:30 PM',
    type: 'Video Call'
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: '#E8F5E9' }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.successIconContainer}>
          <View style={styles.successIconOuter}>
            <View style={styles.successIconInner}>
              <Check size={48} color="#FFF" />
            </View>
          </View>
        </View>

        <Text style={[{ color: colors.primary, textAlign: 'center', marginBottom: spacing.md }, typography.variants.displaySm]}>
          Consultation Booked!
        </Text>
        <Text style={[{ color: colors.onSurfaceVariant, textAlign: 'center', marginBottom: spacing.xl }, typography.variants.bodyLg]}>
          Your journey toward holistic wellness continues. We've sent a confirmation to your email.
        </Text>

        <View style={[styles.card, { backgroundColor: '#FFF', borderRadius: radius.xl, padding: spacing.lg }]}>
          <View style={styles.doctorInfo}>
            <Image source={{ uri: doctor.imageUrl }} style={styles.avatar} />
            <View>
              <Text style={[{ color: colors.onSurface }, typography.variants.titleLg]}>{doctor.name}</Text>
              <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodyMd]}>{doctor.specialty}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailRow}>
            <View style={styles.iconContainer}>
              <CalendarIcon size={20} color={colors.onSurfaceVariant} />
            </View>
            <View style={styles.detailText}>
              <Text style={[{ color: colors.onSurfaceVariant, fontSize: 10 }]}>DATE</Text>
              <Text style={[{ color: colors.onSurface }, typography.variants.labelLg]}>{doctor.date}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.iconContainer}>
              <Clock size={20} color={colors.onSurfaceVariant} />
            </View>
            <View style={styles.detailText}>
              <Text style={[{ color: colors.onSurfaceVariant, fontSize: 10 }]}>TIME</Text>
              <Text style={[{ color: colors.onSurface }, typography.variants.labelLg]}>{doctor.time}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.iconContainer}>
              <Video size={20} color={colors.onSurfaceVariant} />
            </View>
            <View style={styles.detailText}>
              <Text style={[{ color: colors.onSurfaceVariant, fontSize: 10 }]}>CONSULTATION TYPE</Text>
              <Text style={[{ color: colors.onSurface }, typography.variants.labelLg]}>{doctor.type}</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.primaryBtn, { backgroundColor: colors.primary, borderRadius: radius.md }]}
          onPress={() => navigation.navigate('HomeTab')}
        >
          <Home size={20} color="#FFF" style={{ marginRight: 8 }} />
          <Text style={[{ color: '#FFF' }, typography.variants.labelLg]}>Back to Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.secondaryBtn, { borderColor: colors.primary, borderRadius: radius.md }]}>
          <CalendarIcon size={20} color={colors.primary} style={{ marginRight: 8 }} />
          <Text style={[{ color: colors.primary }, typography.variants.labelLg]}>Add to Calendar</Text>
        </TouchableOpacity>

        <Text style={[{ textAlign: 'center', marginTop: spacing.xl, color: colors.onSurfaceVariant }, typography.variants.bodySm]}>
          Need to reschedule? <Text style={{ color: colors.primary, fontWeight: 'bold' }}>Contact Support</Text>
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 24, flexGrow: 1, justifyContent: 'center' },
  successIconContainer: { alignItems: 'center', marginBottom: 32 },
  successIconOuter: { width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(46, 125, 50, 0.1)', justifyContent: 'center', alignItems: 'center' },
  successIconInner: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#2E7D32', justifyContent: 'center', alignItems: 'center', shadowColor: '#2E7D32', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 16, elevation: 8 },
  card: { elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, marginBottom: 32 },
  doctorInfo: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  avatar: { width: 56, height: 56, borderRadius: 28, marginRight: 16 },
  divider: { height: 1, backgroundColor: '#F0F0F0', marginBottom: 20 },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  iconContainer: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F5F9F5', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  detailText: { flex: 1 },
  primaryBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, marginBottom: 16 },
  secondaryBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, borderWidth: 1 }
});
