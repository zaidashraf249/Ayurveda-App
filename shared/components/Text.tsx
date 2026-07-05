import React, { memo, forwardRef } from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { typography } from '../theme/typography';

export interface TextProps extends RNTextProps {
  variant?: keyof typeof typography.variants;
  color?: string;
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
}

export const Text = memo(forwardRef<RNText, TextProps>(({ variant = 'bodyMd', color, align = 'left', style, children, ...props }, ref) => {
  const theme = useTheme();
  
  const textStyles = [
    typography.variants[variant],
    {
      color: color || theme.colors.onBackground,
      textAlign: align,
    },
    style,
  ];

  return (
    <RNText ref={ref} style={textStyles} {...props}>
      {children}
    </RNText>
  );
}));

Text.displayName = 'Text';
