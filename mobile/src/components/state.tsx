import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Colors, Fonts } from '@/constants/theme';

export function Loading() {
  return (
    <View style={styles.center}>
      <ActivityIndicator color={Colors.blue} />
    </View>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <View style={styles.center}>
      <Text style={styles.text}>{message}</Text>
      <Button label="Try again" variant="text" onPress={onRetry} />
    </View>
  );
}

export function Empty({ title, body }: { title: string; body?: string }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.title}>{title}</Text>
      {body ? <Text style={styles.text}>{body}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { paddingVertical: 48, alignItems: 'center', gap: 8 },
  empty: { paddingVertical: 32, gap: 6 },
  title: { fontFamily: Fonts.bodyExtraBold, fontSize: 17, color: Colors.ink },
  text: { fontFamily: Fonts.body, fontSize: 15, color: Colors.muted },
});
