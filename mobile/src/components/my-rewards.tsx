import { StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { moreStore } from '@/preview/more';

/** STU-12 #2: rewards I got for saying "Ci sto" in time. */
export function MyRewards() {
  const rewards = moreStore.useSnapshot().myRewards;
  if (!rewards.length) return null;
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Text style={styles.section}>My rewards</Text>
        <Badge label="Preview" tone="ink" />
      </View>
      {rewards.map((r) => (
        <View key={r.at} style={styles.card}>
          <Text style={styles.strong}>{r.text}</Text>
          <Text style={styles.meta}>From {r.planTitle}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink },
  card: { backgroundColor: Colors.limeTint, borderRadius: Radius.md, padding: 14, gap: 2 },
  strong: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
});
