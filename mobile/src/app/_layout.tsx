import {
  BricolageGrotesque_600SemiBold,
  BricolageGrotesque_800ExtraBold,
} from '@expo-google-fonts/bricolage-grotesque';
import {
  Figtree_400Regular,
  Figtree_600SemiBold,
  Figtree_700Bold,
  Figtree_800ExtraBold,
} from '@expo-google-fonts/figtree';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { Colors } from '@/constants/theme';
import { SessionProvider, useSession } from '@/lib/session';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <SessionProvider>
      <RootStack />
    </SessionProvider>
  );
}

function RootStack() {
  const { session, loading } = useSession();
  const [fontsLoaded, fontError] = useFonts({
    BricolageGrotesque_600SemiBold,
    BricolageGrotesque_800ExtraBold,
    Figtree_400Regular,
    Figtree_600SemiBold,
    Figtree_700Bold,
    Figtree_800ExtraBold,
  });
  const ready = (fontsLoaded || fontError) && !loading;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.cream },
        }}>
        <Stack.Protected guard={!session}>
          <Stack.Screen name="index" />
          <Stack.Screen name="sign-in" />
          <Stack.Screen name="verify" />
        </Stack.Protected>
        <Stack.Protected guard={!!session}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="plan/new" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/index" />
          <Stack.Screen name="plan/[id]/activity" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/invite" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/chat" />
          <Stack.Screen name="plan/[id]/style" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/agree" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/deposit" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/change" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/needs" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/polls" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/poll-new" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/poll" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/tips" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/costs" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/album" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/rate" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/book" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/reward" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/save" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/routes" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan/[id]/kit" options={{ presentation: 'modal' }} />
          <Stack.Screen name="experience" />
          <Stack.Screen name="partner/new-item" options={{ presentation: 'modal' }} />
          <Stack.Screen name="quiz" options={{ presentation: 'modal' }} />
          <Stack.Screen name="plan-again" options={{ presentation: 'modal' }} />
          <Stack.Screen name="partner/index" />
          <Stack.Screen name="partner/offer" options={{ presentation: 'modal' }} />
          <Stack.Screen name="partner/group-offer" options={{ presentation: 'modal' }} />
          <Stack.Screen name="partner/booking" options={{ presentation: 'modal' }} />
          <Stack.Screen name="partner/convent" options={{ presentation: 'modal' }} />
          <Stack.Screen name="person/[id]" />
          <Stack.Screen name="add/[code]" />
        </Stack.Protected>
      </Stack>
    </>
  );
}
