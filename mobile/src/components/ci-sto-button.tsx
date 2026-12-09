import { Pressable, StyleSheet, Text } from 'react-native';

import { Colors, Fonts, Radius } from '@/constants/theme';

type Props = {
  label?: string;
  onPress?: () => void;
};

/** Main button: 56px, pill, ci-sto-red. Up to one per screen. */
export function CiStoButton({ label = 'Ci sto', onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <Text style={styles.label}>✓  {label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: Radius.pill,
    backgroundColor: Colors.ciStoRed,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  pressed: { opacity: 0.85 },
  label: {
    color: Colors.white,
    fontFamily: Fonts.bodyExtraBold,
    fontSize: 17,
  },
});
