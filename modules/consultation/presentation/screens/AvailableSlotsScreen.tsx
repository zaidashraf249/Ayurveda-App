import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { Text, Button, Loader, ErrorState, EmptyState } from '../../../../shared/components';
import { useAvailableSlots } from '../../application/hooks/useAvailableSlots';
import { SlotCard } from '../components/SlotCard';
import { Slot } from '../../domain';

export const AvailableSlotsScreen = ({ route }: any) => {
  const doctorId = route?.params?.doctorId || 'doc-1';
  const theme = useTheme();
  const navigation = useNavigation<any>();
  const { data: slots, isLoading, error, refetch } = useAvailableSlots(doctorId);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);

  if (isLoading) return <Loader fullScreen />;
  if (error || !slots) return <ErrorState message="Could not fetch slots." onRetry={refetch} />;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text variant="titleLg">Available Slots</Text>
      </View>

      <View style={{ flex: 1 }}>
        <FlatList
          data={slots}
          keyExtractor={(item) => item.id}
          numColumns={3}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<EmptyState title="No slots available" description="This doctor has no available slots at the moment." />}
          renderItem={({ item }) => (
            <SlotCard 
              slot={item} 
              selected={selectedSlot?.id === item.id} 
              onPress={setSelectedSlot} 
            />
          )}
        />
      </View>

      <View style={styles.footer}>
        <Button 
          title="Proceed to Book" 
          disabled={!selectedSlot} 
          onPress={() => {
            if (selectedSlot) {
              navigation.navigate('BookingConfirmation', { doctorId, slot: selectedSlot });
            }
          }} 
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
    paddingHorizontal: 12,
  },
  footer: {
    padding: 16,
  }
});
