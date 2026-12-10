import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { partnerStore, updateProfile } from '@/preview/partner';

/**
 * PAR-19: the Ci sto Partner Convent.
 * The team has not set a date or a city yet, so the screen says so instead of inventing one.
 */
export default function ConventScreen() {
  const { profile } = partnerStore.useSnapshot();
  const city = profile.city.trim();

  return (
    <Screen footer={profile.convent ? null : <Button label="Join" onPress={() => updateProfile({ convent: true })} />}>
      <Button label="Close" variant="text" onPress={() => router.back()} />
      <PreviewBanner note="Not saved yet." />
      <Text style={Type.title}>Partner Convent</Text>
      <Text style={Type.body}>
        Meet the Ci sto team and other Partners. Learn how trust and bookings work, and find new groups for the low
        season.
      </Text>
      <View style={styles.card}>
        <Text style={Type.eyebrow}>Next Convent</Text>
        <Text style={styles.title}>Date and city to be announced</Text>
        <Text style={styles.meta}>
          {profile.convent ? "You're on the list. We will tell you the date first." : 'Join to hear about it first.'}
        </Text>
        {profile.convent ? <Badge label="You joined" tone="lime" /> : null}
      </View>

      {profile.convent ? (
        <>
          <Text style={styles.section}>Partners in {city || 'your city'}</Text>
          <Text style={Type.body}>
            {city ? 'No other Partners here yet.' : 'Add your city in Profile to see the Partners near you.'}
          </Text>
          <Text style={styles.section}>Convent board</Text>
          <Text style={Type.body}>No posts yet. Partners will share news and questions here.</Text>
        </>
      ) : null}

      <Text style={styles.section}>How trust works on Ci sto</Text>
      <View style={styles.card}>
        <Text style={styles.strong}>Verified students</Text>
        <Text style={styles.meta}>Every student signs up with a university email.</Text>
        <Text style={styles.strong}>Paid places</Text>
        <Text style={styles.meta}>You see how many people in a group have paid before you confirm.</Text>
        <Text style={styles.strong}>House rules</Text>
        <Text style={styles.meta}>Each person accepts your rules before the stay.</Text>
        <Text style={styles.strong}>Ratings both ways</Text>
        <Text style={styles.meta}>You rate the group after the stay, and the group rates your place.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 6,
  },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink, marginTop: 8 },
  title: { fontFamily: Fonts.bodyExtraBold, fontSize: 19, color: Colors.ink },
  strong: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink, marginTop: 4 },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
});
