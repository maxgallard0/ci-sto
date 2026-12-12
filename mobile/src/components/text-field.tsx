import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { Colors, Fonts, Radius } from '@/constants/theme';

type Props = TextInputProps & { label: string; error?: string | null };

export function TextField({ label, error, style, ...input }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor={Colors.muted}
        style={[styles.input, error ? styles.inputError : null, style]}
        {...input}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 6 },
  label: { fontFamily: Fonts.bodyExtraBold, fontSize: 13, color: Colors.muted, letterSpacing: 0.3 },
  input: {
    minHeight: 48,
    borderRadius: Radius.sm,
    borderWidth: 1.5,
    borderColor: Colors.fieldBorder,
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    fontFamily: Fonts.body,
    fontSize: 16,
    color: Colors.ink,
  },
  inputError: { borderColor: Colors.ciStoRed },
  error: { fontFamily: Fonts.bodyBold, fontSize: 13, color: Colors.ciStoRed },
});
