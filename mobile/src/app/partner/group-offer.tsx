import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Notice } from '@/components/notice';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { today } from '@/lib/plans';
import { newId, parsePrice } from '@/preview/plan-extras';
import {
  addExampleBookings,
  addPastExample,
  hasRules,
  offerPriceLabel,
  partnerStore,
  RULE_KEYS,
  RULE_LABELS,
  WEEKDAYS,
  type GroupOffer,
  type Weekday,
} from '@/preview/partner';

/** PAR-03: publish a group offer on the days I choose. PAR-15: group size and house rules on the offer. */
export default function GroupOfferScreen() {
  const { profile, bookings } = partnerStore.useSnapshot();
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [days, setDays] = useState<Weekday[]>([]);
  const [mode, setMode] = useState<'price' | 'discount'>('price');
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const whole = (v: string) => (v.trim() === '' ? null : /^[1-9]\d*$/.test(v.trim()) ? Number(v.trim()) : undefined);
  const cents = mode === 'price' ? parsePrice(price) : null;
  const pct = mode === 'discount' ? whole(discount) : null;
  const preview = {
    priceCents: cents ?? null,
    discountPct: pct ?? null,
  };

  function publish() {
    if (title.trim().length < 3) return setFormError('Write a title for the offer.');
    // PAR-03 #3
    if (!days.length) return setFormError('Choose the days of your offer');
    if (mode === 'price' && (cents === undefined || cents === null))
      return setFormError('Write the price per person, for example 25.');
    if (mode === 'discount' && (pct === undefined || pct === null || pct > 90))
      return setFormError('Write the discount as a number from 1 to 90.');
    const minGroup = whole(min);
    const maxGroup = whole(max);
    // PAR-03 #4
    if (minGroup === null) return setFormError('Add the minimum group size');
    if (minGroup === undefined || maxGroup === undefined)
      return setFormError('Write the group sizes as whole numbers.');
    if (maxGroup !== null && maxGroup < minGroup)
      return setFormError('The largest group must be bigger than the minimum.');

    const offer: GroupOffer = {
      id: newId(),
      title: title.trim(),
      details: details.trim(),
      days: WEEKDAYS.filter((d) => days.includes(d)),
      priceCents: mode === 'price' ? (cents ?? null) : null,
      discountPct: mode === 'discount' ? (pct ?? null) : null,
      minGroup,
      maxGroup,
      createdAt: new Date().toISOString(),
    };
    const firstOffer = !bookings.some((b) => b.example);
    partnerStore.set((s) => ({ ...s, offers: [offer, ...s.offers] }));
    if (firstOffer) {
      addExampleBookings(offer, today());
      addPastExample(offer, today());
    }
    router.back();
  }

  return (
    <Screen footer={<Button label="Publish" onPress={publish} />}>
      <Button label="Cancel" variant="text" onPress={() => router.back()} />
      <PreviewBanner note="Not saved yet. Your first offer adds example requests, so you can try Bookings." />
      <Text style={Type.title}>New group offer</Text>
      <TextField
        label="TITLE"
        value={title}
        onChangeText={setTitle}
        placeholder="Group dinner on quiet nights"
        maxLength={60}
      />
      <TextField
        label="WHAT IS INCLUDED (OPTIONAL)"
        value={details}
        onChangeText={setDetails}
        placeholder="Pizza and a drink each"
        maxLength={160}
      />
      <Text style={styles.label}>DAYS</Text>
      <View style={styles.chips}>
        {WEEKDAYS.map((d) => (
          <Chip
            key={d}
            label={d}
            selected={days.includes(d)}
            onPress={() => setDays(days.includes(d) ? days.filter((x) => x !== d) : [...days, d])}
          />
        ))}
      </View>
      <Text style={styles.label}>GROUP PRICE</Text>
      <View style={styles.chips}>
        <Chip label="Price per person" selected={mode === 'price'} onPress={() => setMode('price')} />
        <Chip label="Discount" selected={mode === 'discount'} onPress={() => setMode('discount')} />
      </View>
      {mode === 'price' ? (
        <TextField
          label="PRICE PER PERSON (€)"
          value={price}
          onChangeText={setPrice}
          placeholder="25"
          keyboardType="decimal-pad"
        />
      ) : (
        <TextField
          label="DISCOUNT (%)"
          value={discount}
          onChangeText={setDiscount}
          placeholder="20"
          keyboardType="number-pad"
          maxLength={2}
        />
      )}
      <View style={styles.row}>
        <View style={styles.flex}>
          <TextField
            label="MINIMUM GROUP"
            value={min}
            onChangeText={setMin}
            placeholder="6"
            keyboardType="number-pad"
            maxLength={3}
          />
        </View>
        <View style={styles.flex}>
          <TextField
            label="MAXIMUM GROUP"
            value={max}
            onChangeText={setMax}
            placeholder="20"
            keyboardType="number-pad"
            maxLength={3}
          />
        </View>
      </View>

      {/* PAR-03 #1: preview as students see it */}
      <Text style={styles.label}>HOW STUDENTS SEE IT</Text>
      <View style={styles.card}>
        <Text style={styles.meta}>{profile.name.trim() || 'Your place'}</Text>
        <Text style={styles.title}>{title.trim() || 'Title of the offer'}</Text>
        {details.trim() ? <Text style={styles.body}>{details.trim()}</Text> : null}
        <Text style={styles.strong}>{offerPriceLabel(preview)}</Text>
        <Text style={styles.meta}>
          {days.length ? WEEKDAYS.filter((d) => days.includes(d)).join(', ') : 'Days not chosen'}
          {whole(min) ? ` · Groups of ${whole(min)}${whole(max) ? ` to ${whole(max)}` : ' or more'}` : ''}
        </Text>
        {hasRules(profile.rules) ? (
          <View style={styles.rules}>
            <Badge label="House rules" tone="soft" />
            {RULE_KEYS.filter((k) => profile.rules[k].trim()).map((k) => (
              <Text key={k} style={styles.meta}>
                {RULE_LABELS[k]}: {profile.rules[k].trim()}
              </Text>
            ))}
          </View>
        ) : (
          <Text style={styles.meta}>No house rules yet. Add them in Profile.</Text>
        )}
      </View>
      {formError ? <Notice>{formError}</Notice> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: { fontFamily: Fonts.bodyExtraBold, fontSize: 13, color: Colors.muted, letterSpacing: 0.3 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  row: { flexDirection: 'row', gap: 12 },
  flex: { flex: 1 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 6,
  },
  rules: { gap: 4, marginTop: 4, alignItems: 'flex-start' },
  title: { fontFamily: Fonts.bodyExtraBold, fontSize: 19, color: Colors.ink },
  strong: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  body: { fontFamily: Fonts.body, fontSize: 15, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
});
