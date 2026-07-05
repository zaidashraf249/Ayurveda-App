import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';

interface FeaturedProductCardProps {
  title: string;
  category: string;
  price: string;
  imageUrl: string;
  onAddPress: () => void;
  onPress?: () => void;
}

export const FeaturedProductCard: React.FC<FeaturedProductCardProps> = ({
  title,
  category,
  price,
  imageUrl,
  onAddPress,
  onPress,
}) => {
  const { colors, spacing, typography, radius } = useTheme();

  return (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: colors.surfaceVariant, borderRadius: radius.xl, marginRight: spacing.sm }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={[styles.imageContainer, { backgroundColor: '#e8ece6', borderRadius: radius.md, margin: spacing.xs }]}>
        <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
        <TouchableOpacity 
          style={[styles.addButton, { backgroundColor: colors.primary }]}
          onPress={onAddPress}
        >
          <Text style={[styles.addButtonText, { color: colors.onPrimary }]}>+</Text>
        </TouchableOpacity>
      </View>
      <View style={[styles.contentContainer, { padding: spacing.sm, paddingTop: 0 }]}>
        <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.labelSm]}>{category}</Text>
        <Text style={[{ color: colors.onSurface, marginTop: 4 }, typography.variants.labelMd]} numberOfLines={1}>{title}</Text>
        <Text style={[{ color: colors.primary, marginTop: 8 }, typography.variants.titleLg]}>{price}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 200,
    overflow: 'hidden',
    paddingBottom: 4,
  },
  imageContainer: {
    height: 140,
    position: 'relative',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  addButton: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  addButtonText: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 24,
  },
  contentContainer: {
  },
});
