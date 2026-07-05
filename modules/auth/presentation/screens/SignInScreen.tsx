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
import { User, Lock, EyeOff, Eye, Check } from 'lucide-react-native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { useAuthStore } from '../../../../store/authStore';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'SignIn'>;

interface Props {
  navigation: NavigationProp;
}

export const SignInScreen = ({ navigation }: Props) => {
  const { colors, typography, radius, spacing } = useTheme();
  const login = useAuthStore(state => state.login);
  
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleSignIn = async () => {
    if (!identifier.trim() || !password.trim()) {
      Alert.alert('Validation', 'Please enter your username/email and password.');
      return;
    }
    
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      login('mock-jwt-token-123');
      navigation.reset({ index: 0, routes: [{ name: 'Main' as any }] });
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      login('mock-google-token-456');
      navigation.reset({ index: 0, routes: [{ name: 'Main' as any }] });
    } catch (error: any) {
      Alert.alert('Google Error', error?.message || 'Something went wrong');
    } finally {
      setIsGoogleLoading(false);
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
          {/* logo section */}
          <View style={styles.logoContainer}>
            <Text style={[typography.variants.displayMd, { color: colors.primary, fontWeight: 'bold', }]}>
              Amrutam
            </Text>
          </View>

          <View style={styles.content}>
            {/* greeting section */}
            <View style={styles.greetingContainer}>
              {/* <Text style={[typography.variants.displaySm, { color: colors.primary }]}>
                Welcome back
              </Text> */}
              <Text style={[typography.variants.bodyMd, { color: colors.onSurfaceVariant, marginTop: 8 }]}>
                Welcome back please enter your details
              </Text>
            </View>

            {/* inputs section */}
            <View style={styles.inputsSection}>
              {/* Username Input */}
              <View style={[styles.inputWrapper, { borderColor: colors.outlineVariant, backgroundColor: colors.surface }]}>
                <User size={18} color={colors.outline} />
                <TextInput
                  style={[styles.input, { color: colors.onSurface }]}
                  placeholder="Email"
                  placeholderTextColor={colors.outline}
                  value={identifier}
                  onChangeText={setIdentifier}
                  autoCapitalize="none"
                  editable={!isLoading && !isGoogleLoading}
                />
              </View>

              {/* Password Input */}
              <View style={[styles.inputWrapper, { borderColor: colors.outlineVariant, backgroundColor: colors.surface }]}>
                <Lock size={18} color={colors.outline} />
                <TextInput
                  style={[styles.input, { color: colors.onSurface }]}
                  placeholder="Password"
                  placeholderTextColor={colors.outline}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!isPasswordVisible}
                  editable={!isLoading && !isGoogleLoading}
                />
                <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)} style={styles.eyeIcon}>
                  {isPasswordVisible ? (
                    <EyeOff size={18} color={colors.outline} />
                  ) : (
                    <Eye size={18} color={colors.outline} />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            {/* remember and forgot section */}
            <View style={styles.rememberSection}>
              <TouchableOpacity
                style={styles.rememberRow}
                onPress={() => setRememberMe(!rememberMe)}
                activeOpacity={0.7}
              >
                <View style={[styles.checkbox, { borderColor: colors.outlineVariant, backgroundColor: rememberMe ? colors.primary : colors.surface, borderColor: rememberMe ? colors.primary : colors.outlineVariant }]}>
                  {rememberMe && <Check size={14} color="#FFF" />}
                </View>
                <Text style={[typography.variants.bodyMd, { color: colors.onSurfaceVariant, marginLeft: 12 }]}>Remember me</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => {}}>
                <Text style={[typography.variants.labelMd, { color: colors.primary }]}>Forgot password</Text>
              </TouchableOpacity>
            </View>

            {/* sign in button */}
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.primary, borderRadius: radius.md }]}
              onPress={handleSignIn}
              disabled={isLoading || isGoogleLoading}
              activeOpacity={0.85}
            >
              {isLoading && !isGoogleLoading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <Text style={[typography.variants.labelLg, { color: colors.onPrimary }]}>Sign In</Text>
              )}
            </TouchableOpacity>

            {/* footer section */}
            <View style={styles.footer}>
              <Text style={[typography.variants.bodyMd, { color: colors.onSurfaceVariant }]}>Don't have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                <Text style={[typography.variants.labelMd, { color: colors.primary }]}>Sign up</Text>
              </TouchableOpacity>
            </View>

            {/* divider section */}
            {/* <View style={styles.dividerContainer}>
              <View style={[styles.line, { backgroundColor: colors.outlineVariant }]} />
              <Text style={[typography.variants.bodySm, { color: colors.outline, marginHorizontal: 16 }]}>Or</Text>
              <View style={[styles.line, { backgroundColor: colors.outlineVariant }]} />
            </View> */}

            {/* Google Button */}
            {/* <TouchableOpacity
              onPress={handleGoogleLogin}
              style={[styles.googleButton, { borderColor: colors.outlineVariant, backgroundColor: colors.surface }]}
              activeOpacity={0.8}
              disabled={isLoading || isGoogleLoading}
            >
              {isGoogleLoading ? (
                <ActivityIndicator color="#DB4437" />
              ) : (
                <>
                  <Text style={[typography.variants.labelMd, { color: colors.onSurfaceVariant, marginRight: 8 }]}>
                    Continue with Google
                  </Text>
                  <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#DB4437' }}>G</Text>
                </>
              )}
            </TouchableOpacity> */}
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
    paddingBottom: 32,
    paddingTop: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 32,
  },
  content: {
    paddingHorizontal: 28,
  },
  greetingContainer: {
    marginBottom: 48,
  },
  inputsSection: {
    marginBottom: 32,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 16,
    height: 58,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    fontSize: 16,
    height: '100%',
    marginLeft: 12,
  },
  eyeIcon: {
    padding: 4,
  },
  rememberSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
    paddingHorizontal: 4,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButton: {
    width: '100%',
    height: 58,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 40,
    paddingHorizontal: 16,
  },
  line: {
    flex: 1,
    height: 0.5,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    height: 54,
    borderRadius: 14,
    marginBottom: 24,
  },
});
