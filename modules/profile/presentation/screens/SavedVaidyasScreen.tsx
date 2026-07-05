import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { AppHeader } from '../../../../shared/components';
import { Briefcase } from 'lucide-react-native';

export const SavedVaidyasScreen = () => {
  const { colors, typography, spacing } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <AppHeader title="Saved Vaidyas" />
      <View style={styles.content}>
        <Briefcase size={48} color={colors.outline} style={{ marginBottom: spacing.md }} />
        <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodyLg]}>
          You haven't saved any Vaidyas yet.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
