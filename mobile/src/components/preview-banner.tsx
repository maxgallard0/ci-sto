import { StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Colors, Fonts } from '@/constants/theme';

/**
 * Marks a screen or section that uses example data and does not save yet.
 * Remove it when the screen is connected to Supabase.
 */
export function PreviewBanner({ note = 'Example data. Nothing here is saved yet.' }: { note?: string }) {
  return (
    <View style={styles.row} accessibilityRole="text" accessibilityLabel={`Preview. ${note}`}>
      <Badge label="Preview" tone="ink" />
      <Text style={styles.note}>{note}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  note: { flex: 1, minWidth: 160, fontFamily: Fonts.body, fontSize: 13, color: Colors.muted },
});
