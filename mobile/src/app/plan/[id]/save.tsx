import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { ErrorState, Loading } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { formatPrice, getPlan, today } from '@/lib/plans';
import { useLoad } from '@/lib/use-load';
import { monthsUntil, moreStore, setMore, weeksUntil, type Habit } from '@/preview/more';
import { newId, parsePrice } from '@/preview/plan-extras';

/** STU-14: a personal plan to save for a trip. Only on this phone; nobody else sees it. */
export default function SaveScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, error, loading, reload } = useLoad(useCallback(() => getPlan(id), [id]));
  const habits = moreStore.useSnapshot().habits[id] ?? [];
  const [name, setName] = useState('');
  const [cost, setCost] = useState('');
  const [message, setMessage] = useState<string | null>(null);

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

  const { plan } = data;
  const price = plan.price_cents ?? 0;
  const weeks = weeksUntil(today(), plan.starts_on);
  const months = monthsUntil(today(), plan.starts_on);
  const perWeek = Math.ceil(price / weeks);
  const saved = habits.filter((h) => h.done).reduce((n, h) => n + h.monthlyCents * months, 0);
  const progress = price ? Math.min(1, saved / price) : 0;
  const ready = price > 0 && saved >= price;

  const setHabits = (update: (h: Habit[]) => Habit[]) =>
    setMore((s) => ({ ...s, habits: { ...s.habits, [id]: update(s.habits[id] ?? []) } }));

  function add() {
    const cents = parsePrice(cost);
    if (name.trim().length < 2) return setMessage('Write the habit, for example "Netflix".');
    if (!cents) return setMessage('Write how much it costs each month, for example 13.');
    setHabits((h) => [...h, { id: newId(), name: name.trim(), monthlyCents: cents, done: false }]);
    setName('');
    setCost('');
    setMessage(null);
  }

  return (
    <Screen>
      <Button label="Close" variant="text" onPress={() => router.back()} />
      <PreviewBanner note="Only on this phone. Nobody else sees it." />
      <Text style={Type.title}>Save for {plan.title}</Text>
      <View style={styles.card}>
        <Text style={Type.eyebrow}>The trip costs</Text>
        <Text style={styles.big}>{formatPrice(price)}</Text>
        <Text style={styles.body}>
          Save {formatPrice(perWeek)} a week for {weeks} {weeks === 1 ? 'week' : 'weeks'}.
        </Text>
        <View style={styles.bar}>
          <View style={[styles.fill, { width: `${Math.round(progress * 100)}%` }]} />
        </View>
        <Text style={styles.meta}>
          {formatPrice(Math.min(saved, price))} of {formatPrice(price)} saved
        </Text>
      </View>

      {ready ? (
        <View style={styles.ready}>
          <Text style={styles.readyText}>You&apos;re ready</Text>
          <Button label="Back to the plan to say Ci sto" onPress={() => router.back()} />
        </View>
      ) : null}

      <Text style={styles.section}>Ideas to save</Text>
      {habits.length === 0 ? (
        <Text style={Type.body}>Add things you pay for each month. You get ideas on what to pause.</Text>
      ) : null}
      {habits.map((h) => (
        <View key={h.id} style={styles.card}>
          <Text style={styles.strong}>
            Pause {h.name} for {months} {months === 1 ? 'month' : 'months'}
          </Text>
          <Text style={styles.meta}>Saves {formatPrice(h.monthlyCents * months)}</Text>
          <Button
            label={h.done ? 'Done' : 'Mark as done'}
            variant="text"
            onPress={() => setHabits((list) => list.map((x) => (x.id === h.id ? { ...x, done: !x.done } : x)))}
          />
        </View>
      ))}
      <TextField label="A HABIT" value={name} onChangeText={setName} placeholder="Netflix" maxLength={40} />
      <TextField
        label="COST EACH MONTH (€)"
        value={cost}
        onChangeText={setCost}
        placeholder="13"
        keyboardType="decimal-pad"
      />
      <Button label="Add" variant="text" onPress={add} />
      {message ? <Notice>{message}</Notice> : null}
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
  big: { fontFamily: Fonts.display, fontSize: 28, color: Colors.ink },
  strong: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  body: { fontFamily: Fonts.body, fontSize: 15, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
  bar: { height: 12, borderRadius: Radius.pill, backgroundColor: Colors.surface2, overflow: 'hidden', marginTop: 6 },
  fill: { height: 12, backgroundColor: Colors.lime },
  ready: { backgroundColor: Colors.lime, borderRadius: Radius.md, padding: 16, gap: 10 },
  readyText: { fontFamily: Fonts.display, fontSize: 26, color: Colors.ink },
});
