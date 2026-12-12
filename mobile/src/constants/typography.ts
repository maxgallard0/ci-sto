import { StyleSheet } from 'react-native';

import { Colors, Fonts } from '@/constants/theme';

export const Type = StyleSheet.create({
  title: { fontFamily: Fonts.display, fontSize: 30, letterSpacing: -0.5, color: Colors.ink },
  body: { fontFamily: Fonts.body, fontSize: 15, lineHeight: 21, color: Colors.muted },
  eyebrow: {
    fontFamily: Fonts.bodyExtraBold,
    fontSize: 12,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
    color: Colors.muted,
  },
});
