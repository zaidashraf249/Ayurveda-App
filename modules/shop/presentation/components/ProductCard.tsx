import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { Text } from '../../../../shared/components';
import { Product } from '../../domain/models/Product';
import { Star, Plus } from 'lucide-react-native';

interface ProductCardProps {
  product: Product;
  onPress: (id: number) => void;
  onAddToCart?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onPress, onAddToCart }) => {
  const { colors, typography, radius } = useTheme();

  console.log('Rendering Product:', product.title, product.thumbnail);

  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: colors.surface, borderRadius: radius.lg }]} onPress={() => onPress(product.id)}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
      <View style={styles.content}>
        <View style={styles.ratingRow}>
          <Star size={12} color="#FFC107" fill="#FFC107" />
          <Text style={[{ color: colors.onSurfaceVariant, marginLeft: 4 }, typography.variants.labelSm]}>{product.rating}</Text>
        </View>
        <Text style={[{ color: colors.onSurface, marginTop: 4 }, typography.variants.titleSm]} numberOfLines={2}>
          {product.title}
        </Text>
        <View style={styles.footer}>
          <View>
            <Text style={[{ color: colors.onSurface }, typography.variants.titleMd]}>
              ₹{product.price}
            </Text>
            {product.discountPercentage > 0 && (
              <Text style={[{ color: colors.outline, textDecorationLine: 'line-through' }, typography.variants.labelSm]}>
                ₹{Math.round(product.price / (1 - product.discountPercentage / 100))}
              </Text>
            )}
          </View>
          {onAddToCart && (
            <TouchableOpacity 
              style={[styles.addBtn, { backgroundColor: colors.primary, borderRadius: radius.sm }]} 
              onPress={() => onAddToCart(product)}
            >
              <Plus size={16} color="#FFF" />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 120,
    backgroundColor: '#F5F5F5',
  },
  content: {
    padding: 12,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 8,
  },
  addBtn: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
