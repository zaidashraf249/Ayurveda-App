import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { Text, ErrorState } from '../../../../shared/components';
import { useUpcomingBookings } from '../../application/hooks/useUpcomingBookings';
import { Video, MapPin, Calendar, ArrowLeft, Search, FileText, Pill } from 'lucide-react-native';

export const MyAppointmentsScreen = () => {
  const { colors, typography, spacing, radius } = useTheme();
  const navigation = useNavigation<any>();
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  const { data: bookings, isLoading, error, refetch } = useUpcomingBookings('USER001');

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ArrowLeft size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[{ color: colors.primary, marginLeft: spacing.sm }, typography.variants.headlineSm]}>My Appointments</Text>
      </View>
      <TouchableOpacity>
        <Search size={24} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );

  const renderTabs = () => (
    <View style={styles.tabsContainer}>
      <TouchableOpacity 
        style={[styles.tab, activeTab === 'upcoming' && { borderBottomColor: colors.primary, borderBottomWidth: 2 }]}
        onPress={() => setActiveTab('upcoming')}
      >
        <Text style={[{ color: activeTab === 'upcoming' ? colors.primary : colors.outline }, typography.variants.labelLg]}>Upcoming</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={[styles.tab, activeTab === 'past' && { borderBottomColor: colors.primary, borderBottomWidth: 2 }]}
        onPress={() => setActiveTab('past')}
      >
        <Text style={[{ color: activeTab === 'past' ? colors.primary : colors.outline }, typography.variants.labelLg]}>Past</Text>
      </TouchableOpacity>
    </View>
  );

  const renderAppointmentCard = (booking: any, isVideo: boolean = true) => (
    <View key={booking.appointmentId} style={[styles.card, { backgroundColor: colors.surface, borderRadius: radius.lg }]}>
      <View style={styles.cardHeader}>
        <View style={styles.doctorInfo}>
          <Image source={{ uri: booking.doctorImage }} style={styles.avatar} />
          <View style={styles.doctorDetails}>
            <Text style={[{ color: colors.onSurface }, typography.variants.titleMd]}>{booking.doctorName}</Text>
            <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodySm]}>{booking.status}</Text>
          </View>
        </View>
        <View style={[styles.typeBadge, { backgroundColor: isVideo ? '#E8F5E9' : '#FFF3E0' }]}>
          {isVideo ? <Video size={14} color="#2E7D32" /> : <MapPin size={14} color="#E65100" />}
          <Text style={[{ color: isVideo ? '#2E7D32' : '#E65100', marginLeft: 4, fontSize: 10 }]}>{isVideo ? 'Video Call' : 'In-Clinic'}</Text>
        </View>
      </View>

      <View style={[styles.dateTimeContainer, { backgroundColor: '#F5F9F5', borderRadius: radius.sm }]}>
        <Calendar size={16} color={colors.onSurfaceVariant} />
        <View style={styles.dateTimeText}>
          <Text style={[{ color: colors.onSurfaceVariant, fontSize: 10 }]}>DATE & TIME</Text>
          <Text style={[{ color: colors.onSurface }, typography.variants.labelMd]}>{booking.slotDate}, {booking.slotTime}</Text>
        </View>
        {isVideo && activeTab === 'upcoming' && (
          <View style={[styles.liveBadge, { backgroundColor: '#E8F5E9', borderRadius: radius.sm }]}>
            <Text style={[{ color: colors.primary, fontSize: 10, fontWeight: 'bold' }]}>LIVE NOW</Text>
          </View>
        )}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={[styles.actionBtn, { borderColor: colors.outline, borderWidth: 1, borderRadius: radius.md }]}>
          <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.labelMd]}>{activeTab === 'upcoming' ? 'Cancel' : 'Rebook'}</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.primaryActionBtn, { backgroundColor: colors.primary, borderRadius: radius.md }]}
          onPress={() => isVideo && activeTab === 'upcoming' ? navigation.navigate('VideoConsultation') : null}
        >
          {isVideo ? <Video size={16} color="#FFF" style={{marginRight: 8}} /> : <MapPin size={16} color="#FFF" style={{marginRight: 8}} />}
          <Text style={[{ color: '#FFF' }, typography.variants.labelMd]}>{activeTab === 'upcoming' ? 'Join Call' : 'View Details'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderQuickActions = () => (
    <View style={styles.quickActionsContainer}>
      <Text style={[{ color: colors.primary, marginBottom: spacing.sm }, typography.variants.titleMd]}>Quick Actions</Text>
      <View style={styles.quickActionsRow}>
        <TouchableOpacity style={[styles.qaCard, { backgroundColor: '#F0F4F0', borderRadius: radius.md }]}>
          <FileText size={24} color={colors.secondary} />
          <Text style={[{ color: colors.onSurface, marginTop: 8 }, typography.variants.labelSm]}>Medical Records</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.qaCard, { backgroundColor: '#F0F4F0', borderRadius: radius.md, marginLeft: spacing.sm }]}>
          <Pill size={24} color={colors.secondary} />
          <Text style={[{ color: colors.onSurface, marginTop: 8 }, typography.variants.labelSm]}>Prescriptions</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (isLoading) return <View style={[styles.center, { backgroundColor: colors.background }]}><ActivityIndicator size="large" color={colors.primary} /></View>;
  if (error || !bookings) return <View style={[styles.center, { backgroundColor: colors.background }]}><ErrorState message="Failed to load appointments" onRetry={refetch} /></View>;

  const upcomingBookings = bookings.filter((b: any) => b.status === 'PENDING' || b.status === 'CONFIRMED');
  const pastBookings = bookings.filter((b: any) => b.status === 'COMPLETED' || b.status === 'CANCELLED');

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: '#F7FFF7' }]}>
      {renderHeader()}
      {renderTabs()}
      <ScrollView contentContainerStyle={{ padding: spacing.md }}>
        {activeTab === 'upcoming' && upcomingBookings.map((b: any) => renderAppointmentCard(b, true))}
        {activeTab === 'upcoming' && upcomingBookings.length === 0 && <Text style={{textAlign: 'center', marginTop: 20, color: colors.onSurfaceVariant}}>No upcoming appointments.</Text>}
        
        {activeTab === 'past' && pastBookings.map((b: any) => renderAppointmentCard(b, true))}
        {activeTab === 'past' && pastBookings.length === 0 && <Text style={{textAlign: 'center', marginTop: 20, color: colors.onSurfaceVariant}}>No past appointments.</Text>}
        {renderQuickActions()}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  backBtn: { marginRight: 8 },
  tabsContainer: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#E0E0E0', paddingHorizontal: 16 },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  card: { padding: 16, marginBottom: 16, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  doctorInfo: { flexDirection: 'row', flex: 1 },
  avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
  doctorDetails: { flex: 1 },
  typeBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  dateTimeContainer: { flexDirection: 'row', alignItems: 'center', padding: 12, marginBottom: 16 },
  dateTimeText: { marginLeft: 12, flex: 1 },
  liveBadge: { paddingHorizontal: 8, paddingVertical: 4 },
  actions: { flexDirection: 'row', justifyContent: 'space-between' },
  actionBtn: { flex: 1, paddingVertical: 12, alignItems: 'center', marginRight: 8 },
  primaryActionBtn: { flex: 1.5, flexDirection: 'row', paddingVertical: 12, alignItems: 'center', justifyContent: 'center' },
  quickActionsContainer: { marginTop: 16 },
  quickActionsRow: { flexDirection: 'row' },
  qaCard: { flex: 1, padding: 16, alignItems: 'flex-start', justifyContent: 'center' }
});
