import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CiStoButton } from '@/components/ci-sto-button';
import { Colors, Fonts, Spacing } from '@/constants/theme';

/**
 * Placeholder start screen. Replace it with the first screens from the
 * synthesis (deliverables/synthesis/).
 */
export default function StartScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.hero}>
        <Image
          source={require('@/assets/images/logo.png')}
          style={styles.logo}
          contentFit="contain"
          accessibilityLabel="Ci sto"
        />
        <Text style={styles.title}>Find plans and people.</Text>
        <Text style={styles.body}>
          Trips and events, with recommendations from people you trust.
        </Text>
      </View>
      <CiStoButton />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.cream,
    paddingHorizontal: Spacing.screen,
    paddingBottom: Spacing.screen,
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
    gap: 12,
  },
  logo: {
    width: 160,
    height: 127,
    marginBottom: 12,
  },
  title: {
    fontFamily: Fonts.display,
    fontSize: 30,
    letterSpacing: -0.5,
    color: Colors.ink,
  },
  body: {
    fontFamily: Fonts.body,
    fontSize: 15,
    color: Colors.muted,
  },
});
