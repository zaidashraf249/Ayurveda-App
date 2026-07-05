import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { Text } from './Text';

export interface BadgeProps {
  count?: number;
  maxCount?: number;
  color?: string;
  dotOnly?: boolean;
}

export const Badge = memo(({ count, maxCount = 99, color, dotOnly = false }: BadgeProps) => {
  const theme = useTheme();
  const bgColor = color || theme.colors.error;

  if (dotOnly) {
    return <View style={[styles.dot, { backgroundColor: bgColor }]} />;
  }

  if (count === undefined || count <= 0) return null;

  const displayCount = count > maxCount ? `${maxCount}+` : count.toString();

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Text variant="labelSm" color={theme.colors.onError} style={styles.text}>
        {displayCount}
      </Text>
    </View>
  );
});

Badge.displayName = 'Badge';

const styles = StyleSheet.create({
  container: {
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  text: {
    fontSize: 10,
    lineHeight: 12,
  },
});
