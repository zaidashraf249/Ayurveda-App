import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../../navigation/types';
import { User, AtSign, Lock, Eye, EyeOff } from 'lucide-react-native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { dummyJsonClient } from '../../../../core/api/client/apiClient';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'SignUp'>;

interface Props {
  navigation: NavigationProp;
}

export const SignUpScreen = ({ navigation }: Props) => {
  const { colors, typography, radius, spacing } = useTheme();

  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignUp = async () => {
    if (!fullName.trim()) {
      Alert.alert('Validation', 'Please enter your full name.');
      return;
    }
    if (!username.trim()) {
      Alert.alert('Validation', 'Please enter a username.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Validation', 'Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Validation', 'Passwords do not match.');
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call for Demo
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      Alert.alert(
        'Account Created',
        'Signup successful. Please sign in now.',
        [{ text: 'OK', onPress: () => navigation.navigate('SignIn') }]
      );
    } catch (error: any) {
      Alert.alert('Sign Up Failed', error.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo */}
          <View style={styles.logoContainer}>
            <Text style={[typography.variants.displayMd, { color: colors.primary, fontWeight: 'bold' }]}>
              Amrutam
            </Text>
          </View>

          <View style={styles.content}>
            <Text style={[typography.variants.displaySm, { color: colors.primary, marginBottom: spacing.md }]}>
              Sign Up
            </Text>

            <View style={[styles.inputCard, { borderColor: colors.outlineVariant, backgroundColor: colors.surface, borderRadius: radius.xl }]}>

              {/* Full Name */}
              <View style={[styles.inputWrapper, { borderColor: colors.outlineVariant, borderRadius: radius.md }]}>
                <User size={20} color={colors.outline} />
                <TextInput
                  style={[styles.input, { color: colors.onSurface }]}
                  placeholder="Full Name"
                  placeholderTextColor={colors.outline}
                  value={fullName}
                  onChangeText={setFullName}
                  editable={!isLoading}
                />
              </View>

              {/* Username */}
              <View style={[styles.inputWrapper, { borderColor: colors.outlineVariant, borderRadius: radius.md }]}>
                <AtSign size={20} color={colors.outline} />
                <TextInput
                  style={[styles.input, { color: colors.onSurface }]}
                  placeholder="Username"
                  placeholderTextColor={colors.outline}
                  value={username}
                  onChangeText={setUsername}
                  autoCapitalize="none"
                  editable={!isLoading}
                />
              </View>

              {/* Create Password */}
              <View style={[styles.inputWrapper, { borderColor: colors.outlineVariant, borderRadius: radius.md }]}>
                <Lock size={20} color={colors.outline} />
                <TextInput
                  style={[styles.input, { color: colors.onSurface }]}
                  placeholder="Create Password"
                  placeholderTextColor={colors.outline}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!isPasswordVisible}
                  editable={!isLoading}
                />
                <TouchableOpacity
                  style={styles.eyeIcon}
                  onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                >
                  {isPasswordVisible ? (
                    <EyeOff size={20} color={colors.outline} />
                  ) : (
                    <Eye size={20} color={colors.outline} />
                  )}
                </TouchableOpacity>
              </View>

              {/* Re-enter Password */}
              <View style={[styles.inputWrapper, { borderColor: colors.outlineVariant, borderRadius: radius.md, marginBottom: 0 }]}>
                <Lock size={20} color={colors.outline} />
                <TextInput
                  style={[styles.input, { color: colors.onSurface }]}
                  placeholder="Re-enter Password"
                  placeholderTextColor={colors.outline}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!isConfirmPasswordVisible}
                  editable={!isLoading}
                />
                <TouchableOpacity
                  style={styles.eyeIcon}
                  onPress={() => setIsConfirmPasswordVisible(!isConfirmPasswordVisible)}
                >
                  {isConfirmPasswordVisible ? (
                    <EyeOff size={20} color={colors.outline} />
                  ) : (
                    <Eye size={20} color={colors.outline} />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            {/* Sign Up Button */}
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.primary, borderRadius: radius.md }]}
              onPress={handleSignUp}
              activeOpacity={0.85}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <Text style={[typography.variants.labelLg, { color: colors.onPrimary }]}>
                  Sign Up
                </Text>
              )}
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.orContainer}>
              <View style={[styles.line, { backgroundColor: colors.outlineVariant }]} />
              <Text style={[typography.variants.labelMd, { color: colors.outline, marginHorizontal: spacing.md }]}>
                Or
              </Text>
              <View style={[styles.line, { backgroundColor: colors.outlineVariant }]} />
            </View>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={[typography.variants.bodyMd, { color: colors.onSurfaceVariant }]}>
                Already have account?{' '}
              </Text>
              <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
                <Text style={[typography.variants.labelMd, { color: colors.primary }]}>
                  Sign in
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 24,
    paddingTop: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  inputCard: {
    borderWidth: 1,
    padding: 20,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    height: 52,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    fontSize: 15,
    height: '100%',
    marginLeft: 12,
  },
  eyeIcon: {
    padding: 4,
  },
  actionButton: {
    width: '100%',
    height: 54,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 32,
  },
  line: {
    flex: 1,
    height: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
