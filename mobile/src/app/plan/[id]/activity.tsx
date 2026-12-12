import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { Colors, Fonts } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { parseIsoDate, toIsoDate } from '@/lib/plans';
import { supabase } from '@/lib/supabase';

function daysBetween(start: string, end: string) {
  const a = parseIsoDate(start);
  const b = parseIsoDate(end);
  if (!a || !b) return [];
  const days: string[] = [];
  for (let d = new Date(a); d <= b && days.length < 31; d.setDate(d.getDate() + 1)) {
    days.push(toIsoDate(d));
  }
  return days;
}

const chipDay = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

/** ORG-02 #1 and #3: add an activity with a day, a time and a place. The day is required. */
export default function AddActivity() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [days, setDays] = useState<string[]>([]);
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState('');
  const [title, setTitle] = useState('');
  const [place, setPlace] = useState('');
  const [errors, setErrors] = useState<{ day?: string; time?: string; title?: string }>({});
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase
      .from('plans')
      .select('starts_on, ends_on')
      .eq('id', id)
      .single()
      .then(({ data }) => {
        if (!data) return;
        const list = daysBetween(data.starts_on, data.ends_on);
        setDays(list);
        if (list.length === 1) setDay(list[0]);
      });
  }, [id]);

  async function save() {
    const next: typeof errors = {};
    if (!day) next.day = 'Choose the day of this activity.';
    if (time.trim() && !/^([01]?\d|2[0-3]):[0-5]\d$/.test(time.trim())) next.time = 'Use the format HH:MM, for example 09:30.';
    if (title.trim().length < 2) next.title = 'Write what the activity is.';
    setErrors(next);
    if (Object.keys(next).length) return;

    setSaving(true);
    setSaveError(null);
    const { error } = await supabase.from('plan_activities').insert({
      plan_id: id,
      day,
      starts_at: time.trim() || null,
      title: title.trim(),
      place: place.trim() || null,
    });
    setSaving(false);
    if (error) setSaveError('Could not add the activity. Try again.');
    else router.back();
  }

  return (
    <Screen footer={<Button label="Add to program" onPress={save} loading={saving} />}>
      <Button label="Cancel" variant="text" onPress={() => router.back()} />
      <Text style={Type.title}>Add activity</Text>
      {saveError ? <Notice>{saveError}</Notice> : null}
      <View style={styles.field}>
        <Text style={Type.eyebrow}>Day</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {days.map((value) => (
            <Chip
              key={value}
              label={chipDay.format(parseIsoDate(value)!)}
              selected={day === value}
              onPress={() => setDay(value)}
            />
          ))}
        </ScrollView>
        {errors.day ? <Text style={styles.error}>{errors.day}</Text> : null}
      </View>
      <TextField label="TIME (OPTIONAL)" value={time} onChangeText={setTime} placeholder="09:30" keyboardType="numbers-and-punctuation" error={errors.time} />
      <TextField label="ACTIVITY" value={title} onChangeText={setTitle} placeholder="Ski school" maxLength={80} error={errors.title} />
      <TextField label="PLACE (OPTIONAL)" value={place} onChangeText={setPlace} placeholder="Bormio 2000" maxLength={120} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  field: { gap: 8 },
  chips: { gap: 8 },
  error: { fontFamily: Fonts.bodyBold, fontSize: 13, color: Colors.ciStoRed },
});
