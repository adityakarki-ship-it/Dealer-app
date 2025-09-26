import React, { useEffect } from 'react';
import { router } from 'expo-router';
import SplashScreen from '@/screens/Splash-Screen';

export default function InitialSplashScreen() {
  useEffect(() => {
    // Navigate to language selection after 3 seconds
    const timer = setTimeout(() => {
      router.replace('/language-selection');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return <SplashScreen />;
}