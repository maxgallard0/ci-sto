import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet } from 'react-native';

import { Colors, TouchTarget } from '@/constants/theme';

/** Back button: 44px circle. White on cream, surface-2 on white. */
export function BackButton({ onPress, onWhite }: { onPress: () => void; onWhite?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Back"
      hitSlop={4}
      onPress={onPress}
      style={({ pressed }) => [styles.circle, onWhite && styles.onWhite, pressed && styles.pressed]}>
      <Ionicons name="chevron-back" size={24} color={Colors.ink} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: TouchTarget,
    height: TouchTarget,
    borderRadius: TouchTarget / 2,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  onWhite: { backgroundColor: Colors.surface2 },
  pressed: { opacity: 0.7 },
});
