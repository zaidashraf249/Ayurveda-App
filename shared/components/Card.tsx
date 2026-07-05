import React, { memo, forwardRef } from 'react';
import { View, ViewProps, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';

export interface CardProps extends ViewProps {
  elevated?: boolean;
  outlined?: boolean;
  onPress?: () => void;
  activeOpacity?: number;
}

export const Card = memo(forwardRef<View, CardProps>(({ elevated = true, outlined = false, onPress, activeOpacity = 0.8, style, children, ...props }, ref) => {
  const theme = useTheme();

  const cardStyle = [
    styles.card,
    {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.md,
    },
    elevated && { elevation: theme.elevation.level1 },
    outlined && {
      borderWidth: 1,
      borderColor: theme.colors.outlineVariant,
    },
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity ref={ref} activeOpacity={activeOpacity} onPress={onPress} style={cardStyle} {...(props as any)}>
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View ref={ref} style={cardStyle} {...props}>
      {children}
    </View>
  );
}));

Card.displayName = 'Card';

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
  },
});
