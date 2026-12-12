import { StyleSheet, Text, View } from 'react-native';

import { Colors, Fonts } from '@/constants/theme';

/** Notice: blue-tint box with blue-dark text. */
export function Notice({ children }: { children: string }) {
  return (
    <View style={styles.box}>
      <Text style={styles.text}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { backgroundColor: Colors.blueTint, borderRadius: 14, padding: 14 },
  text: { color: Colors.blueDark, fontFamily: Fonts.bodyBold, fontSize: 14 },
});
