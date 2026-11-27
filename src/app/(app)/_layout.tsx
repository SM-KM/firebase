import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { auth } from "@/lib/firebase"
import { useState } from 'react';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [user, setUser] = useState<User | null>();


  return (
    <SafeAreaProvider>
      <Stack></Stack>
    </SafeAreaProvider>
  );
}
