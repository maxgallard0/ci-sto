import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Notice } from '@/components/notice';
import { TextField } from '@/components/text-field';
import { Colors, Fonts } from '@/constants/theme';
import { loadMyNeeds, saveMyNeeds } from '@/lib/plan-data';
import { DIETS, needsStore, type Needs } from '@/preview/needs';

/** ORG-07 #1: food needs and allergies on my profile. */
export function NeedsEditor() {
  const { mine } = needsStore.useSnapshot();
  const [allergies, setAllergies] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      loadMyNeeds().catch(() => {});
    }, []),
  );

  async function save(next: Needs, done?: string) {
    setMessage(null);
    try {
      await saveMyNeeds(next);
      if (done) setMessage(done);
    } catch {
      setMessage('Could not save. Check your connection and try again.');
      loadMyNeeds().catch(() => {});
    }
  }

  const typed = allergies ?? mine.allergies;
  return (
    <View style={styles.wrap}>
      <Text style={styles.section}>Food needs</Text>
      <Text style={styles.hint}>Only the Organizers of your trips see them, so they can plan meals.</Text>
      <View style={styles.chips}>
        {DIETS.map((d) => (
          <Chip
            key={d}
            label={d}
            selected={mine.diets.includes(d)}
            onPress={() =>
              save({
                ...mine,
                diets: mine.diets.includes(d) ? mine.diets.filter((x) => x !== d) : [...mine.diets, d],
              })
            }
          />
        ))}
      </View>
      <TextField
        label="ALLERGIES"
        value={typed}
        onChangeText={setAllergies}
        placeholder="Nuts, shellfish"
        maxLength={100}
      />
      {allergies !== null && allergies.trim() !== mine.allergies ? (
        <Button
          label="Save allergies"
          variant="text"
          onPress={() => {
            save({ ...mine, allergies: allergies.trim() }, 'Saved.');
            setAllergies(null);
          }}
        />
      ) : null}
      {message ? <Notice>{message}</Notice> : null}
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
});
