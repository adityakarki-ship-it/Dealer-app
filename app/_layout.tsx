import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';


// Removed: Instead added intialRouteName prop in the Stack Component
// unstable prefix indicates that API might chagne in future expo router versions
// export const unstable_settings = {
//   // default starting page whenever the app is clicked
//   initialRouteName: 'index',
// };

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack initialRouteName='index'>
         {/* Below are the screens visit /language-selection to see the language-selection.tsx page  */}
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="language-selection" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
         <Stack.Screen name="bot-welcome" options={{ headerShown: false }} />
          <Stack.Screen name="tour-guide" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
