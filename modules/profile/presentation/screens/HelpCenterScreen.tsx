import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { AppHeader } from '../../../../shared/components';
import { HelpCircle, WifiOff, AlertTriangle } from 'lucide-react-native';

export const HelpCenterScreen = () => {
  const { colors, typography, spacing } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <AppHeader title="Help Center" />
      <ScrollView contentContainerStyle={styles.content}>
        <HelpCircle size={48} color={colors.primary} style={{ marginBottom: spacing.md }} />
        <Text style={[{ color: colors.onSurface, marginBottom: spacing.lg, textAlign: 'center' }, typography.variants.titleLg]}>
          How can we help you today?
        </Text>
        
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.outlineVariant }]}>
          <WifiOff size={24} color={colors.primary} style={{ marginBottom: 8 }} />
          <Text style={[{ color: colors.onSurface, marginBottom: 4 }, typography.variants.titleMd]}>Offline Support</Text>
          <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodyMd]}>
            Having network issues? Our app is Offline-First. Your cached API responses, offline cart, and queued bookings will automatically sync once internet returns!
          </Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.outlineVariant }]}>
          <AlertTriangle size={24} color={colors.error} style={{ marginBottom: 8 }} />
          <Text style={[{ color: colors.onSurface, marginBottom: 4 }, typography.variants.titleMd]}>App Reliability</Text>
          <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodyMd]}>
            If you experience slow networks, API timeouts, or random failures, our Error Boundaries and Crash Reporting will ensure a graceful recovery.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 24, alignItems: 'center' },
  card: {
    width: '100%',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  }
});
