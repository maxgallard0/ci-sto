import { StyleSheet, Text, View } from 'react-native';

import { Avatars, Colors, Fonts } from '@/constants/theme';

function initials(name: string | null | undefined) {
  if (!name) return '?';
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

/** Circle with initials. The colour comes from the avatar palette, picked by id. */
export function Avatar({ id, name, size = 40 }: { id: string; name?: string | null; size?: number }) {
  const index = [...id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % Avatars.length;
  return (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: Avatars[index] },
      ]}>
      <Text style={[styles.text, { fontSize: size * 0.38 }]}>{initials(name)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: 'center', justifyContent: 'center' },
  text: { fontFamily: Fonts.bodyExtraBold, color: Colors.ink },
});
