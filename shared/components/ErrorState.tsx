import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { Text } from './Text';
import { Button } from './Button';

export interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorState = memo(({ title = 'Something went wrong', message, onRetry }: ErrorStateProps) => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <Text variant="titleLg" color={theme.colors.error} align="center" style={styles.title}>
        {title}
      </Text>
      <Text variant="bodyMd" color={theme.colors.onSurfaceVariant} align="center" style={styles.message}>
        {message}
      </Text>
      {onRetry && (
        <Button 
          title="Try Again" 
          variant="outline" 
          onPress={onRetry} 
          style={styles.button} 
        />
      )}
    </View>
  );
});

ErrorState.displayName = 'ErrorState';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    marginBottom: 8,
  },
  message: {
    marginBottom: 24,
  },
  button: {
    minWidth: 120,
  },
});
