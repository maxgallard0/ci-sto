import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { DateField } from '@/components/date-field';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { Colors, Fonts } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { LANGUAGES, MAX_LANGUAGES } from '@/lib/languages';
import { formatDateRange, parseIsoDate, today, toList } from '@/lib/plans';
import { supabase } from '@/lib/supabase';
import { exampleStillIn, newId, updateExtras, type PlanChange } from '@/preview/plan-extras';

/**
 * ORG-19 #1 and #2 (preview): when the Organizer changes the dates or the
 * place of a published plan, the change shows at the top of the plan and
 * everyone who joined is asked "Still in?".
 */
async function recordBigChanges(
  planId: string,
  before: { status: string; city: string; starts_on: string; ends_on: string },
  after: { city: string; starts_on: string; ends_on: string },
) {
  if (before.status !== 'published') return;
  const found: Pick<PlanChange, 'kind' | 'before' | 'after'>[] = [];
  if (before.starts_on !== after.starts_on || before.ends_on !== after.ends_on) {
    found.push({
      kind: 'dates',
      before: formatDateRange(before.starts_on, before.ends_on),
      after: formatDateRange(after.starts_on, after.ends_on),
    });
  }
  if (before.city !== after.city) found.push({ kind: 'place', before: before.city, after: after.city });
  if (!found.length) return;
  const { data } = await supabase.from('plan_members').select('user_id').eq('plan_id', planId).eq('status', 'accepted');
  const others = (data ?? []).map((r) => r.user_id as string);
  const at = new Date().toISOString();
  updateExtras(planId, (prev) => ({
    ...prev,
    changes: [
      ...found.map((c) => ({ ...c, id: newId(), note: '', big: true, at, answers: exampleStillIn(others) })),
      ...(prev.changes ?? []),
    ],
  }));
}

type Errors = Partial<Record<'title' | 'city' | 'starts' | 'ends' | 'price' | 'capacity', string>>;

