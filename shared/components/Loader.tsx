import React, { memo } from 'react';
import { ActivityIndicator, ActivityIndicatorProps, View, StyleSheet } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';

export interface LoaderProps extends ActivityIndicatorProps {
  fullScreen?: boolean;
}

export const Loader = memo(({ fullScreen = false, size = 'large', color, style, ...props }: LoaderProps) => {
  const theme = useTheme();
  const indicatorColor = color || theme.colors.primary;

  if (fullScreen) {
    return (
      <View style={[styles.fullScreen, { backgroundColor: theme.colors.background }, style]}>
        <ActivityIndicator size={size} color={indicatorColor} {...props} />
      </View>
    );
  }

  return <ActivityIndicator size={size} color={indicatorColor} style={style} {...props} />;
});

Loader.displayName = 'Loader';

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
