import { StyleSheet, Text, View } from 'react-native';

import { Colors, Fonts, Radius } from '@/constants/theme';

const tones = {
  ink: { bg: Colors.ink, fg: Colors.white },
  lime: { bg: Colors.lime, fg: Colors.ink },
  blue: { bg: Colors.blueTint, fg: Colors.blueDark },
  soft: { bg: Colors.limeTint, fg: Colors.limeInk },
} as const;

export function Badge({ label, tone = 'blue' }: { label: string; tone?: keyof typeof tones }) {
  return (
    <View style={[styles.badge, { backgroundColor: tones[tone].bg }]}>
      <Text style={[styles.text, { color: tones[tone].fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: Radius.pill,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  text: { fontFamily: Fonts.bodyBold, fontSize: 13 },
});
