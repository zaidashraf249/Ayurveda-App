import React, { memo } from 'react';
import { StyleSheet } from 'react-native';
import { Input, InputProps } from './Input';
import { useTheme } from '../theme/ThemeProvider';

export interface SearchBarProps extends Omit<InputProps, 'label' | 'error' | 'leftIcon' | 'rightIcon'> {
  onClear?: () => void;
}

export const SearchBar = memo(({ value, onChangeText, onClear, ...props }: SearchBarProps) => {
  const theme = useTheme();

  return (
    <Input
      value={value}
      onChangeText={onChangeText}
      placeholder="Search..."
      // leftIcon={<SearchIcon size={20} color={theme.colors.outline} />} // Replace with actual icon
      // rightIcon={value ? <CloseIcon size={20} color={theme.colors.outline} /> : undefined}
      onRightIconPress={onClear}
      style={[styles.searchBar, { borderRadius: theme.radius.full, backgroundColor: theme.colors.surfaceVariant }]}
      {...props}
    />
  );
});

SearchBar.displayName = 'SearchBar';

const styles = StyleSheet.create({
  searchBar: {
    height: 40,
    minHeight: 40,
    borderWidth: 0,
  },
});
