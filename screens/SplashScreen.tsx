import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  Animated,
  Easing,
} from 'react-native';
import { Image } from 'expo-image';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const slideAnim = useRef(new Animated.Value(-200)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Logo fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Truck sliding animation (continuous loop)
    const startTruckAnimation = () => {
      slideAnim.setValue(-200);
      Animated.sequence([
        Animated.timing(slideAnim, {
          toValue: width + 100,
          duration: 3000,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: -200,
          duration: 0,
          useNativeDriver: true,
        }),
      ]).start(() => startTruckAnimation());
    };

    // Start truck animation after a short delay
    const timer = setTimeout(() => {
      startTruckAnimation();
    }, 800);

    return () => clearTimeout(timer);
  }, [slideAnim, fadeAnim]);

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Animated.View style={[styles.logoContainer, { opacity: fadeAnim }]}>
        <Image
          source={require('@/assets/images/Vyngo Logo png  1.png')}
          style={styles.logo}
          contentFit="contain"
        />
      </Animated.View>

      {/* Animated Truck */}
      <View style={styles.truckContainer}>
        <Animated.View
          style={[
            styles.truckWrapper,
            {
              transform: [{ translateX: slideAnim }],
            },
          ]}
        >
          <Image
            source={require('@/assets/videos/pinterest-video-28 2.png')}
            style={styles.truck}
            contentFit="contain"
          />
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA', // Softer white background
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 50,
  },
  logo: {
    width: width * 0.6,
    height: 120,
    maxWidth: 300,
  },
  truckContainer: {
    position: 'absolute',
    bottom: height * 0.25,
    left: 0,
    right: 0,
    height: 120,
    overflow: 'hidden',
  },
  truckWrapper: {
    position: 'absolute',
    bottom: 0,
  },
  truck: {
    width: 120,
    height: 120,
  },
});