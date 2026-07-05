import React, { memo, forwardRef } from 'react';
import { TouchableOpacity, TouchableOpacityProps, StyleSheet, ActivityIndicator, View } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { Text } from './Text';

export interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = memo(forwardRef<View, ButtonProps>(({ 
  title, 
  variant = 'primary', 
  size = 'medium', 
  loading = false, 
  disabled, 
  leftIcon,
  rightIcon,
  style, 
  ...props 
}, ref) => {
  const theme = useTheme();
  const isDisabled = disabled || loading;

  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return {
          backgroundColor: theme.colors.secondaryContainer,
          borderColor: 'transparent',
          color: theme.colors.onSecondaryContainer,
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          borderColor: theme.colors.outline,
          borderWidth: 1,
          color: theme.colors.primary,
        };
      case 'ghost':
        return {
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          color: theme.colors.primary,
        };
      case 'primary':
      default:
        return {
          backgroundColor: theme.colors.primary,
          borderColor: 'transparent',
          color: theme.colors.onPrimary,
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return { paddingVertical: theme.spacing.xs, paddingHorizontal: theme.spacing.sm, height: 32 };
      case 'large':
        return { paddingVertical: theme.spacing.md, paddingHorizontal: theme.spacing.lg, height: 56 };
      case 'medium':
      default:
        return { paddingVertical: theme.spacing.sm, paddingHorizontal: theme.spacing.md, height: 48 };
    }
  };

  const variantStyle = getVariantStyles();
  const sizeStyle = getSizeStyles();

  return (
    <TouchableOpacity
      ref={ref}
      activeOpacity={0.7}
      disabled={isDisabled}
      // eslint-disable-next-line react-native/no-inline-styles
      style={[
        styles.container,
        {
          backgroundColor: variantStyle.backgroundColor,
          borderColor: variantStyle.borderColor,
          borderWidth: variantStyle.borderWidth || 0,
          borderRadius: theme.radius.full,
          opacity: isDisabled ? 0.6 : 1,
        },
        sizeStyle,
        style,
      ]}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variantStyle.color} />
      ) : (
        <View style={styles.content}>
          {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
          <Text variant="labelMd" color={variantStyle.color} align="center">
            {title}
          </Text>
          {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
        </View>
      )}
    </TouchableOpacity>
  );
}));

Button.displayName = 'Button';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftIcon: {
    marginRight: 8,
  },
  rightIcon: {
    marginLeft: 8,
  },
});
