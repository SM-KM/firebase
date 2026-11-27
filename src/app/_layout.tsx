import { router, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { auth } from "@/lib/firebase"
import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from "firebase/auth"

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [user, setUser] = useState<User | null>();
  const [is_ready, setIsReady] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (curr_user) => {
      setUser(curr_user); setIsReady(true)
      SplashScreen.hideAsync();

      if (curr_user) {
        router.replace("/(app)");
      } else { router.replace("/(auth)/login"); }
    })
    return () => unsubscribe();
  }, []);

  if (!is_ready) return null;
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)"></Stack.Screen>
        <Stack.Screen name="(app)"></Stack.Screen>
      </Stack>
    </SafeAreaProvider>
  );
}
