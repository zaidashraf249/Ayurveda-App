import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { useNavigation } from '@react-navigation/native';
import { QuickActionCard } from '../components/QuickActionCard';
import { ConsultationCard } from '../components/ConsultationCard';
import { FeaturedProductCard } from '../components/FeaturedProductCard';
import { useDashboardData } from '../../application/hooks/useDashboardData';
import { Search, Briefcase, ShoppingBag, Activity } from 'lucide-react-native';
import { ErrorState } from '../../../../shared/components';

import { useQuery } from '@tanstack/react-query';
import usersData from '../../../../assets/mock/users.json';

export const HomeDashboardScreen = () => {
  const { colors, spacing, typography, radius } = useTheme();
  const { data, isLoading, error, refetch } = useDashboardData();
  const navigation = useNavigation<any>();

  const { data: user } = useQuery({
    queryKey: ['profile_user'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return usersData[0];
    }
  });

  if (isLoading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error || !data) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ErrorState message="Could not load dashboard data." onRetry={refetch} />
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingHorizontal: spacing.md, paddingTop: spacing.xl, paddingBottom: spacing.sm }]}>
        <TouchableOpacity style={styles.headerLeft} onPress={() => navigation.navigate('ProfileTab')}>
          {user?.profileImage ? (
            <Image 
              source={{ uri: user.profileImage }} 
              style={styles.avatar} 
            />
          ) : (
            <View style={[styles.avatar, { justifyContent: 'center', alignItems: 'center', backgroundColor: '#e8ece6' }]}>
               <Text style={{fontSize: 10}}>User</Text>
            </View>
          )}
          <Text style={[{ color: colors.primary, marginLeft: spacing.sm }, typography.variants.headlineMd]}>Amrutam</Text>
        </TouchableOpacity>
      </View>

      {/* Welcome Card */}
      <View style={{ paddingHorizontal: spacing.md, paddingBottom: spacing.md }}>
        <View style={[styles.welcomeCard, { backgroundColor: '#e9f7eb', borderRadius: radius.xl, padding: spacing.md }]}>
          <Text style={[{ color: colors.onSurfaceVariant, marginBottom: 8 }, typography.variants.labelMd]}>Welcome back, {user?.firstName || 'Guest'}.</Text>
          <Text style={[{ color: colors.onSurfaceVariant }, typography.variants.bodyMd]}>Your daily wellness dose is ready.</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={[styles.quickActions, { paddingHorizontal: spacing.md - 4, paddingBottom: spacing.lg }]}>
        <QuickActionCard 
          title="Consult a Vaidya" 
          icon={<Briefcase size={24} color={colors.primary} />} 
          onPress={() => {}} 
        />
        <QuickActionCard 
          title="Shop Essentials" 
          icon={<ShoppingBag size={24} color={colors.primary} />} 
          onPress={() => {}} 
        />
        <QuickActionCard 
          title="Log Vitals" 
          icon={<Activity size={24} color={colors.primary} />} 
          onPress={() => {}} 
        />
      </View>

      {/* Upcoming Consultation */}
      <View style={{ paddingHorizontal: spacing.md, paddingBottom: spacing.lg }}>
        <Text style={[{ color: colors.onSurfaceVariant, marginBottom: spacing.md }, typography.variants.labelMd]}>Upcoming Consultation</Text>
        <ConsultationCard 
          doctorName={`Dr. ${data.doctor.firstName} ${data.doctor.lastName}`}
          time="Today, 4:30 PM"
          imageUrl={data.doctor.image}
          onJoinPress={() => navigation.navigate('ConsultationTab', {
            screen: 'VideoConsultation',
            params: { appointmentId: data.doctor.id.toString() }
          })}
        />
      </View>

      {/* Featured Essentials */}
      <View style={{ paddingBottom: spacing.xl }}>
        <View style={styles.featuredHeader}>
          <Text style={[{ color: colors.onSurface }, typography.variants.titleLg, {marginLeft: spacing.md}]}>Featured Essentials</Text>
          <TouchableOpacity onPress={() => navigation.navigate('ShopTab')}>
            <Text style={[{ color: colors.primary }, typography.variants.labelMd, {marginRight: spacing.md}]}>View All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: spacing.md }}
        >
          {data.products.map((product) => (
            <FeaturedProductCard 
              key={product.id.toString()}
              title={product.title}
              category={product.category || 'WELLNESS'}
              price={`₹${Math.round(product.price * 80)}`}
              imageUrl={product.thumbnail}
              onAddPress={() => {}}
              onPress={() => navigation.navigate('ShopTab', {
                screen: 'ProductDetails',
                params: { productId: product.id }
              })}
            />
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  welcomeCard: {
    width: '100%',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  featuredHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
