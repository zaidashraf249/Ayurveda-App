import React, { memo } from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { Text } from './Text';

export interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: React.ReactNode;
}

export const Chip = memo(({ label, selected = false, onPress, icon }: ChipProps) => {
  const theme = useTheme();

  const containerStyle = [
    styles.container,
    {
      backgroundColor: selected ? theme.colors.primaryContainer : theme.colors.surface,
      borderColor: selected ? theme.colors.primaryContainer : theme.colors.outlineVariant,
      borderRadius: theme.radius.full,
    }
  ];

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      disabled={!onPress}
      style={containerStyle}
      accessibilityRole="button"
      accessibilityState={{ selected }}
    >
      {icon && <View style={styles.icon}>{icon}</View>}
      <Text 
        variant="labelMd" 
        color={selected ? theme.colors.onPrimaryContainer : theme.colors.onSurface}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
});

Chip.displayName = 'Chip';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  icon: {
    marginRight: 6,
  },
});
