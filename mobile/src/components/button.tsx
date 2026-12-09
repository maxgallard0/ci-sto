import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { Colors, Fonts, Radius, TouchTarget } from '@/constants/theme';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: 'secondary' | 'text';
  disabled?: boolean;
  loading?: boolean;
};

/**
 * Secondary button (48px, pill, blue) and text button (blue text).
 * For the main "Ci sto" action, use CiStoButton.
 */
export function Button({ label, onPress, variant = 'secondary', disabled, loading }: Props) {
  const isText = variant === 'text';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading }}
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        isText ? styles.text : styles.secondary,
        (disabled || loading) && styles.disabled,
        pressed && styles.pressed,
      ]}>
      {loading ? (
        <ActivityIndicator color={isText ? Colors.blue : Colors.white} />
      ) : (
        <Text style={isText ? styles.textLabel : styles.secondaryLabel}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  secondary: {
    height: 48,
    borderRadius: Radius.pill,
    backgroundColor: Colors.blue,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  secondaryLabel: { color: Colors.white, fontFamily: Fonts.bodyExtraBold, fontSize: 15 },
  text: {
    alignSelf: 'flex-start',
    minHeight: TouchTarget,
    minWidth: TouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  textLabel: { color: Colors.blue, fontFamily: Fonts.bodyBold, fontSize: 15 },
  disabled: { opacity: 0.5 },
  pressed: { opacity: 0.85 },
});
