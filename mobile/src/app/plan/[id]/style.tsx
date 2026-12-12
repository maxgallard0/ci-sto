import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { ErrorState, Loading } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { saveSpendStyle } from '@/lib/extras';
import { getPlan } from '@/lib/plans';
import { useLoad } from '@/lib/use-load';
import { newId, parsePrice, SPEND_LABELS, type SpendStyle } from '@/preview/plan-extras';

type OptionDraft = { id: string; name: string; label: string; price: string };

/** ORG-01: the Organizer labels the trip by what it spends and saves on, and can split it into options. */
export default function SpendStyleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, error, loading, reload } = useLoad(useCallback(() => getPlan(id), [id]));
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
  return <SpendStyleForm planId={id} saved={data.plan.spend_style} />;
}

function SpendStyleForm({ planId, saved }: { planId: string; saved: SpendStyle | null }) {
  const [label, setLabel] = useState(saved?.label ?? '');
  const [own, setOwn] = useState(saved && !SPEND_LABELS.includes(saved.label as never) ? saved.label : '');
  const [options, setOptions] = useState<OptionDraft[]>(
    (saved?.options ?? []).map((o) => ({
      id: o.id,
      name: o.name,
      label: o.label,
      price: o.priceCents === null ? '' : String(o.priceCents / 100),
    })),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);

  const chosen = own.trim() || label;

  function setOption(optionId: string, patch: Partial<OptionDraft>) {
    setOptions((prev) => prev.map((o) => (o.id === optionId ? { ...o, ...patch } : o)));
  }

  async function save() {
    const next: Record<string, string> = {};
    if (!chosen) next.label = 'Choose a label or write your own.';
    options.forEach((o) => {
      if (!o.name.trim()) next[`${o.id}-name`] = 'Give this option a name.';
      if (parsePrice(o.price) === undefined) next[`${o.id}-price`] = 'Write a number, for example 180.';
    });
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaving(true);
    setFailed(null);
    try {
      await saveSpendStyle(planId, {
        label: chosen,
        options: options.map((o) => ({
          id: o.id,
          name: o.name.trim(),
          label: o.label.trim() || chosen,
          priceCents: parsePrice(o.price) ?? null,
        })),
      });
      router.back();
    } catch (e) {
      setFailed((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Screen footer={<Button label="Save" onPress={save} loading={saving} />}>
      <Button label="Cancel" variant="text" onPress={() => router.back()} />
      <Text style={Type.title}>Spending style</Text>
      <Text style={Type.body}>
        Say what the trip spends on and what it saves on. People with the same priorities find it and join.
      </Text>
      <View style={styles.chips}>
        {SPEND_LABELS.map((l) => (
          <Chip
            key={l}
            label={l}
            selected={!own.trim() && label === l}
            onPress={() => {
              setLabel(l);
              setOwn('');
            }}
          />
        ))}
      </View>
      <TextField
        label="OR WRITE YOUR OWN"
        value={own}
        onChangeText={setOwn}
        placeholder="Spend on the slopes, save on dinners"
        maxLength={60}
        error={errors.label}
      />

      <Text style={styles.section}>Options</Text>
      <Text style={Type.body}>
        Optional. Split the trip into options with their own label and price, for example a hostel and a hotel.
      </Text>
      {options.map((o, i) => (
        <View key={o.id} style={styles.card}>
          <Text style={styles.cardTitle}>Option {i + 1}</Text>
          <TextField
            label="NAME"
            value={o.name}
            onChangeText={(v) => setOption(o.id, { name: v })}
            placeholder="Hostel"
            maxLength={40}
            error={errors[`${o.id}-name`]}
          />
          <TextField
            label="LABEL"
            value={o.label}
            onChangeText={(v) => setOption(o.id, { label: v })}
            placeholder={chosen || 'Spend on food, save on sights'}
            maxLength={60}
          />
          <TextField
            label="PRICE PER PERSON (€)"
            value={o.price}
            onChangeText={(v) => setOption(o.id, { price: v })}
            placeholder="Leave empty if not confirmed"
            keyboardType="decimal-pad"
            error={errors[`${o.id}-price`]}
          />
          <Button
            label="Remove option"
            variant="text"
            onPress={() => setOptions((prev) => prev.filter((x) => x.id !== o.id))}
          />
        </View>
      ))}
      <Button
        label="Add an option"
        variant="text"
        onPress={() => setOptions((prev) => [...prev, { id: newId(), name: '', label: '', price: '' }])}
      />
      {failed ? <Notice>{failed}</Notice> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink, marginTop: 8 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 12,
  },
  cardTitle: { fontFamily: Fonts.bodyExtraBold, fontSize: 17, color: Colors.ink },
});
