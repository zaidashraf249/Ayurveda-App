import React, { memo } from 'react';
import { View, StyleSheet, Image, ImageSourcePropType } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { Text } from './Text';

export interface AvatarProps {
  source?: ImageSourcePropType;
  initials?: string;
  size?: number;
}

export const Avatar = memo(({ source, initials, size = 40 }: AvatarProps) => {
  const theme = useTheme();
  
  const containerStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: theme.colors.primaryContainer,
  };

  if (source) {
    return <Image source={source} style={[styles.container, containerStyle]} accessibilityRole="image" />;
  }

  return (
    <View style={[styles.container, containerStyle]}>
      <Text variant="titleLg" color={theme.colors.onPrimaryContainer}>
        {initials ? initials.substring(0, 2).toUpperCase() : '?'}
      </Text>
    </View>
  );
});

Avatar.displayName = 'Avatar';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
});
