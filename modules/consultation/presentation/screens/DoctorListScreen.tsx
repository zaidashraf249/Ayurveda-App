import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { SearchBar, Loader, ErrorState, EmptyState, Text, Button } from '../../../../shared/components';
import { useDoctors } from '../../application/hooks/useDoctors';
import { Star, MessageCircle, Video } from 'lucide-react-native';

export const DoctorListScreen = () => {
  const { colors, typography, spacing, radius } = useTheme();
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>('All');
  
  const { data: doctors, isLoading, error, refetch } = useDoctors();

  const specialties = ['All', 'Hair Care', 'Skin Care', 'Mental Health', 'Women Health'];

  const filteredDoctors = React.useMemo(() => {
    if (!doctors) return [];
    return doctors.filter((doc: any) => {
      if (!doc || !doc.firstName || !doc.lastName || !doc.specialization) return false;
      const query = searchQuery.toLowerCase();
      const matchesSearch = doc.firstName.toLowerCase().includes(query) || 
                            doc.lastName.toLowerCase().includes(query) ||
                            doc.specialization.toLowerCase().includes(query);
      const matchesSpecialty = selectedSpecialty === 'All' || doc.specialization === selectedSpecialty;
      return matchesSearch && matchesSpecialty;
    });
  }, [doctors, searchQuery, selectedSpecialty]);

  const renderDoctor = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: colors.surface, borderRadius: radius.lg }]}
      onPress={() => navigation.navigate('DoctorDetails', { doctorId: item.id })}
    >
      <View style={styles.cardHeader}>
        <Image source={{ uri: item.profileImage }} style={styles.avatar} />
        <View style={styles.doctorInfo}>
          <View style={styles.nameRow}>
            <Text style={[{ color: colors.onSurface, flex: 1 }, typography.variants.titleMd]} numberOfLines={1}>Dr. {item.firstName} {item.lastName}</Text>
            <View style={styles.ratingBadge}>
              <Star size={12} color="#FFC107" fill="#FFC107" />
              <Text style={[{ color: colors.onSurface, marginLeft: 4, fontWeight: 'bold' }, typography.variants.labelSm]}>{item.rating}</Text>
            </View>
          </View>
          <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodySm]}>{item.specialization}</Text>
          <Text style={[{ color: colors.onSurfaceVariant, marginTop: 4 }, typography.variants.labelSm]}>{item.experienceYears} Years Exp.</Text>
        </View>
      </View>

      <View style={styles.cardSlotsContainer}>
        <Text style={[{ color: colors.onSurfaceVariant, marginBottom: 8, fontSize: 12 }]}>Next Available Slots</Text>
        <View style={styles.slotChipRow}>
          {item.slots?.slice(0, 3).map((slot: string, index: number) => (
            <View key={index} style={[styles.slotChip, { borderColor: colors.outline }]}>
              <Text style={[{ color: colors.primary }, typography.variants.labelSm]}>{slot}</Text>
            </View>
          ))}
          {(item.slots?.length || 0) > 3 && (
            <View style={[styles.slotChip, { borderColor: colors.outline, backgroundColor: '#F5F5F5' }]}>
              <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.labelSm]}>+{(item.slots?.length || 0) - 3} more</Text>
            </View>
          )}
        </View>
      </View>

      <View style={[styles.cardFooter, { borderTopColor: colors.outlineVariant, borderTopWidth: 1 }]}>
        <View style={styles.feeContainer}>
          <Text style={[{ color: colors.onSurfaceVariant, fontSize: 10 }]}>Consultation Fee</Text>
          <Text style={[{ color: colors.onSurface }, typography.variants.titleMd]}>₹{item.consultationFee}</Text>
        </View>
        <TouchableOpacity 
          style={[styles.bookBtn, { backgroundColor: colors.primary, borderRadius: radius.md }]}
          onPress={() => navigation.navigate('DoctorDetails', { doctorId: item.id })}
        >
          <Text style={[{ color: '#FFF' }, typography.variants.labelMd]}>Book Consultation</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: '#F7FFF7' }]}>
      <View style={styles.header}>
        <Text style={[{ color: colors.primary, textAlign: 'center', marginBottom: spacing.md }, typography.variants.headlineSm]}>Find a Vaidya</Text>
        <SearchBar 
          value={searchQuery} 
          onChangeText={setSearchQuery} 
          placeholder="Search doctors, specialties..."
          onClear={() => setSearchQuery('')}
        />
      </View>

      <View style={styles.specialtiesContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={specialties}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={[
                styles.specialtyChip, 
                { 
                  backgroundColor: selectedSpecialty === item ? colors.primary : '#FFF',
                  borderColor: selectedSpecialty === item ? colors.primary : colors.outline,
                  borderRadius: 20,
                  borderWidth: 1
                }
              ]}
              onPress={() => setSelectedSpecialty(item)}
            >
              <Text style={[{ color: selectedSpecialty === item ? '#FFF' : colors.onSurface }, typography.variants.labelMd]}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        />
      </View>

      <View style={styles.listContainer}>
        {isLoading ? (
          <Loader fullScreen />
        ) : error ? (
          <ErrorState message="Failed to load doctors." onRetry={refetch} />
        ) : (
          <FlashList
            data={filteredDoctors}
            renderItem={renderDoctor}
            keyExtractor={(item) => item.id}
            estimatedItemSize={250}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={<EmptyState title="No Doctors Found" description="Try adjusting your search filters." />}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 16, paddingBottom: 8 },
  specialtiesContainer: { marginBottom: 16 },
  specialtyChip: { paddingHorizontal: 16, paddingVertical: 8, marginRight: 8 },
  listContainer: { flex: 1 },
  listContent: { paddingHorizontal: 16, paddingBottom: 24 },
  card: { padding: 16, marginBottom: 16, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2 },
  cardHeader: { flexDirection: 'row', marginBottom: 16 },
  avatar: { width: 64, height: 64, borderRadius: 32, marginRight: 16 },
  doctorInfo: { flex: 1 },
  nameRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  ratingBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF9E6', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12 },
  cardSlotsContainer: { marginBottom: 16 },
  slotChipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  slotChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, borderWidth: 1, marginRight: 8, marginBottom: 8 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16 },
  feeContainer: { flex: 1 },
  bookBtn: { paddingHorizontal: 20, paddingVertical: 10 }
});
