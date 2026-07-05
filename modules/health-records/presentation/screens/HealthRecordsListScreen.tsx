import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Alert, Modal, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlashList } from '@shopify/flash-list';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { Text, Loader, ErrorState, EmptyState } from '../../../../shared/components';
import { useQuery } from '@tanstack/react-query';
import { dummyJsonClient } from '../../../../core/api/client/apiClient';
import { Plus, FileText, Download, Eye, Pill, Stethoscope, ChevronLeft, X } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export const HealthRecordsListScreen = () => {
  const { colors, typography, spacing, radius } = useTheme();
  const navigation = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  
  const categories = ['All', 'Prescriptions', 'Test Reports', 'Medical History'];

  const { data: records, isLoading, error, refetch } = useQuery({
    queryKey: ['health_records'],
    queryFn: async () => {
      const res = await dummyJsonClient.get('/posts', { params: { limit: 10 } });
      return res.data.posts.map((post: any, index: number) => {
        const types = ['Prescription', 'Test Report', 'Medical History'];
        const type = types[index % 3];
        return {
          id: post.id.toString(),
          title: post.title,
          type: type,
          date: `Oct ${10 + index}, 2023`,
          doctor: index % 2 === 0 ? 'Dr. Anjali Sharma' : 'Dr. Raj Kumar',
        };
      });
    },
  });

  const filteredRecords = React.useMemo(() => {
    if (!records) return [];
    if (selectedCategory === 'All') return records;
    return records.filter((rec: any) => rec.type + 's' === selectedCategory || rec.type === selectedCategory);
  }, [records, selectedCategory]);

  const getIconForType = (type: string) => {
    switch(type) {
      case 'Prescription': return <Pill size={24} color={colors.primary} />;
      case 'Test Report': return <FileText size={24} color="#1976D2" />;
      default: return <Stethoscope size={24} color="#F57C00" />;
    }
  };

  const getIconBgForType = (type: string) => {
    switch(type) {
      case 'Prescription': return '#E8F5E9';
      case 'Test Report': return '#E3F2FD';
      default: return '#FFF3E0';
    }
  };

  const renderRecord = ({ item }: { item: any }) => (
    <View style={[styles.card, { backgroundColor: colors.surface, borderRadius: radius.lg }]}>
      <View style={styles.cardHeader}>
        <View style={[styles.iconContainer, { backgroundColor: getIconBgForType(item.type) }]}>
          {getIconForType(item.type)}
        </View>
        <View style={styles.cardInfo}>
          <Text style={[{ color: colors.onSurface }, typography.variants.titleMd]} numberOfLines={1}>{item.title}</Text>
          <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodySm]}>{item.type} • {item.date}</Text>
          <Text style={[{ color: colors.onSurfaceVariant, marginTop: 4 }, typography.variants.labelSm]}>By {item.doctor}</Text>
        </View>
      </View>
      <View style={[styles.cardFooter, { borderTopColor: colors.outlineVariant, borderTopWidth: 1 }]}>
        <TouchableOpacity style={styles.actionBtn} onPress={() => setSelectedRecord(item)}>
          <Eye size={16} color={colors.primary} style={{ marginRight: 6 }} />
          <Text style={[{ color: colors.primary }, typography.variants.labelMd]}>View</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={() => Alert.alert('Download Document', `Downloading ${item.title} to your device...`)}>
          <Download size={16} color={colors.primary} style={{ marginRight: 6 }} />
          <Text style={[{ color: colors.primary }, typography.variants.labelMd]}>Download</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: '#F7FFF7' }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ChevronLeft size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[{ color: colors.primary, flex: 1, textAlign: 'center' }, typography.variants.titleLg]}>Health Records</Text>
        <TouchableOpacity style={[styles.addBtn, { backgroundColor: colors.primary }]}>
          <Plus size={20} color="#FFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.categoriesContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={categories}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={[
                styles.categoryChip, 
                { 
                  backgroundColor: selectedCategory === item ? colors.primary : '#FFF',
                  borderColor: selectedCategory === item ? colors.primary : colors.outline,
                  borderRadius: 20,
                  borderWidth: 1
                }
              ]}
              onPress={() => setSelectedCategory(item)}
            >
              <Text style={[{ color: selectedCategory === item ? '#FFF' : colors.onSurface }, typography.variants.labelMd]}>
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
          <ErrorState message="Failed to load records." onRetry={refetch} />
        ) : (
          <FlashList
            data={filteredRecords}
            renderItem={renderRecord}
            keyExtractor={(item) => item.id}
            estimatedItemSize={120}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={<EmptyState title="No Records Found" description="Try a different category." />}
          />
        )}
      </View>

      <Modal
        visible={!!selectedRecord}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedRecord(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContainer, { backgroundColor: colors.background, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl }]}>
            <View style={styles.modalHeader}>
              <Text style={[{ color: colors.onSurface }, typography.variants.titleLg]}>Record Details</Text>
              <TouchableOpacity onPress={() => setSelectedRecord(null)} style={styles.closeButton}>
                <X size={24} color={colors.onSurface} />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalScroll}>
              {selectedRecord && (
                <View style={styles.modalContent}>
                  <View style={[styles.iconContainer, { backgroundColor: getIconBgForType(selectedRecord.type), width: 64, height: 64, borderRadius: 16, alignSelf: 'center', marginBottom: 16 }]}>
                    {getIconForType(selectedRecord.type)}
                  </View>
                  <Text style={[{ color: colors.onSurface, textAlign: 'center', marginBottom: 4 }, typography.variants.headlineSm]}>{selectedRecord.title}</Text>
                  <Text style={[{ color: colors.primary, textAlign: 'center', marginBottom: 24, fontWeight: 'bold' }, typography.variants.labelLg]}>{selectedRecord.type}</Text>

                  <View style={styles.detailRow}>
                    <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodyMd]}>Date</Text>
                    <Text style={[{ color: colors.onSurface, fontWeight: 'bold' }, typography.variants.bodyMd]}>{selectedRecord.date}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodyMd]}>Prescribed By</Text>
                    <Text style={[{ color: colors.onSurface, fontWeight: 'bold' }, typography.variants.bodyMd]}>{selectedRecord.doctor}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodyMd]}>Patient</Text>
                    <Text style={[{ color: colors.onSurface, fontWeight: 'bold' }, typography.variants.bodyMd]}>John Doe</Text>
                  </View>
                  
                  <Text style={[{ color: colors.onSurface, marginTop: 24, marginBottom: 8, fontWeight: 'bold' }, typography.variants.titleMd]}>Notes</Text>
                  <Text style={[{ color: colors.onSurfaceVariant, lineHeight: 22 }, typography.variants.bodyMd]}>
                    Patient is advised to take the prescribed medication twice a day after meals. Follow up after 2 weeks. Avoid cold water and junk food.
                  </Text>

                  <TouchableOpacity style={[styles.downloadFullBtn, { backgroundColor: colors.primary, borderRadius: radius.md }]} onPress={() => Alert.alert('Downloading', 'Report downloading to device...')}>
                    <Download size={20} color="#FFF" style={{ marginRight: 8 }} />
                    <Text style={[{ color: '#FFF' }, typography.variants.labelLg]}>Download PDF</Text>
                  </TouchableOpacity>
                </View>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  addBtn: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  categoriesContainer: { marginBottom: 16, marginTop: 8 },
  categoryChip: { paddingHorizontal: 16, paddingVertical: 8, marginRight: 8 },
  listContainer: { flex: 1 },
  listContent: { paddingHorizontal: 16, paddingBottom: 24 },
  card: { padding: 16, marginBottom: 16, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2 },
  cardHeader: { flexDirection: 'row', marginBottom: 16, alignItems: 'center' },
  iconContainer: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  cardInfo: { flex: 1 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 12 },
  actionBtn: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 8 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContainer: { width: '100%', height: '80%', paddingTop: 16 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#EEE' },
  closeButton: { padding: 4 },
  modalScroll: { flex: 1 },
  modalContent: { padding: 24 },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  downloadFullBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, marginTop: 32 }
});
