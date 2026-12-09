import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { Type } from '@/constants/typography';

export default function WelcomeScreen() {
  return (
    <Screen footer={<Button label="Get started" onPress={() => router.push('/sign-in')} />}>
      <View style={styles.hero}>
        <Image
          source={require('@/assets/images/logo.png')}
          style={styles.logo}
          contentFit="contain"
          accessibilityLabel="Ci sto"
        />
        <Text style={Type.title}>Find plans and people.</Text>
        <Text style={Type.body}>Trips and events, with recommendations from people you trust.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { flex: 1, justifyContent: 'center', gap: 12 },
  logo: { width: 160, height: 127, marginBottom: 12 },
});
