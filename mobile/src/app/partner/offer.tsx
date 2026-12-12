import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { Empty, ErrorState, Loading } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { formatDateRange, listPublishedPlans } from '@/lib/plans';
import { useLoad } from '@/lib/use-load';
import { extrasStore, newId, parsePrice } from '@/preview/plan-extras';

/** PAR-02 #1: the Partner makes an offer for a published student trip. */
export default function NewOffer() {
  const { data, error, loading, reload } = useLoad(useCallback(() => listPublishedPlans(), []));
  const [planId, setPlanId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [price, setPrice] = useState('');
  const [min, setMin] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  function save() {
    const plan = data?.find((p) => p.id === planId);
    const cents = parsePrice(price);
    if (!plan) return setFormError('Choose the trip.');
    if (title.trim().length < 3) return setFormError('Write a title for the offer.');
    if (cents === undefined) return setFormError('Write the price as a number, for example 25.');
    if (min.trim() && !/^[1-9]\d*$/.test(min.trim())) return setFormError('Write the minimum as a whole number.');
    extrasStore.set((s) => ({
      ...s,
      offers: [
        {
          id: newId(),
          planId: plan.id,
          planTitle: plan.title,
          partnerName: s.partnerName.trim() || 'Partner',
          title: title.trim(),
          details: details.trim(),
          priceCents: cents,
          minPeople: min.trim() ? Number(min.trim()) : null,
          createdAt: new Date().toISOString(),
        },
        ...s.offers,
      ],
    }));
    router.back();
  }

  return (
    <Screen footer={<Button label="Publish the offer" onPress={save} />}>
      <Button label="Cancel" variant="text" onPress={() => router.back()} />
      <PreviewBanner />
      <Text style={Type.title}>Make an offer</Text>
      <Text style={styles.label}>FOR WHICH TRIP?</Text>
      {loading && !data ? <Loading /> : null}
      {error ? <ErrorState message={error} onRetry={reload} /> : null}
      {data && data.length === 0 ? (
        <Empty title="No trips yet" body="When students publish a trip, it shows here." />
      ) : null}
      {data?.map((p) => (
        <Pressable
          key={p.id}
          accessibilityRole="button"
          accessibilityState={{ selected: planId === p.id }}
          onPress={() => setPlanId(p.id)}
          style={[styles.plan, planId === p.id && styles.planSelected]}>
          <Text style={styles.planTitle}>{p.title}</Text>
          <Text style={styles.meta}>
            {p.city} · {formatDateRange(p.starts_on, p.ends_on)} · {p.going_count} going
          </Text>
        </Pressable>
      ))}
      <TextField
        label="TITLE"
        value={title}
        onChangeText={setTitle}
        placeholder="2 nights with breakfast"
        maxLength={60}
      />
      <TextField
        label="DETAILS"
        value={details}
        onChangeText={setDetails}
        placeholder="Rooms for 4 to 6, ski storage, late check-in"
        maxLength={300}
        multiline
      />
      <View style={styles.row}>
        <View style={styles.half}>
          <TextField
            label="PRICE PER PERSON (€)"
            value={price}
            onChangeText={setPrice}
            placeholder="25"
            keyboardType="decimal-pad"
          />
        </View>
        <View style={styles.half}>
          <TextField
            label="MINIMUM PEOPLE"
            value={min}
            onChangeText={setMin}
            placeholder="Optional"
            keyboardType="number-pad"
          />
        </View>
      </View>
      {formError ? <Notice>{formError}</Notice> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: { fontFamily: Fonts.bodyExtraBold, fontSize: 13, color: Colors.muted, letterSpacing: 0.3 },
  plan: {
    backgroundColor: Colors.white,
    borderRadius: Radius.sm,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 14,
    gap: 2,
  },
  planSelected: { borderColor: Colors.blue },
  planTitle: { fontFamily: Fonts.bodyExtraBold, fontSize: 16, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
});
