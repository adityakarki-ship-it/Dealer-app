import SplashScreen from '@/screens/SplashScreen';
import { router } from 'expo-router';
import React, { useEffect } from 'react';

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