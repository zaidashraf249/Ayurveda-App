import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { AppHeader } from '../../../../shared/components';
import { ShoppingBag } from 'lucide-react-native';

export const MyOrdersScreen = () => {
  const { colors, typography, spacing } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <AppHeader title="My Orders" />
      <View style={styles.content}>
        <ShoppingBag size={48} color={colors.outline} style={{ marginBottom: spacing.md }} />
        <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodyLg]}>
          You have no recent orders.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
