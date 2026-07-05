import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { AppHeader } from '../../../../shared/components';
import { CreditCard } from 'lucide-react-native';

export const PaymentMethodsScreen = () => {
  const { colors, typography, spacing } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <AppHeader title="Payment Methods" />
      <View style={styles.content}>
        <CreditCard size={48} color={colors.outline} style={{ marginBottom: spacing.md }} />
        <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodyLg]}>
          No saved payment methods.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
