import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { AppHeader } from '../../../../shared/components';
import { FileText } from 'lucide-react-native';

export const MedicalProfileScreen = () => {
  const { colors, typography, spacing } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <AppHeader title="Medical Profile" />
      <View style={styles.content}>
        <FileText size={48} color={colors.outline} style={{ marginBottom: spacing.md }} />
        <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodyLg]}>
          Your medical profile is up to date.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
