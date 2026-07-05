import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { AppHeader } from '../../../../shared/components';
import { Info, Stethoscope, ShoppingBag, Activity } from 'lucide-react-native';

export const AboutAmrutamScreen = () => {
  const { colors, typography, spacing } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <AppHeader title="About Amrutam" />
      <ScrollView contentContainerStyle={styles.content}>
        <Info size={48} color={colors.primary} style={{ marginBottom: spacing.md }} />
        <Text style={[{ color: colors.onSurface, marginBottom: spacing.sm, textAlign: 'center' }, typography.variants.titleLg]}>
          Amrutam Ayurvedic Super App
        </Text>
        <Text style={[{ color: colors.onSurfaceVariant, marginBottom: spacing.xl, textAlign: 'center' }, typography.variants.bodyMd]}>
          A production-ready Ayurvedic Super App consisting of three independent modules designed for scalability and performance.
        </Text>

        <View style={styles.moduleRow}>
          <Stethoscope size={24} color={colors.primary} style={{ marginRight: 16 }} />
          <View style={{ flex: 1 }}>
            <Text style={[{ color: colors.onSurface }, typography.variants.titleMd]}>Consultations</Text>
            <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodySm]}>Doctor listing, slots, search, and booking flow.</Text>
          </View>
        </View>

        <View style={styles.moduleRow}>
          <ShoppingBag size={24} color={colors.primary} style={{ marginRight: 16 }} />
          <View style={{ flex: 1 }}>
            <Text style={[{ color: colors.onSurface }, typography.variants.titleMd]}>Shop</Text>
            <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodySm]}>Mini ecommerce with cart, infinite scroll, and wishlist.</Text>
          </View>
        </View>

        <View style={styles.moduleRow}>
          <Activity size={24} color={colors.primary} style={{ marginRight: 16 }} />
          <View style={{ flex: 1 }}>
            <Text style={[{ color: colors.onSurface }, typography.variants.titleMd]}>Health Records</Text>
            <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodySm]}>Patient timeline grouping lab reports, prescriptions, and more.</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 24, alignItems: 'center' },
  moduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  }
});
