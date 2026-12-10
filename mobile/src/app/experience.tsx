import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { BackButton } from '@/components/back-button';
import { Button } from '@/components/button';
import { CiStoButton } from '@/components/ci-sto-button';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { Empty } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius, TouchTarget } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { loadCerchia } from '@/lib/cerchia';
import { formatPrice } from '@/lib/plans';
import { getMyProfile } from '@/lib/profile';
import { useSession } from '@/lib/session';
import { useLoad } from '@/lib/use-load';
import { partnerMore, partnerStore, type Experience } from '@/preview/partner';

function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/');
}

/** STU-06: a local experience run by a Partner, with reviews from my Cerchia first. */
export default function ExperienceScreen() {
  const { eid } = useLocalSearchParams<{ eid: string }>();
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const { data } = useLoad(
    useCallback(async () => {
      const [cerchia, profile] = await Promise.all([loadCerchia(me), getMyProfile(me)]);
      return { cerchia: new Set(cerchia.members.map((p) => p.id)), myName: profile.full_name ?? 'You' };
    }, [me]),
  );
  const experience = partnerMore.useSnapshot().experiences.find((e) => e.id === eid);
  const partnerName = partnerStore.useSnapshot().profile.name.trim() || 'Partner';
  const [score, setScore] = useState(0);
  const [text, setText] = useState('');

  if (!experience) {
    return (
      <Screen>
        <BackButton onPress={goBack} />
        <Empty title="This experience is not here anymore" />
      </Screen>
    );
  }

  const requested = Boolean(experience.requests[me]);
  const reviewed = experience.reviews.some((r) => r.byId === me);
  const fromCerchia = (id: string) => Boolean(data?.cerchia.has(id));
  const reviews = [...experience.reviews].sort((a, b) => Number(fromCerchia(b.byId)) - Number(fromCerchia(a.byId)));
  const average = reviews.length
    ? Math.round((reviews.reduce((n, r) => n + r.score, 0) / reviews.length) * 10) / 10
    : null;
  const update = (patch: (e: Experience) => Experience) =>
    partnerMore.set((s) => ({ ...s, experiences: s.experiences.map((e) => (e.id === experience.id ? patch(e) : e)) }));

  const footer = requested ? (
    <View style={styles.footer}>
      <Badge label="Request sent" tone="blue" />
    </View>
  ) : (
    <CiStoButton
      label="Ci sto"
      onPress={() => update((e) => ({ ...e, requests: { ...e.requests, [me]: data?.myName ?? 'You' } }))}
    />
  );

  return (
    <Screen footer={footer}>
      <BackButton onPress={goBack} />
      <PreviewBanner note="Experiences are not saved yet." />
      <Badge label="Experience" tone="ink" />
      <Text style={Type.title}>{experience.title}</Text>
      <Text style={styles.meta}>Run by {partnerName}</Text>
      <View style={styles.card}>
        <Text style={Type.eyebrow}>Price per person</Text>
        <Text style={styles.big}>{formatPrice(experience.priceCents)}</Text>
        <Text style={styles.body}>{experience.duration}</Text>
        <Text style={styles.body}>Included: {experience.included}</Text>
      </View>
      <Text style={styles.section}>Reviews</Text>
      {average === null ? (
        <Badge label="New on Ci sto" tone="lime" />
      ) : (
        <Text style={styles.strong}>
          {average} / 5 · {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
        </Text>
      )}
      {reviews.map((r) => (
        <View key={r.byId} style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.strong}>
              {r.byName} · {'★'.repeat(r.score)}
            </Text>
            {fromCerchia(r.byId) ? <Badge label="Your Cerchia" tone="blue" /> : null}
          </View>
          {r.text ? <Text style={styles.body}>{r.text}</Text> : null}
        </View>
      ))}
      {requested && !reviewed ? (
        <View style={styles.card}>
          <Text style={styles.strong}>Did you go? Write a review</Text>
          <View style={styles.row}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Pressable
                key={n}
                accessibilityRole="button"
                accessibilityLabel={`${n} ${n === 1 ? 'star' : 'stars'}`}
                onPress={() => setScore(n)}
                style={styles.star}>
                <Text style={[styles.starText, n <= score && styles.starOn]}>★</Text>
              </Pressable>
            ))}
          </View>
          <TextField
            label="REVIEW (OPTIONAL)"
            value={text}
            onChangeText={setText}
            placeholder="Great guide"
            maxLength={200}
          />
          <Button
            label="Save review"
            variant="text"
            disabled={!score}
            onPress={() =>
              update((e) => ({
                ...e,
                reviews: [...e.reviews, { byId: me, byName: data?.myName ?? 'You', score, text: text.trim() }],
              }))
            }
          />
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  footer: { alignItems: 'center', paddingVertical: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 6,
  },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink, marginTop: 8 },
  big: { fontFamily: Fonts.display, fontSize: 28, color: Colors.ink },
  strong: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  body: { fontFamily: Fonts.body, fontSize: 15, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
  star: { width: TouchTarget, height: TouchTarget, alignItems: 'center', justifyContent: 'center' },
  starText: { fontSize: 30, color: Colors.line },
  starOn: { color: Colors.ink },
});
