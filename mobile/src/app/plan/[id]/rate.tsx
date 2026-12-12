import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { ErrorState, Loading } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius, TouchTarget } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { formatDay, getPlan, today } from '@/lib/plans';
import { useLoad } from '@/lib/use-load';
import { extrasStore } from '@/preview/plan-extras';
import { loadMyRating, saveRating, sendReport } from '@/lib/plan-data';
import { tripStore, type Rating } from '@/preview/trip';

const SCORES: Rating['score'][] = [1, 2, 3, 4, 5];

/** ORG-23: rate how a place treated the group, and report a problem privately. */
export default function RateScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, error, loading, reload } = useLoad(useCallback(() => getPlan(id), [id]));
  useFocusEffect(
    useCallback(() => {
      loadMyRating(id).catch(() => {});
    }, [id]),
  );
  const store = tripStore.useSnapshot();
  const offers = extrasStore.useSnapshot().offers.filter((o) => o.planId === id);
  const rating = store.ratings[id];
  const reports = store.reports[id] ?? [];
  const [placeInput, setPlace] = useState<string | null>(null);
  const [score, setScore] = useState<Rating['score'] | null>(null);
  const [reviewInput, setReview] = useState<string | null>(null);
  const [reporting, setReporting] = useState(false);
  const [report, setReport] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const place = placeInput ?? rating?.place ?? offers[0]?.partnerName ?? '';
  const review = reviewInput ?? rating?.review ?? '';

  if (loading && !data) {
    return (
      <Screen>
        <Loading />
      </Screen>
    );
  }
  if (error || !data) {
    return (
      <Screen>
        <Button label="Close" variant="text" onPress={() => router.back()} />
        <ErrorState message={error ?? 'This plan is not available.'} onRetry={reload} />
      </Screen>
    );
  }

  const ended = data.plan.ends_on < today();

  async function run(action: () => Promise<unknown>) {
    setFormError(null);
    try {
      await action();
      return true;
    } catch {
      setFormError('Could not save. Check your connection and try again.');
      return false;
    }
  }

  function rate(value: Rating['score']) {
    if (!place.trim()) return setFormError('Write the name of the place first.');
    setScore(value);
    run(() => saveRating(id, { place: place.trim(), score: value, review: review.trim() }));
  }

  function saveReview() {
    const value = score ?? rating?.score;
    if (!value) return;
    run(() => saveRating(id, { place: place.trim() || rating!.place, score: value, review: review.trim() }));
  }

  async function sendMyReport() {
    if (!report.trim()) return setFormError('Tell us what happened.');
    if (!place.trim()) return setFormError('Write the name of the place first.');
    if (await run(() => sendReport(id, place.trim(), report.trim()))) {
      setReport('');
      setReporting(false);
    }
  }

  const current = score ?? rating?.score ?? null;

  return (
    <Screen>
      <Button label="Close" variant="text" onPress={() => router.back()} />
      <Text style={Type.title}>How did the place treat you?</Text>
      <TextField label="PLACE" value={place} onChangeText={setPlace} placeholder="Hostel Alpina" maxLength={60} />
      {formError ? <Notice>{formError}</Notice> : null}

      {ended ? (
        <>
          <Text style={styles.label}>ONE TAP</Text>
          <View style={styles.stars}>
            {SCORES.map((n) => (
              <Pressable
                key={n}
                accessibilityRole="button"
                accessibilityLabel={`${n} of 5`}
                accessibilityState={{ selected: current === n }}
                onPress={() => rate(n)}
                style={styles.star}>
                <Ionicons name={current && n <= current ? 'star' : 'star-outline'} size={32} color={Colors.ink} />
              </Pressable>
            ))}
          </View>
          {current ? (
            <>
              <Text style={styles.success}>
                Thanks. Your rating is saved. Places will see ratings when Partner accounts open.
              </Text>
              <TextField
                label="REVIEW (OPTIONAL)"
                value={review}
                onChangeText={setReview}
                placeholder="Friendly staff, rooms as promised"
                maxLength={500}
                multiline
              />
              <Button label="Save review" variant="text" onPress={saveReview} disabled={!review.trim()} />
            </>
          ) : null}
        </>
      ) : (
        <Notice>{`You can rate the place when the plan ends, after ${formatDay(data.plan.ends_on)}.`}</Notice>
      )}

      <Text style={styles.section}>Something went wrong?</Text>
      <Text style={Type.body}>Tell Ci sto privately, during or after the plan. The place does not see it.</Text>
      {reports.map((r) => (
        <Text key={r.at} style={styles.meta}>
          Sent on {formatDay(r.at.slice(0, 10))}: &ldquo;{r.text}&rdquo;
        </Text>
      ))}
      {reporting ? (
        <View style={styles.card}>
          <TextField
            label="WHAT HAPPENED"
            value={report}
            onChangeText={setReport}
            placeholder="Our rooms were not ready"
            maxLength={1000}
            multiline
          />
          <View style={styles.row}>
            <Button label="Send privately" onPress={sendMyReport} />
            <Button label="Cancel" variant="text" onPress={() => setReporting(false)} />
          </View>
        </View>
      ) : (
        <Button label="Report a problem" variant="text" onPress={() => setReporting(true)} />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: { fontFamily: Fonts.bodyExtraBold, fontSize: 13, color: Colors.muted, letterSpacing: 0.3 },
  stars: { flexDirection: 'row', gap: 4 },
  star: { width: TouchTarget + 4, height: TouchTarget + 4, alignItems: 'center', justifyContent: 'center' },
  success: { fontFamily: Fonts.bodyBold, fontSize: 14, color: Colors.success },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink, marginTop: 8 },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 8,
  },
  row: { flexDirection: 'row', gap: 8, alignItems: 'center' },
});
