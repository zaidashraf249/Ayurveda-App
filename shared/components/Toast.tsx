import React, { memo } from 'react';
import { StyleSheet, Animated } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { Text } from './Text';

export interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  visible: boolean;
}

export const Toast = memo(({ message, type = 'info', visible }: ToastProps) => {
  const theme = useTheme();
  
  if (!visible) return null;

  const getBackgroundColor = () => {
    switch (type) {
      case 'success': return theme.colors.primary;
      case 'error': return theme.colors.error;
      case 'info':
      default:
        return theme.colors.surfaceVariant;
    }
  };

  const getTextColor = () => {
    switch (type) {
      case 'success': return theme.colors.onPrimary;
      case 'error': return theme.colors.onError;
      case 'info':
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  return (
    <Animated.View style={[styles.container, { backgroundColor: getBackgroundColor(), borderRadius: theme.radius.md }]}>
      <Text variant="bodyMd" color={getTextColor()} align="center">
        {message}
      </Text>
    </Animated.View>
  );
});

Toast.displayName = 'Toast';

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
    zIndex: 999,
  },
});
