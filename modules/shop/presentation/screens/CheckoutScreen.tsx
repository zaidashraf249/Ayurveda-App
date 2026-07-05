import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { Text, Button, Divider } from '../../../../shared/components';
import { useCartStore } from '../../application/store/cartStore';
import { useNavigation } from '@react-navigation/native';
import { CreditCard, Banknote, ShieldCheck, MapPin } from 'lucide-react-native';

export const CheckoutScreen = () => {
  const { colors, typography, spacing, radius } = useTheme();
  const navigation = useNavigation<any>();
  const { items, clearCart } = useCartStore();

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zip: ''
  });

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + shipping;

  const handlePlaceOrder = () => {
    // Basic validation mock
    if (!formData.fullName || !formData.address) {
      alert("Please fill in required fields: Name and Address");
      return;
    }
    
    // Clear cart and redirect
    clearCart();
    navigation.replace('ThankYou', { orderId: `ORD-${Math.floor(100000 + Math.random() * 900000)}` });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: spacing.md, paddingBottom: 150 }}>
        
        {/* Shipping Form */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MapPin size={20} color={colors.primary} />
            <Text style={[{ color: colors.onSurface, marginLeft: 8 }, typography.variants.titleMd]}>
              Shipping Address
            </Text>
          </View>

          <TextInput 
            style={[styles.input, { backgroundColor: colors.surface, borderColor: colors.outlineVariant, color: colors.onSurface }]} 
            placeholder="Full Name" 
            placeholderTextColor={colors.outline}
            value={formData.fullName}
            onChangeText={(t) => setFormData({...formData, fullName: t})}
          />
          <TextInput 
            style={[styles.input, { backgroundColor: colors.surface, borderColor: colors.outlineVariant, color: colors.onSurface }]} 
            placeholder="Email Address" 
            placeholderTextColor={colors.outline}
            keyboardType="email-address"
            value={formData.email}
            onChangeText={(t) => setFormData({...formData, email: t})}
          />
          <TextInput 
            style={[styles.input, { backgroundColor: colors.surface, borderColor: colors.outlineVariant, color: colors.onSurface }]} 
            placeholder="Phone Number" 
            placeholderTextColor={colors.outline}
            keyboardType="phone-pad"
            value={formData.phone}
            onChangeText={(t) => setFormData({...formData, phone: t})}
          />
          <TextInput 
            style={[styles.input, { backgroundColor: colors.surface, borderColor: colors.outlineVariant, color: colors.onSurface }]} 
            placeholder="Full Address" 
            placeholderTextColor={colors.outline}
            value={formData.address}
            onChangeText={(t) => setFormData({...formData, address: t})}
          />
          
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <TextInput 
              style={[styles.input, { flex: 1, backgroundColor: colors.surface, borderColor: colors.outlineVariant, color: colors.onSurface }]} 
              placeholder="City" 
              placeholderTextColor={colors.outline}
              value={formData.city}
              onChangeText={(t) => setFormData({...formData, city: t})}
            />
            <TextInput 
              style={[styles.input, { flex: 1, backgroundColor: colors.surface, borderColor: colors.outlineVariant, color: colors.onSurface }]} 
              placeholder="Zip Code" 
              placeholderTextColor={colors.outline}
              keyboardType="number-pad"
              value={formData.zip}
              onChangeText={(t) => setFormData({...formData, zip: t})}
            />
          </View>
        </View>

        <Divider thickness={1} style={{ marginVertical: spacing.md }} />

        {/* Payment Method */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <ShieldCheck size={20} color={colors.primary} />
            <Text style={[{ color: colors.onSurface, marginLeft: 8 }, typography.variants.titleMd]}>
              Payment Method
            </Text>
          </View>

          <View style={styles.paymentOptions}>
            <TouchableOpacity 
              style={[
                styles.paymentCard, 
                { borderColor: paymentMethod === 'card' ? colors.primary : colors.outlineVariant, backgroundColor: paymentMethod === 'card' ? '#FDF8F5' : colors.surface }
              ]}
              onPress={() => setPaymentMethod('card')}
            >
              <CreditCard size={24} color={paymentMethod === 'card' ? colors.primary : colors.outline} />
              <Text style={[{ color: colors.onSurface, marginTop: 8 }, typography.variants.labelMd]}>Credit/Debit Card</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[
                styles.paymentCard, 
                { borderColor: paymentMethod === 'cod' ? colors.primary : colors.outlineVariant, backgroundColor: paymentMethod === 'cod' ? '#FDF8F5' : colors.surface }
              ]}
              onPress={() => setPaymentMethod('cod')}
            >
              <Banknote size={24} color={paymentMethod === 'cod' ? colors.primary : colors.outline} />
              <Text style={[{ color: colors.onSurface, marginTop: 8 }, typography.variants.labelMd]}>Cash on Delivery</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Divider thickness={1} style={{ marginVertical: spacing.md }} />

        {/* Order Items Review */}
        <View style={styles.section}>
          <Text style={[{ color: colors.onSurface, marginBottom: 12 }, typography.variants.titleMd]}>Review Items</Text>
          {items.map(item => (
            <View key={item.id} style={styles.reviewItem}>
              <Text style={[{ flex: 1, color: colors.onSurfaceVariant }, typography.variants.bodyMd]} numberOfLines={1}>
                {item.quantity}x {item.title}
              </Text>
              <Text style={[{ color: colors.onSurface }, typography.variants.titleSm]}>
                ₹{item.price * item.quantity}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Sticky Bottom Bar */}
      <View style={[styles.stickyFooter, { backgroundColor: colors.surface, borderTopColor: colors.surfaceVariant }]}>
        <View style={{ flex: 1 }}>
          <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.labelSm]}>Total Amount</Text>
          <Text style={[{ color: colors.onSurface }, typography.variants.headlineSm]}>₹{total}</Text>
        </View>
        <Button 
          title="Place Order" 
          onPress={handlePlaceOrder} 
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
  section: {
    marginBottom: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 12,
    fontSize: 16,
  },
  paymentOptions: {
    flexDirection: 'row',
    gap: 12,
  },
  paymentCard: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  }
});
