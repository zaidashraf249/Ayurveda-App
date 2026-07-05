import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Image, Dimensions, TouchableOpacity } from 'react-native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { Text, Button, Loader, ErrorState, Divider, Chip } from '../../../../shared/components';
import { useProductDetails } from '../../application/hooks/useProductDetails';
import { useCartStore } from '../../application/store/cartStore';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft, ShoppingCart, Star, Minus, Plus, Heart } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export const ProductDetailsScreen = ({ route }: any) => {
  const productId = route?.params?.productId;
  const navigation = useNavigation<any>();
  const { colors, typography, spacing, radius } = useTheme();
  const addToCart = useCartStore((state) => state.addToCart);
  
  const { data: product, isLoading, error, refetch } = useProductDetails(productId);
  
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  if (isLoading) return <Loader fullScreen />;
  if (error || !product) return <ErrorState message="Could not fetch product details." onRetry={refetch} />;

  const originalPrice = Math.round(product.price / (1 - product.discountPercentage / 100));

  const handleScroll = (event: any) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    const index = event.nativeEvent.contentOffset.x / slideSize;
    setActiveImageIndex(Math.round(index));
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Carousel Area */}
        <View style={styles.imageContainer}>
          <ScrollView 
            horizontal 
            pagingEnabled 
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
          >
            {product.images.map((img, index) => (
              <Image key={index} source={{ uri: img }} style={styles.image} resizeMode="cover" />
            ))}
          </ScrollView>
          
          {/* Header Overlay */}
          <SafeAreaView style={styles.headerOverlay} edges={['top']}>
            <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
              <ChevronLeft size={24} color={colors.onSurface} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} onPress={() => setIsWishlisted(!isWishlisted)}>
              <Heart size={24} color={isWishlisted ? colors.error : colors.onSurface} fill={isWishlisted ? colors.error : 'transparent'} />
            </TouchableOpacity>
          </SafeAreaView>

          {/* Pagination Dots */}
          <View style={styles.paginationRow}>
            {product.images.map((_, index) => (
              <View 
                key={index} 
                style={[
                  styles.dot, 
                  { backgroundColor: activeImageIndex === index ? colors.primary : '#D9D9D9' },
                  activeImageIndex === index && { width: 16 }
                ]} 
              />
            ))}
          </View>
        </View>
        
        {/* Content Details */}
        <View style={styles.content}>
          <View style={styles.headerInfo}>
            <Text style={[{ color: colors.onSurfaceVariant, textTransform: 'uppercase', marginBottom: 4 }, typography.variants.labelSm]}>
              {product.brand}
            </Text>
            <Text style={[{ color: colors.onSurface, marginBottom: 8 }, typography.variants.headlineSm]}>
              {product.title}
            </Text>
            
            {/* Rating */}
            <View style={styles.ratingRow}>
              <View style={[styles.ratingBadge, { backgroundColor: '#FFF8E1' }]}>
                <Star size={14} color="#FFC107" fill="#FFC107" />
                <Text style={{ marginLeft: 4, fontWeight: 'bold', fontSize: 12, color: '#333' }}>
                  {product.rating}
                </Text>
              </View>
              <Text style={{ marginLeft: 8, fontSize: 12, color: colors.onSurfaceVariant }}>
                (124 Reviews)
              </Text>
            </View>
          </View>

          {/* Pricing */}
          <View style={styles.priceRow}>
            <Text style={[{ color: colors.primary }, typography.variants.headlineMd]}>
              ₹{product.price}
            </Text>
            {product.discountPercentage > 0 ? (
              <>
                <Text style={[{ color: colors.outline, textDecorationLine: 'line-through' }, typography.variants.titleMd]}>
                  ₹{originalPrice}
                </Text>
                <View style={[styles.discountTag, { backgroundColor: '#E8F5E9' }]}>
                  <Text style={{ color: colors.primary, fontSize: 10, fontWeight: 'bold' }}>
                    {product.discountPercentage}% OFF
                  </Text>
                </View>
              </>
            ) : null}
          </View>

          <Divider thickness={1} style={{ marginVertical: spacing.lg }} />

          {/* Description Section */}
          <View style={styles.section}>
            <Text style={[{ color: colors.onSurface, marginBottom: spacing.sm }, typography.variants.titleMd]}>
              About Product
            </Text>
            <Text style={[{ color: colors.onSurfaceVariant, lineHeight: 22 }, typography.variants.bodyMd]}>
              {product.description} This Ayurvedic formulation helps in maintaining daily wellness and vitality. It is made from authentic herbs sourced directly from organic farms.
            </Text>
          </View>

          {/* Details Section */}
          <View style={styles.section}>
            <Text style={[{ color: colors.onSurface, marginBottom: spacing.sm }, typography.variants.titleMd]}>
              Key Details
            </Text>
            <View style={styles.detailRow}>
              <Text style={[{ color: colors.outline, width: 100 }, typography.variants.bodyMd]}>Category</Text>
              <Text style={[{ color: colors.onSurface, textTransform: 'capitalize' }, typography.variants.bodyMd]}>{product.category}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={[{ color: colors.outline, width: 100 }, typography.variants.bodyMd]}>Availability</Text>
              <Text style={[{ color: product.stock > 10 ? '#388E3C' : colors.error }, typography.variants.bodyMd]}>
                {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={[{ color: colors.outline, width: 100 }, typography.variants.bodyMd]}>Seller</Text>
              <Text style={[{ color: colors.onSurface }, typography.variants.bodyMd]}>{product.brand} Official</Text>
            </View>
          </View>

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* Sticky Bottom Bar */}
      <View style={[styles.stickyFooter, { backgroundColor: colors.surface, borderTopColor: colors.surfaceVariant }]}>
        {/* Quantity Selector */}
        <View style={styles.quantityContainer}>
          <TouchableOpacity 
            style={[styles.qtyBtn, { backgroundColor: '#F5F5F5' }]} 
            onPress={() => setQuantity(Math.max(1, quantity - 1))}
          >
            <Minus size={16} color={colors.onSurface} />
          </TouchableOpacity>
          <Text style={{ fontSize: 16, fontWeight: 'bold', width: 30, textAlign: 'center' }}>{quantity}</Text>
          <TouchableOpacity 
            style={[styles.qtyBtn, { backgroundColor: '#F5F5F5' }]} 
            onPress={() => setQuantity(Math.min(product.stock, quantity + 1))}
          >
            <Plus size={16} color={colors.onSurface} />
          </TouchableOpacity>
        </View>

        {/* Add to Cart Button */}
        <TouchableOpacity 
          style={[styles.addToCartBtn, { backgroundColor: colors.primary }]}
          onPress={() => {
            addToCart(product, quantity);
            navigation.navigate('Cart');
          }}
        >
          <ShoppingCart size={20} color="#FFF" style={{ marginRight: 8 }} />
          <Text style={{ color: '#FFF', fontSize: 16, fontWeight: 'bold' }}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageContainer: {
    width: width,
    height: width,
    backgroundColor: '#F5F5F5',
  },
  image: {
    width: width,
    height: width,
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  paginationRow: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  content: {
    padding: 16,
    paddingTop: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
    backgroundColor: '#FFF',
  },
  headerInfo: {
    marginBottom: 16,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  discountTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  section: {
    marginBottom: 24,
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  stickyFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: 16,
    paddingBottom: 24,
    borderTopWidth: 1,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  qtyBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addToCartBtn: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  }
});
