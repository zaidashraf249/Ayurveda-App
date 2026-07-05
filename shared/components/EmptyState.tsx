import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { Text } from './Text';
import { Button } from './Button';

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState = memo(({ title, description, icon, actionLabel, onAction }: EmptyStateProps) => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      {icon && <View style={styles.iconContainer}>{icon}</View>}
      <Text variant="titleLg" color={theme.colors.onBackground} align="center" style={styles.title}>
        {title}
      </Text>
      {!!description && (
        <Text variant="bodyMd" color={theme.colors.onSurfaceVariant} align="center" style={styles.description}>
          {description}
        </Text>
      )}
      {!!actionLabel && !!onAction && (
        <Button title={actionLabel} onPress={onAction} style={styles.button} />
      )}
    </View>
  );
});

EmptyState.displayName = 'EmptyState';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  iconContainer: {
    marginBottom: 16,
  },
  title: {
    marginBottom: 8,
  },
  description: {
    marginBottom: 24,
  },
  button: {
    minWidth: 120,
  },
});
