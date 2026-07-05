import React, { memo } from 'react';
import { StyleSheet, Animated } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { Text } from './Text';
import { Button } from './Button';

export interface SnackbarProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  visible: boolean;
}

export const Snackbar = memo(({ message, actionLabel, onAction, visible }: SnackbarProps) => {
  const theme = useTheme();
  
  if (!visible) return null;

  return (
    <Animated.View style={[styles.container, { backgroundColor: theme.colors.onBackground, borderRadius: theme.radius.sm }]}>
      <Text variant="bodyMd" color={theme.colors.background} style={styles.message}>
        {message}
      </Text>
      {!!actionLabel && !!onAction && (
        <Button 
          title={actionLabel} 
          variant="ghost" 
          size="small"
          onPress={onAction} 
        />
      )}
    </Animated.View>
  );
});

Snackbar.displayName = 'Snackbar';

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 6,
    zIndex: 999,
  },
  message: {
    flex: 1,
    marginRight: 8,
  },
});
