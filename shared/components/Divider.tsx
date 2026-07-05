import React, { memo } from 'react';
import { View, DimensionValue } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  thickness?: number;
  color?: string;
  marginVertical?: number;
  marginHorizontal?: number;
}

export const Divider = memo(({ 
  orientation = 'horizontal', 
  thickness = 1, 
  color, 
  marginVertical = 0, 
  marginHorizontal = 0 
}: DividerProps) => {
  const theme = useTheme();
  
  const style = {
    backgroundColor: color || theme.colors.outlineVariant,
    ...(orientation === 'horizontal' ? {
      height: thickness,
      width: '100%' as DimensionValue,
      marginVertical,
    } : {
      width: thickness,
      height: '100%' as DimensionValue,
      marginHorizontal,
    }),
  };

  return <View style={style} />;
});

Divider.displayName = 'Divider';
