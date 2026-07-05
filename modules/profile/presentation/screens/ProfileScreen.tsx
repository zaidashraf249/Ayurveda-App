import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { ChevronRight, Settings, ShoppingBag, FileText, Briefcase, CreditCard, Shield, Bell, Moon, HelpCircle, Info, LogOut, Flame, HeartPulse, Calendar, ExternalLink, User } from 'lucide-react-native';
import { useQuery } from '@tanstack/react-query';
import usersData from '../../../../assets/mock/users.json';
import { useAuthStore } from '../../../../store/authStore';

export const ProfileScreen = () => {
  const navigation = useNavigation<any>();
  const { colors, spacing, typography, radius } = useTheme();
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [imageError, setImageError] = useState(false);

  const { data: user, isLoading } = useQuery({
    queryKey: ['profile_user'],
    queryFn: async () => {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 500));
      return usersData[0]; // Fetch the first mock user
    }
  });

  const SectionHeader = ({ title }: { title: string }) => (
    <Text style={[{ color: colors.onSurface, paddingHorizontal: 16, marginTop: 24, marginBottom: 12, fontWeight: 'bold' }, typography.variants.titleLg]}>
      {title}
    </Text>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: '#F7FFF7' }]}>
      <View style={styles.header}>
        <Text style={[{ color: colors.primary, textAlign: 'center' }, typography.variants.titleLg]}>User Profile</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: spacing.xl }}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          {user?.profileImage && !imageError ? (
            <Image 
              source={{ uri: user.profileImage }} 
              style={styles.avatar}
              onError={() => setImageError(true)}
            />
          ) : (
            <View style={[styles.avatar, { justifyContent: 'center', alignItems: 'center', backgroundColor: '#e8ece6' }]}>
              <User size={40} color={colors.outlineVariant} />
            </View>
          )}
          <Text style={[{ color: colors.primary, marginTop: 12, fontWeight: 'bold' }, typography.variants.headlineSm]}>
            {user?.firstName ? `${user.firstName} ${user.lastName}` : 'Guest User'}
          </Text>
          {user?.premiumMember && (
            <View style={styles.badge}>
              <Text style={{ color: '#FFF', fontSize: 10, fontWeight: 'bold' }}>Premium Member</Text>
            </View>
          )}
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Flame size={24} color="#F57C00" style={{ marginBottom: 8 }} />
            <Text style={[{ color: colors.onSurface, fontWeight: 'bold' }, typography.variants.titleLg]}>{user?.streakDays || 0}</Text>
            <Text style={{ color: colors.onSurfaceVariant, fontSize: 10 }}>Day Streak</Text>
          </View>
          <View style={styles.statBox}>
            <HeartPulse size={24} color="#388E3C" style={{ marginBottom: 8 }} />
            <Text style={[{ color: colors.onSurface, fontWeight: 'bold' }, typography.variants.titleLg]}>{user?.wellnessScore || 0}/100</Text>
            <Text style={{ color: colors.onSurfaceVariant, fontSize: 10 }}>Wellness</Text>
          </View>
          <View style={styles.statBox}>
            <Calendar size={24} color="#1976D2" style={{ marginBottom: 8 }} />
            <Text style={[{ color: colors.onSurface, fontWeight: 'bold' }, typography.variants.titleLg]}>{user?.savedDoctors?.length || 0}</Text>
            <Text style={{ color: colors.onSurfaceVariant, fontSize: 10 }}>Consults</Text>
          </View>
        </View>

        {/* Account Settings */}
        <SectionHeader title="Account Settings" />
        <View style={styles.sectionContainer}>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('MyOrders')}>
            <View style={styles.menuItemLeft}>
              <ShoppingBag size={20} color={colors.outlineVariant} />
              <Text style={styles.menuText}>My Orders</Text>
            </View>
            <ChevronRight size={20} color={colors.outline} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('MedicalProfile')}>
            <View style={styles.menuItemLeft}>
              <FileText size={20} color={colors.outlineVariant} />
              <Text style={styles.menuText}>Medical Profile</Text>
            </View>
            <ChevronRight size={20} color={colors.outline} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('SavedVaidyas')}>
            <View style={styles.menuItemLeft}>
              <Briefcase size={20} color={colors.outlineVariant} />
              <Text style={styles.menuText}>Saved Vaidyas</Text>
            </View>
            <ChevronRight size={20} color={colors.outline} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('PaymentMethods')}>
            <View style={styles.menuItemLeft}>
              <CreditCard size={20} color={colors.outlineVariant} />
              <Text style={styles.menuText}>Payment Methods</Text>
            </View>
            <ChevronRight size={20} color={colors.outline} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.menuItem, { borderBottomWidth: 0 }]} onPress={() => navigation.navigate('PrivacySecurity')}>
            <View style={styles.menuItemLeft}>
              <Shield size={20} color={colors.outlineVariant} />
              <Text style={styles.menuText}>Privacy & Security</Text>
            </View>
            <ChevronRight size={20} color={colors.outline} />
          </TouchableOpacity>
        </View>

        {/* Wellness Preferences */}
        <SectionHeader title="Wellness Preferences" />
        <View style={styles.sectionContainer}>
          <View style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <Bell size={20} color={colors.outlineVariant} />
              <View style={{ marginLeft: 12 }}>
                <Text style={{ color: colors.onSurface, fontSize: 14 }}>Daily Dose Reminders</Text>
                <Text style={{ color: colors.onSurfaceVariant, fontSize: 10 }}>Get notified for your herbs</Text>
              </View>
            </View>
            <Switch 
              value={remindersEnabled} 
              onValueChange={setRemindersEnabled} 
              trackColor={{ false: "#D9D9D9", true: colors.primary }}
              thumbColor="#FFF"
            />
          </View>
          {/* <View style={[styles.menuItem, { borderBottomWidth: 0 }]}>
            <View style={styles.menuItemLeft}>
              <Moon size={20} color={colors.outlineVariant} />
              <View style={{ marginLeft: 12 }}>
                <Text style={{ color: colors.onSurface, fontSize: 14 }}>Dark Mode</Text>
                <Text style={{ color: colors.onSurfaceVariant, fontSize: 10 }}>Switch theme</Text>
              </View>
            </View>
            <Switch 
              value={darkModeEnabled} 
              onValueChange={setDarkModeEnabled} 
              trackColor={{ false: "#D9D9D9", true: colors.primary }}
              thumbColor="#FFF"
            />
          </View> */}
        </View>

        {/* Support & Legal */}
        <SectionHeader title="Support & Legal" />
        <View style={styles.sectionContainer}>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('HelpCenter')}>
            <View style={styles.menuItemLeft}>
              <HelpCircle size={20} color={colors.outlineVariant} />
              <Text style={styles.menuText}>Help Center</Text>
            </View>
            <ExternalLink size={18} color={colors.outline} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('AboutAmrutam')}>
            <View style={styles.menuItemLeft}>
              <Info size={20} color={colors.outlineVariant} />
              <Text style={styles.menuText}>About Amrutam</Text>
            </View>
            <ChevronRight size={20} color={colors.outline} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.menuItem, { borderBottomWidth: 0 }]} onPress={() => {
            useAuthStore.getState().logout();
            navigation.reset({ index: 0, routes: [{ name: 'Auth' }] });
          }}>
            <View style={styles.menuItemLeft}>
              <LogOut size={20} color={colors.error} />
              <Text style={[styles.menuText, { color: colors.error }]}>Logout</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={{ color: colors.onSurfaceVariant, fontSize: 10, textAlign: 'center' }}>Amrutam App v2.4.0</Text>
          <Text style={{ color: colors.onSurfaceVariant, fontSize: 10, textAlign: 'center', marginTop: 2 }}>Inspired by Ancient Wisdom, Powered by Science</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 16 },
  profileCard: {
    backgroundColor: '#E8F5E9',
    marginHorizontal: 16,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#FFF',
  },
  badge: {
    backgroundColor: '#2E7D32',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 8,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#FFF',
    marginHorizontal: 4,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  sectionContainer: {
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    borderRadius: 16,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuText: {
    fontSize: 14,
    marginLeft: 12,
    color: '#333',
  },
  footer: {
    marginTop: 32,
    marginBottom: 16,
    alignItems: 'center',
  }
});
