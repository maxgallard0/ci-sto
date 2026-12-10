import { Pressable, StyleSheet, Text } from 'react-native';

import { Colors, Fonts, Radius, TouchTarget } from '@/constants/theme';

/** Filter chip: pill with a field-border outline. Selected: ink fill. */
export function Chip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.chip, selected && styles.selected]}>
      <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: TouchTarget,
    minWidth: TouchTarget,
    paddingHorizontal: 16,
    borderRadius: Radius.pill,
    borderWidth: 1.5,
    borderColor: Colors.fieldBorder,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: { backgroundColor: Colors.ink, borderColor: Colors.ink },
  label: { fontFamily: Fonts.bodyBold, fontSize: 13, color: Colors.ink },
  labelSelected: { color: Colors.white },
});
