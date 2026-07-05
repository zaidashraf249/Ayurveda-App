import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { Text, Button } from '../../../../shared/components';
import { useNavigation, useRoute } from '@react-navigation/native';
import { CheckCircle2, Clipboard, ShoppingBag, ListOrdered } from 'lucide-react-native';

export const ThankYouScreen = () => {
  const { colors, typography, spacing, radius } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  
  const orderId = route.params?.orderId || 'ORD-UNKNOWN';

  const handleCopy = () => {
    // In a real app, use Clipboard API
    alert(`Order ID ${orderId} copied!`);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      
      {/* Success Header */}
      <View style={styles.header}>
        <CheckCircle2 size={80} color="#388E3C" style={{ marginBottom: 16 }} />
        <Text style={[{ color: colors.primary, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 2 }, typography.variants.labelMd]}>
          Amrutam Ayurveda
        </Text>
        <Text style={[{ color: colors.onSurface, marginBottom: 12 }, typography.variants.headlineLg]}>
          Order Confirmed!
        </Text>
        <Text style={[{ color: colors.onSurfaceVariant, textAlign: 'center', paddingHorizontal: 32 }, typography.variants.bodyMd]}>
          Thank you for your purchase. Your order is being processed and you will receive an email confirmation shortly.
        </Text>
      </View>

      {/* Order Summary Card */}
      <View style={[styles.card, { backgroundColor: colors.surface, borderRadius: radius.xl, borderColor: colors.outlineVariant }]}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={[{ color: colors.outline, marginBottom: 4, textTransform: 'uppercase', letterSpacing: 1 }, typography.variants.labelSm]}>
              Order Number
            </Text>
            <Text style={[{ color: colors.onSurface }, typography.variants.headlineSm]}>
              #{orderId}
            </Text>
          </View>
          
          <TouchableOpacity 
            style={[styles.copyBtn, { backgroundColor: colors.background, borderColor: colors.outlineVariant }]}
            onPress={handleCopy}
          >
            <Clipboard size={14} color={colors.outline} />
            <Text style={[{ color: colors.outline, marginLeft: 6, textTransform: 'uppercase' }, typography.variants.labelSm]}>Copy</Text>
          </TouchableOpacity>
        </View>

        {/* Status Tracker */}
        <View style={styles.trackerContainer}>
          <Text style={[{ color: colors.outline, marginBottom: 24, textTransform: 'uppercase', letterSpacing: 1 }, typography.variants.labelSm]}>
            Order Status
          </Text>
          
          <View style={styles.trackerRow}>
            {/* Background Line */}
            <View style={[styles.trackerLine, { backgroundColor: colors.outlineVariant }]} />
            
            {/* Active Line (Just showing 'Ordered' as active for now) */}
            <View style={[styles.trackerLine, { backgroundColor: colors.primary, width: '0%' }]} />

            {/* Nodes */}
            <View style={styles.nodeWrapper}>
              <View style={[styles.node, { backgroundColor: colors.primary, borderColor: colors.primary }]}>
                <Text style={{ color: '#FFF', fontWeight: 'bold' }}>1</Text>
              </View>
              <Text style={[{ color: colors.primary, marginTop: 8, textAlign: 'center' }, typography.variants.labelSm]}>Ordered</Text>
            </View>

            <View style={styles.nodeWrapper}>
              <View style={[styles.node, { backgroundColor: colors.background, borderColor: colors.outlineVariant }]}>
                <Text style={{ color: colors.outline, fontWeight: 'bold' }}>2</Text>
              </View>
              <Text style={[{ color: colors.outline, marginTop: 8, textAlign: 'center' }, typography.variants.labelSm]}>Shipped</Text>
            </View>

            <View style={styles.nodeWrapper}>
              <View style={[styles.node, { backgroundColor: colors.background, borderColor: colors.outlineVariant }]}>
                <Text style={{ color: colors.outline, fontWeight: 'bold' }}>3</Text>
              </View>
              <Text style={[{ color: colors.outline, marginTop: 8, textAlign: 'center' }, typography.variants.labelSm]}>Delivered</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <Button 
          title="Continue Shopping" 
          onPress={() => navigation.navigate('ProductList')} 
          style={{ marginBottom: 16 }}
          icon={<ShoppingBag size={18} color="#FFF" style={{ marginRight: 8 }} />}
        />
        <Button 
          title="View My Orders" 
          variant="outline"
          onPress={() => navigation.navigate('Profile')} // Assuming MyOrders is accessible from Profile or directly
          icon={<ListOrdered size={18} color={colors.primary} style={{ marginRight: 8 }} />}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 40,
  },
  card: {
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 32,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  copyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  trackerContainer: {
    padding: 24,
  },
  trackerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    position: 'relative',
  },
  trackerLine: {
    position: 'absolute',
    top: 14,
    left: 20,
    right: 20,
    height: 2,
    zIndex: 0,
  },
  nodeWrapper: {
    alignItems: 'center',
    width: 60,
    zIndex: 1,
  },
  node: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actions: {
    paddingHorizontal: 16,
  }
});
