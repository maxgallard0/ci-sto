import { StyleSheet, Text, View } from 'react-native';

import { Chip } from '@/components/chip';
import { PreviewBanner } from '@/components/preview-banner';
import { TextField } from '@/components/text-field';
import { Colors, Fonts } from '@/constants/theme';
import { DIETS, needsStore } from '@/preview/needs';

/** ORG-07 #1 (preview): food needs and allergies on my profile. */
export function NeedsEditor() {
  const { mine } = needsStore.useSnapshot();
  const set = (patch: Partial<typeof mine>) => needsStore.set((s) => ({ ...s, mine: { ...s.mine, ...patch } }));
  return (
    <View style={styles.wrap}>
      <Text style={styles.section}>Food needs</Text>
      <PreviewBanner note="Not saved yet." />
      <Text style={styles.hint}>Organizers of your trips see them, so they can plan meals.</Text>
      <View style={styles.chips}>
        {DIETS.map((d) => (
          <Chip
            key={d}
            label={d}
            selected={mine.diets.includes(d)}
            onPress={() =>
              set({
                diets: mine.diets.includes(d) ? mine.diets.filter((x) => x !== d) : [...mine.diets, d],
              })
            }
          />
        ))}
      </View>
      <TextField
        label="ALLERGIES"
        value={mine.allergies}
        onChangeText={(v) => set({ allergies: v })}
        placeholder="Nuts, shellfish"
        maxLength={100}
      />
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
