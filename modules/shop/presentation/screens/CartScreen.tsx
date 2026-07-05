import React from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { Text, Button, Divider } from '../../../../shared/components';
import { useCartStore } from '../../application/store/cartStore';
import { useNavigation } from '@react-navigation/native';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export const CartScreen = () => {
  const { colors, typography, spacing, radius } = useTheme();
  const navigation = useNavigation<any>();
  
  const { items, updateQuantity, removeFromCart, clearCart } = useCartStore();

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 50; // Mock logic: Free shipping above 500
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: colors.background }]}>
        <View style={[styles.emptyIconBg, { backgroundColor: colors.surface }]}>
          <ShoppingBag size={48} color={colors.outline} />
        </View>
        <Text style={[{ color: colors.onSurface, marginBottom: 8 }, typography.variants.headlineSm]}>
          Your Cart is Empty
        </Text>
        <Text style={[{ color: colors.onSurfaceVariant, textAlign: 'center', paddingHorizontal: 32, marginBottom: 32 }, typography.variants.bodyMd]}>
          Looks like you haven't added anything to your cart yet. Explore our Ayurvedic range.
        </Text>
        <Button 
          title="Browse Products" 
          onPress={() => navigation.navigate('ProductList')} 
          style={{ paddingHorizontal: 32 }}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: spacing.md, paddingBottom: 150 }}>
        
        <View style={styles.headerRow}>
          <Text style={[{ color: colors.onSurface }, typography.variants.titleMd]}>
            Cart Items ({items.length})
          </Text>
          <TouchableOpacity onPress={clearCart}>
            <Text style={[{ color: colors.error }, typography.variants.labelMd]}>Clear All</Text>
          </TouchableOpacity>
        </View>

        {/* Cart Items */}
        {items.map((item) => (
          <View key={item.id} style={[styles.itemCard, { backgroundColor: colors.surface, borderRadius: radius.lg, borderColor: colors.outlineVariant }]}>
            <Image source={{ uri: item.thumbnail || item.images[0] }} style={styles.itemImage} />
            <View style={styles.itemDetails}>
              <Text style={[{ color: colors.onSurface, marginBottom: 4 }, typography.variants.titleSm]} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={[{ color: colors.onSurfaceVariant, marginBottom: 8 }, typography.variants.labelSm]}>
                {item.brand}
              </Text>
              <Text style={[{ color: colors.primary }, typography.variants.titleMd]}>
                ₹{item.price}
              </Text>
              
              <View style={styles.actionsRow}>
                <View style={[styles.qtyControl, { backgroundColor: colors.background }]}>
                  <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity - 1)} style={styles.qtyBtn}>
                    <Minus size={14} color={colors.onSurface} />
                  </TouchableOpacity>
                  <Text style={{ width: 24, textAlign: 'center', fontWeight: 'bold' }}>{item.quantity}</Text>
                  <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity + 1)} style={styles.qtyBtn}>
                    <Plus size={14} color={colors.onSurface} />
                  </TouchableOpacity>
                </View>
                <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.deleteBtn}>
                  <Trash2 size={18} color={colors.error} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        <Divider thickness={1} style={{ marginVertical: spacing.lg }} />

        {/* Order Summary */}
        <View style={[styles.summaryCard, { backgroundColor: colors.surface, borderRadius: radius.lg, borderColor: colors.outlineVariant }]}>
          <Text style={[{ color: colors.onSurface, marginBottom: spacing.md }, typography.variants.titleMd]}>Order Summary</Text>
          
          <View style={styles.summaryRow}>
            <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodyMd]}>Subtotal</Text>
            <Text style={[{ color: colors.onSurface }, typography.variants.titleSm]}>₹{subtotal}</Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodyMd]}>Shipping</Text>
            <Text style={[{ color: shipping === 0 ? '#388E3C' : colors.onSurface }, typography.variants.titleSm]}>
              {shipping === 0 ? 'Free' : `₹${shipping}`}
            </Text>
          </View>

          <Divider thickness={1} style={{ marginVertical: spacing.sm }} />

          <View style={styles.summaryRow}>
            <Text style={[{ color: colors.onSurface }, typography.variants.titleLg]}>Total</Text>
            <Text style={[{ color: colors.primary }, typography.variants.headlineSm]}>₹{total}</Text>
          </View>
        </View>

      </ScrollView>

      {/* Sticky Bottom Bar */}
      <View style={[styles.stickyFooter, { backgroundColor: colors.surface, borderTopColor: colors.surfaceVariant }]}>
        <View style={{ flex: 1 }}>
          <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.labelSm]}>Total Amount</Text>
          <Text style={[{ color: colors.onSurface }, typography.variants.headlineSm]}>₹{total}</Text>
        </View>
        <Button 
          title="Checkout" 
          onPress={() => navigation.navigate('Checkout')} 
          style={{ flex: 1.5 }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyIconBg: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  itemCard: {
    flexDirection: 'row',
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
  },
  itemDetails: {
    flex: 1,
    marginLeft: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  qtyControl: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    padding: 4,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  deleteBtn: {
    padding: 8,
  },
  summaryCard: {
    padding: 16,
    borderWidth: 1,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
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
  }
});
