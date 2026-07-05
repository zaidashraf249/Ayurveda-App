import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { AppHeader } from '../../../../shared/components';
import { Shield, Fingerprint, Database } from 'lucide-react-native';

export const PrivacySecurityScreen = () => {
  const { colors, typography, spacing } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <AppHeader title="Privacy & Security" />
      <ScrollView contentContainerStyle={styles.content}>
        <Shield size={48} color={colors.primary} style={{ marginBottom: spacing.md }} />
        <Text style={[{ color: colors.onSurface, marginBottom: spacing.lg, textAlign: 'center' }, typography.variants.titleLg]}>
          Your Data is Secure
        </Text>

        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.outlineVariant }]}>
          <Fingerprint size={24} color={colors.primary} style={{ marginBottom: 8 }} />
          <Text style={[{ color: colors.onSurface, marginBottom: 4 }, typography.variants.titleMd]}>Biometric Authentication</Text>
          <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodyMd]}>
            We support Biometric Authentication to ensure that only you can access your personal health records and upcoming consultations.
          </Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.outlineVariant }]}>
          <Database size={24} color={colors.primary} style={{ marginBottom: 8 }} />
          <Text style={[{ color: colors.onSurface, marginBottom: 4 }, typography.variants.titleMd]}>Secure Local Storage</Text>
          <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodyMd]}>
            As part of our Offline-First architecture, your sensitive data and offline cart items are securely persisted locally on your device.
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