/** Create a plan, or edit it when the route has ?id=. Saves as a draft first. */
export default function PlanForm() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const editing = Boolean(id);

  const [kind, setKind] = useState<'trip' | 'event'>('trip');
  const [title, setTitle] = useState('');
  const [city, setCity] = useState('');
  const [startsOn, setStartsOn] = useState('');
  const [endsOn, setEndsOn] = useState('');
  const [price, setPrice] = useState('');
  const [includes, setIncludes] = useState('');
  const [excludes, setExcludes] = useState('');
  const [capacity, setCapacity] = useState('');
  const [description, setDescription] = useState('');
  const [languages, setLanguages] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  // What the plan was before this edit, for ORG-19.
  const [original, setOriginal] = useState<{ status: string; city: string; starts_on: string; ends_on: string } | null>(
    null,
  );

  useEffect(() => {
    if (!id) return;
    supabase
      .from('plans')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data }) => {
        if (!data) return;
        setOriginal({ status: data.status, city: data.city, starts_on: data.starts_on, ends_on: data.ends_on });
        setKind(data.kind);
        setTitle(data.title);
        setCity(data.city);
        setStartsOn(data.starts_on);
        setEndsOn(data.ends_on);
        setPrice(data.price_cents === null ? '' : String(data.price_cents / 100));
        setIncludes((data.price_includes ?? []).join('\n'));
        setExcludes((data.price_excludes ?? []).join('\n'));
        setCapacity(data.capacity ? String(data.capacity) : '');
        setDescription(data.description ?? '');
        setLanguages(data.languages ?? []);
      });
  }, [id]);

  function validate() {
    const next: Errors = {};
    if (title.trim().length < 3) next.title = 'Write a title of at least 3 letters.';
    if (city.trim().length < 2) next.city = 'Write the city.';
    const start = parseIsoDate(startsOn.trim());
    const end = parseIsoDate((endsOn.trim() || startsOn).trim());
    if (!start) next.starts = 'Choose the first day.';
    else if (!editing && startsOn.trim() < today()) next.starts = 'The start date is in the past.';
    if (start && end && end < start) next.ends = 'The end date is before the start date.';
    if (price.trim() && !/^\d+([.,]\d{1,2})?$/.test(price.trim())) next.price = 'Write a number, for example 180.';
    if (capacity.trim() && !/^[1-9]\d*$/.test(capacity.trim())) next.capacity = 'Write a whole number, for example 12.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function save() {
    if (!validate()) return;
    setSaving(true);
    setSaveError(null);
    const values = {
      kind,
      title: title.trim(),
      city: city.trim(),
      starts_on: startsOn.trim(),
      ends_on: (endsOn.trim() || startsOn).trim(),
      price_cents: price.trim() ? Math.round(Number(price.trim().replace(',', '.')) * 100) : null,
      price_includes: toList(includes),
      price_excludes: toList(excludes),
      capacity: capacity.trim() ? Number(capacity.trim()) : null,
      description: description.trim() || null,
      languages,
    };
    const result = editing
      ? await supabase.from('plans').update(values).eq('id', id!).select('id').single()
      : await supabase.from('plans').insert(values).select('id').single();
    setSaving(false);
    if (result.error) {
      setSaveError('Could not save the plan. Try again.');
      return;
    }
    if (editing && original) recordBigChanges(id!, original, values);
    if (editing) router.back();
    else router.replace({ pathname: '/plan/[id]', params: { id: result.data.id } });
  }

  return (
    <Screen footer={<Button label={editing ? 'Save changes' : 'Save as draft'} onPress={save} loading={saving} />}>
      <Button label="Cancel" variant="text" onPress={() => router.back()} />
      <Text style={Type.title}>{editing ? 'Edit plan' : 'Create a plan'}</Text>
      {!editing ? (
        <Text style={Type.body}>It stays a draft until you publish it. Only you can see a draft.</Text>
      ) : null}
      {saveError ? <Notice>{saveError}</Notice> : null}
      <View style={styles.row}>
        <Chip label="Trip" selected={kind === 'trip'} onPress={() => setKind('trip')} />
        <Chip label="Event" selected={kind === 'event'} onPress={() => setKind('event')} />
      </View>
      <TextField
        label="TITLE"
        value={title}
        onChangeText={setTitle}
        placeholder="Ski weekend in Bormio"
        maxLength={80}
        error={errors.title}
      />
      <TextField
        label="CITY"
        value={city}
        onChangeText={setCity}
        placeholder="Bormio"
        maxLength={60}
        error={errors.city}
      />
      <View style={styles.row}>
        <View style={styles.half}>
          <DateField
            label="FROM"
            value={startsOn}
            onChange={(v) => {
              setStartsOn(v);
              if (endsOn && v && endsOn < v) setEndsOn('');
            }}
            min={editing ? undefined : today()}
            error={errors.starts}
          />
        </View>
        <View style={styles.half}>
          <DateField
            label="TO"
            value={endsOn}
            onChange={setEndsOn}
            placeholder="Same day"
            min={startsOn || (editing ? undefined : today())}
            error={errors.ends}
          />
        </View>
      </View>
      <TextField
        label="PRICE PER PERSON (€)"
        value={price}
        onChangeText={setPrice}
        placeholder="Leave empty if not confirmed"
        keyboardType="decimal-pad"
        error={errors.price}
      />
      <TextField
        label="INCLUDED IN THE PRICE"
        value={includes}
        onChangeText={setIncludes}
        placeholder={'One per line, for example:\nHostel, 2 nights\nSki pass'}
        multiline
        style={styles.multiline}
      />
      <TextField
        label="NOT INCLUDED"
        value={excludes}
        onChangeText={setExcludes}
        placeholder={'One per line, for example:\nTrain to Bormio\nDinners'}
        multiline
        style={styles.multiline}
      />
      <TextField
        label="PLACES (OPTIONAL)"
        value={capacity}
        onChangeText={setCapacity}
        placeholder="How many people can join"
        keyboardType="number-pad"
        error={errors.capacity}
      />
      {/* STU-05 */}
      <Text style={styles.label}>LANGUAGES THE GROUP SPEAKS (OPTIONAL)</Text>
      <View style={styles.chips}>
        {LANGUAGES.map((l) => (
          <Chip
            key={l}
            label={l}
            selected={languages.includes(l)}
            onPress={() =>
              setLanguages(
                languages.includes(l)
                  ? languages.filter((x) => x !== l)
                  : languages.length < MAX_LANGUAGES
                    ? [...languages, l]
                    : languages,
              )
            }
          />
        ))}
      </View>
      <TextField
        label="DESCRIPTION"
        value={description}
        onChangeText={setDescription}
        placeholder="What is the plan about?"
        multiline
        maxLength={2000}
        style={styles.multiline}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: { fontFamily: Fonts.bodyExtraBold, fontSize: 13, color: Colors.muted, letterSpacing: 0.3 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  row: { flexDirection: 'row', gap: 8 },
  half: { flex: 1 },
  multiline: { minHeight: 96, paddingTop: 12, textAlignVertical: 'top' },
});
