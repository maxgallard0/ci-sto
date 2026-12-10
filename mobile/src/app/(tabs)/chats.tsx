import { router } from 'expo-router';
import { useCallback } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Empty, ErrorState, Loading } from '@/components/state';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { formatMessageTime, listMyChats } from '@/lib/chat';
import { formatDateRange } from '@/lib/plans';
import { useSession } from '@/lib/session';
import { useLoad } from '@/lib/use-load';

/** One chat per plan I organize or joined. */
export default function ChatsScreen() {
  const { session } = useSession();
  const me = session?.user.id;
  const { data, error, loading, reload } = useLoad(useCallback(() => listMyChats(), []));

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={Type.title}>Chats</Text>
        {loading && !data ? <Loading /> : null}
        {error ? <ErrorState message={error} onRetry={reload} /> : null}
        {data && data.length === 0 ? (
          <Empty title="No chats yet" body="When an Organizer accepts you on a plan, its chat shows here." />
        ) : null}
        {data?.map((chat) => (
          <Pressable
            key={chat.plan_id}
            accessibilityRole="button"
            onPress={() => router.push({ pathname: '/plan/[id]/chat', params: { id: chat.plan_id } })}
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
            <View style={styles.top}>
              <Text style={styles.title} numberOfLines={1}>
                {chat.title}
              </Text>
              {chat.last_at ? <Text style={styles.time}>{formatMessageTime(chat.last_at)}</Text> : null}
            </View>
            <Text style={styles.meta}>
              {chat.city} · {formatDateRange(chat.starts_on, chat.starts_on)}
            </Text>
            <Text style={styles.preview} numberOfLines={1}>
              {chat.last_body
                ? chat.last_kind === 'system'
                  ? chat.last_body
                  : `${chat.last_user_id === me ? 'You' : (chat.last_author ?? 'Someone')}: ${chat.last_body}`
                : 'No messages yet'}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.cream },
  content: { padding: Spacing.screen, gap: 12 },
  row: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 14,
    gap: 4,
  },
  pressed: { opacity: 0.9 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { flex: 1, fontFamily: Fonts.bodyExtraBold, fontSize: 17, color: Colors.ink },
  time: { fontFamily: Fonts.body, fontSize: 12, color: Colors.muted },
  meta: { fontFamily: Fonts.body, fontSize: 13, color: Colors.muted },
  preview: { fontFamily: Fonts.body, fontSize: 15, color: Colors.ink },
});
