import React, { forwardRef, memo } from 'react';
import { View, TextInput, TextInputProps, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { Text } from './Text';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconPress?: () => void;
}

export const Input = memo(forwardRef<TextInput, InputProps>(({ 
  label, 
  error, 
  leftIcon, 
  rightIcon, 
  onRightIconPress, 
  style, 
  ...props 
}, ref) => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      {!!label && (
        <Text variant="labelSm" color={theme.colors.onSurfaceVariant} style={styles.label}>
          {label}
        </Text>
      )}
      <View style={[
        styles.inputContainer,
        {
          backgroundColor: theme.colors.surface,
          borderColor: error ? theme.colors.error : theme.colors.outlineVariant,
          borderRadius: theme.radius.md,
        },
        style,
      ]}>
        {!!leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
        <TextInput
          ref={ref}
          style={[styles.input, { color: theme.colors.onSurface }]}
          placeholderTextColor={theme.colors.outline}
          {...props}
        />
        {!!rightIcon && (
          <TouchableOpacity 
            activeOpacity={0.7} 
            onPress={onRightIconPress} 
            disabled={!onRightIconPress}
            style={styles.rightIcon}
          >
            {rightIcon}
          </TouchableOpacity>
        )}
      </View>
      {!!error && (
        <Text variant="labelSm" color={theme.colors.error} style={styles.error}>
          {error}
        </Text>
      )}
    </View>
  );
}));

Input.displayName = 'Input';

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    width: '100%',
  },
  label: {
    marginBottom: 4,
    marginLeft: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    minHeight: 48,
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
  },
  leftIcon: {
    marginRight: 8,
  },
  rightIcon: {
    marginLeft: 8,
  },
  error: {
    marginTop: 4,
    marginLeft: 4,
  },
});
