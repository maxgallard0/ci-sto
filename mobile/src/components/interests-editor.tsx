import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { TextField } from '@/components/text-field';
import { Colors, Fonts } from '@/constants/theme';
import { INTERESTS, MAX_INTERESTS, saveMyInterests } from '@/lib/interests';

/** STU-02 #3, STU-04, STU-07 #4: the Student picks their interests. Saved on the profile. */
export function InterestsEditor({
  userId,
  saved,
  onSaved,
}: {
  userId: string;
  saved: string[];
  onSaved: (interests: string[]) => void;
}) {
  const [draft, setDraft] = useState<string[] | null>(null);
  const [own, setOwn] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const picked = draft ?? saved;
  const extra = picked.filter((i) => !INTERESTS.some((x) => x.toLowerCase() === i.toLowerCase()));
  const changed = draft !== null && [...draft].sort().join('|') !== [...saved].sort().join('|');

  function toggle(interest: string) {
    setMessage(null);
    const has = picked.some((i) => i.toLowerCase() === interest.toLowerCase());
    if (!has && picked.length >= MAX_INTERESTS) {
      setMessage(`You can pick up to ${MAX_INTERESTS}.`);
      return;
    }
    setDraft(has ? picked.filter((i) => i.toLowerCase() !== interest.toLowerCase()) : [...picked, interest]);
  }

  function addOwn() {
    const value = own.trim();
    if (!value) return;
    if (!picked.some((i) => i.toLowerCase() === value.toLowerCase())) toggle(value);
    setOwn('');
  }

  async function save() {
    if (!draft) return;
    setBusy(true);
    setMessage(null);
    try {
      await saveMyInterests(userId, draft);
      onSaved(draft);
      setDraft(null);
      setMessage('Interests saved.');
    } catch {
      setMessage('Could not save your interests. Try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.wrap}>
      <Text style={styles.section}>Your interests</Text>
      <Text style={styles.hint}>They help you find plans and people you have something in common with.</Text>
      <View style={styles.chips}>
        {[...INTERESTS, ...extra].map((i) => (
          <Chip
            key={i}
            label={i}
            selected={picked.some((p) => p.toLowerCase() === i.toLowerCase())}
            onPress={() => toggle(i)}
          />
        ))}
      </View>
      <View style={styles.row}>
        <View style={styles.flex}>
          <TextField
            label="ADD YOUR OWN"
            value={own}
            onChangeText={setOwn}
            placeholder="Climbing"
            maxLength={30}
            onSubmitEditing={addOwn}
            returnKeyType="done"
          />
        </View>
        <Button label="Add" variant="text" onPress={addOwn} disabled={!own.trim()} />
      </View>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      <Button label="Save interests" onPress={save} loading={busy} disabled={!changed} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 12 },
  section: {
    fontFamily: Fonts.bodyExtraBold,
    fontSize: 18,
    color: Colors.ink,
    marginTop: 8,
  },
  hint: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  flex: { flex: 1 },
  message: { fontFamily: Fonts.bodyBold, fontSize: 14, color: Colors.blueDark },
});
