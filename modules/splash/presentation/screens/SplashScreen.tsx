import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated, ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { RootStackParamList } from '../../../../navigation/types';
import { Leaf } from 'lucide-react-native';
import { useAuthStore } from '../../../../store/authStore';

export const SplashScreen = () => {
  const { colors, typography } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
    }).start(() => {
      setTimeout(() => {
        const isLoggedIn = useAuthStore.getState().isLoggedIn;
        if (isLoggedIn) {
          navigation.replace('Main');
        } else {
          navigation.replace('Auth');
        }
      }, 1000);
    });
  }, [fadeAnim, navigation]);

  return (
    <View style={styles.container}>
      <ImageBackground 
        source={{ uri: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=600&auto=format&fit=crop' }} 
        style={styles.backgroundImage}
      >
        <View style={styles.overlay}>
          <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
            <View style={styles.iconContainer}>
              <Leaf size={32} color="#FFF" />
            </View>
            <Text style={[typography.variants.displaySm, { color: '#FFFFFF', fontWeight: 'bold', marginBottom: 4 }]}>
              Amrutam
            </Text>
            <Text style={{ color: '#A5D6A7', fontSize: 10, letterSpacing: 2, marginBottom: 12, fontWeight: '600' }}>
              MODERN AYURVEDA
            </Text>
            <Text style={{ color: '#FFFFFF', fontSize: 14, fontStyle: 'italic', textAlign: 'center', marginBottom: 16 }}>
              Inspired by Ancient Wisdom,{'\n'}Powered by Science
            </Text>
            <View style={styles.line} />
          </Animated.View>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(26, 77, 46, 0.85)', // Dark green overlay
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  line: {
    width: 100,
    height: 2,
    backgroundColor: '#A5D6A7',
    marginTop: 8,
  }
});
