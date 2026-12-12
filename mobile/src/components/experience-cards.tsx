import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { formatPrice } from '@/lib/plans';
import { partnerMore, partnerStore } from '@/preview/partner';

/** STU-06: experiences run by Partners, on the plans feed. */
export function ExperienceCards() {
  const { experiences } = partnerMore.useSnapshot();
  const partnerName = partnerStore.useSnapshot().profile.name.trim() || 'Partner';
  if (!experiences.length) return null;
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Text style={styles.section}>Experiences</Text>
        <Badge label="Preview" tone="ink" />
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.list}>
        {experiences.map((e) => (
          <Pressable
            key={e.id}
            accessibilityRole="button"
            onPress={() => router.push({ pathname: '/experience', params: { eid: e.id } })}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
            <Text style={styles.title} numberOfLines={2}>
              {e.title}
            </Text>
            <Text style={styles.meta}>{partnerName}</Text>
            <Text style={styles.strong}>
              {formatPrice(e.priceCents)} · {e.duration}
            </Text>
            {e.reviews.length === 0 ? <Badge label="New on Ci sto" tone="lime" /> : null}
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  list: { gap: 10 },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink },
  card: {
    width: 220,
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 14,
    gap: 6,
    alignItems: 'flex-start',
  },
  pressed: { opacity: 0.7 },
  title: { fontFamily: Fonts.bodyExtraBold, fontSize: 16, color: Colors.ink },
  strong: { fontFamily: Fonts.bodyBold, fontSize: 14, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 13, color: Colors.muted },
});
