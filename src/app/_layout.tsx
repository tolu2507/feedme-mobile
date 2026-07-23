import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { AppProvider } from '@/providers/app-provider';
import Toast from 'react-native-toast-message';
import { useProtectedRoute } from '@/hooks/useProtectedRoute';
import { PaystackProvider } from 'react-native-paystack-webview';

import { useFonts, Montserrat_400Regular, Montserrat_500Medium, Montserrat_600SemiBold, Montserrat_700Bold } from '@expo-google-fonts/montserrat';

SplashScreen.preventAutoHideAsync();
const key = process.env.PAYSTACKKEY||"pk_live_1cd0553f04a4b18621e064be5b0d3f67d51dfca6";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  console.log({key})
  
  useProtectedRoute();

  const [fontsLoaded, fontError] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
    Montserrat_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <AppProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <PaystackProvider publicKey={key}>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="index" />
          </Stack>
        </PaystackProvider>
        <StatusBar style="auto" />
        <Toast />
      </ThemeProvider>
    </AppProvider>
  );
}
