import React, { memo } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeProvider';
import { Text } from './Text';

export interface AppHeaderProps {
  title?: string;
  leftIcon?: React.ReactNode;
  onLeftPress?: () => void;
  rightIcon?: React.ReactNode;
  onRightPress?: () => void;
}

export const AppHeader = memo(({ title, leftIcon, onLeftPress, rightIcon, onRightPress }: AppHeaderProps) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[
      styles.container, 
      { 
        backgroundColor: theme.colors.surface,
        paddingTop: insets.top,
        borderBottomColor: theme.colors.surfaceVariant,
      }
    ]}>
      <View style={styles.content}>
        <View style={styles.sideElement}>
          {!!leftIcon && (
            <TouchableOpacity onPress={onLeftPress} activeOpacity={0.7} accessibilityRole="button">
              {leftIcon}
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.titleContainer}>
          {!!title && (
            <Text variant="titleLg" color={theme.colors.onSurface} numberOfLines={1} align="center">
              {title}
            </Text>
          )}
        </View>

        <View style={styles.sideElementRight}>
          {!!rightIcon && (
            <TouchableOpacity onPress={onRightPress} activeOpacity={0.7} accessibilityRole="button">
              {rightIcon}
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
});

AppHeader.displayName = 'AppHeader';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderBottomWidth: 1,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    paddingHorizontal: 16,
  },
  sideElement: {
    width: 40,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  sideElementRight: {
    width: 40,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
});
