import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';

interface QuickActionCardProps {
  title: string;
  icon: React.ReactNode;
  onPress: () => void;
}

export const QuickActionCard: React.FC<QuickActionCardProps> = ({ title, icon, onPress }) => {
  const { colors, spacing, typography, radius } = useTheme();

  return (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: colors.surface, borderRadius: radius.xl }]} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: '#e3f2e5', borderRadius: 24, marginBottom: spacing.xs }]}>
        {icon}
      </View>
      <Text style={[{ color: colors.onSurface, textAlign: 'center' }, typography.variants.labelMd]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
    height: 120,
  },
  iconContainer: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 24,
  },
});
