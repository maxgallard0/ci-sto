import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/avatar';
import { Colors, Fonts } from '@/constants/theme';

/** A person with avatar, name and a line under it. Tapping opens their profile. */
export function PersonRow({
  id,
  name,
  photo,
  detail,
  badge,
  action,
}: {
  id: string;
  name: string | null | undefined;
  photo?: string | null;
  detail?: string | null;
  badge?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push({ pathname: '/person/[id]', params: { id } })}
        style={styles.person}>
        <Avatar id={id} name={name} photo={photo} />
        <View style={styles.text}>
          <View style={styles.nameRow}>
            <Text style={styles.name} numberOfLines={1}>
              {name ?? 'New member'}
            </Text>
            {badge}
          </View>
          {detail ? <Text style={styles.detail}>{detail}</Text> : null}
        </View>
      </Pressable>
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44 },
  person: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  text: { flex: 1, gap: 2 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  name: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  detail: { fontFamily: Fonts.body, fontSize: 13, color: Colors.muted },
});
