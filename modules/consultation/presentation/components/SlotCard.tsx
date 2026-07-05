import React, { memo } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from '../../../../shared/components';
import { Slot } from '../../domain';
import { useTheme } from '../../../../shared/theme/ThemeProvider';

interface SlotCardProps {
  slot: Slot;
  selected: boolean;
  onPress: (slot: Slot) => void;
}

export const SlotCard = memo(({ slot, selected, onPress }: SlotCardProps) => {
  const theme = useTheme();

  const formattedTime = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(slot.startTime);

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityState={{ selected }}
      activeOpacity={0.7}
      onPress={() => onPress(slot)}
      style={[
        styles.container,
        {
          borderColor: selected ? theme.colors.primary : theme.colors.outline,
          backgroundColor: selected ? theme.colors.primaryContainer : theme.colors.surface,
          borderRadius: theme.radius.md,
        },
      ]}
    >
      <Text 
        variant="labelMd" 
        color={selected ? theme.colors.onPrimaryContainer : theme.colors.onSurface}
      >
        {formattedTime}
      </Text>
    </TouchableOpacity>
  );
});

SlotCard.displayName = 'SlotCard';

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 4,
    minWidth: 90,
  }
});
