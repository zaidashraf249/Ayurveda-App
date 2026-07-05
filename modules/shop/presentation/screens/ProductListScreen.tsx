import React, { useState, useCallback } from 'react';
import { View, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { Text, SearchBar, Loader, ErrorState, EmptyState } from '../../../../shared/components';
import { useProducts } from '../../application/hooks/useProducts';
import categoriesMock from '../../../../assets/mock/categories.json';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../../domain/models/Product';
import { useCartStore } from '../../application/store/cartStore';
import { ShoppingCart, SlidersHorizontal, ChevronLeft, ArrowDownUp, Leaf, Droplet, Pill, Sparkles } from 'lucide-react-native';

export const ProductListScreen = () => {
  const { colors, typography, spacing, radius } = useTheme();
  const navigation = useNavigation<any>();
  const cartItems = useCartStore((state) => state.items);
  const addToCart = useCartStore((state) => state.addToCart);

  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();

  const categories = categoriesMock;

  const {
    data,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    error,
    refetch
  } = useProducts(selectedCategory, debouncedQuery);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setTimeout(() => setDebouncedQuery(query), 500);
  };

  const handleProductPress = useCallback((id: number) => {
    navigation.navigate('ProductDetails', { productId: id });
  }, [navigation]);

  const renderProduct = useCallback(({ item }: { item: Product }) => (
    <ProductCard
      product={item}
      onPress={handleProductPress}
      onAddToCart={() => addToCart(item, 1)}
    />
  ), [handleProductPress, addToCart]);

  const products = data?.pages.flatMap(page => page.data) || [];

  const ListHeader = () => (
    <View style={{ marginBottom: 16 }}>
      {/* Search Bar */}
      <View style={{ paddingHorizontal: 16, marginBottom: 16 }}>
        <SearchBar
          value={searchQuery}
          onChangeText={handleSearch}
          placeholder="Search products..."
        />
      </View>

      {/* Discover & Filters Row */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginBottom: 16 }}>
        <Text style={[{ color: colors.primary }, typography.variants.titleLg]}>Discover</Text>
        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity
            style={[styles.smallBtn, { backgroundColor: '#E8F5E9', marginRight: 8 }]}
            onPress={() => alert('Filter options coming soon!')}
          >
            <SlidersHorizontal size={14} color={colors.primary} style={{ marginRight: 4 }} />
            <Text style={{ color: colors.primary, fontSize: 12, fontWeight: 'bold' }}>Filter</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.smallBtn, { backgroundColor: '#E8F5E9' }]}
            onPress={() => alert('Sort options coming soon!')}
          >
            <ArrowDownUp size={14} color={colors.primary} style={{ marginRight: 4 }} />
            <Text style={{ color: colors.primary, fontSize: 12, fontWeight: 'bold' }}>Sort</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Banner */}
      <View style={{ paddingHorizontal: 16, marginBottom: 24 }}>
        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format&fit=crop' }}
          style={styles.bannerImage}
          imageStyle={{ borderRadius: radius.lg }}
        >
          <View style={[styles.bannerOverlay, { borderRadius: radius.lg }]}>
            <Text style={{ color: '#FFF', fontSize: 22, fontWeight: 'bold', marginBottom: 4 }}>Organic Hair Care</Text>
            <Text style={{ color: '#FFF', fontSize: 12, marginBottom: 16, maxWidth: '70%' }}>
              Nourish your roots with ancient wisdom and pure botanicals.
            </Text>
            <TouchableOpacity style={styles.shopBtn}>
              <Text style={{ color: colors.primary, fontSize: 12, fontWeight: 'bold' }}>Shop Collection</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </View>

      {/* Categories */}
      {categories && (
        <View style={styles.categoriesContainer}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={[{ id: 'all', name: 'All Products', slug: undefined, image: 'https://images.unsplash.com/photo-1542841311-cdce592c3005' }, ...categories]}
            keyExtractor={(item, index) => item.slug || `cat-all`}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.categoryItem}
                onPress={() => setSelectedCategory(item.slug)}
              >
                <View style={[
                  styles.categoryIconWrap,
                  {
                    backgroundColor: selectedCategory === item.slug ? '#E8F5E9' : '#F5F5F5',
                    borderColor: selectedCategory === item.slug ? colors.primary : 'transparent',
                    borderWidth: 2,
                    overflow: 'hidden'
                  }
                ]}>
                  {item.slug === undefined ? (
                    <SlidersHorizontal size={24} color={colors.primary} />
                  ) : (
                    <ImageBackground
                      source={{ uri: item.image }}
                      style={{ width: '100%', height: '100%' }}
                    />
                  )}
                </View>
                <Text style={{ color: colors.onSurface, fontSize: 10, textAlign: 'center', marginTop: 4, textTransform: 'capitalize' }} numberOfLines={1}>
                  {item.name}
                </Text>
              </TouchableOpacity>
            )}
            contentContainerStyle={{ paddingHorizontal: 16 }}
          />
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: '#F7FFF7' }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ChevronLeft size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[{ color: colors.primary, flex: 1, textAlign: 'center' }, typography.variants.titleLg]}>Amrutam Shop</Text>
        <TouchableOpacity style={styles.cartBtn} onPress={() => navigation.navigate('Cart')}>
          <ShoppingCart size={24} color={colors.primary} />

          {cartItems.length > 0 && (
            <View style={[styles.badgeContainer, { backgroundColor: colors.error }]}>
              <Text style={styles.badgeText}>
                {cartItems.length > 99 ? '99+' : cartItems.length}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Product List */}
      <View style={styles.listContainer}>
        {isLoading ? (
          <Loader fullScreen />
        ) : error ? (
          <ErrorState message="Could not fetch products." onRetry={refetch} />
        ) : (
          <FlashList
            data={products}
            numColumns={2}
            estimatedItemSize={250}
            renderItem={renderProduct}
            keyExtractor={(item: any) => item.id.toString()}
            onEndReached={() => {
              if (hasNextPage) fetchNextPage();
            }}
            onEndReachedThreshold={0.5}
            ListHeaderComponent={ListHeader}
            ListEmptyComponent={<EmptyState title="No Products Found" description="Try a different search or category." />}
            ListFooterComponent={isFetchingNextPage ? <ActivityIndicator style={styles.footerLoader} color={colors.primary} /> : null}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  // cartBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'flex-end' },
  badge: { position: 'absolute', top: 0, right: 0, minWidth: 16, height: 16, borderRadius: 8, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 4 },
  searchRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginBottom: 16 },
  filterBtn: { width: 48, height: 48, justifyContent: 'center', alignItems: 'center' },
  categoriesContainer: { marginBottom: 16 },
  categoryChip: { paddingHorizontal: 16, paddingVertical: 8, marginRight: 8 },
  listContainer: { flex: 1 },
  listContent: { paddingHorizontal: 8, paddingBottom: 24 },
  footerLoader: { marginVertical: 16 },
  smallBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 },
  bannerImage: { width: '100%', height: 180, overflow: 'hidden', justifyContent: 'center' },
  bannerOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', padding: 20, justifyContent: 'center' },
  shopBtn: { backgroundColor: '#FFF', alignSelf: 'flex-start', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  categoryItem: { alignItems: 'center', marginRight: 16, width: 64 },
  categoryIconWrap: { width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center' },

  cartBtn: {
    position: 'relative', // Yeh zaroori hai taaki badge iske upar float kare
    padding: 8,           // Touch target bada karne ke liye
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeContainer: {
    position: 'absolute',
    top: 2,
    right: 2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,               // Perfect circle ke liye height ka aadha
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,          // Agar text bada ho (like 99+) toh thoda space mile
    borderWidth: 1.5,
    borderColor: '#FFFFFF',        // Premium look ke liye white border
    // Subtle shadow taaki icon se alag dikhe
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'center',
    includeFontPadding: false,     // Android par extra spacing hatane ke liye
    textAlignVertical: 'center',
  },
});

