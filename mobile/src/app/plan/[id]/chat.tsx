import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { ErrorState, Loading } from '@/components/state';
import { Colors, Fonts, Radius, Spacing, TouchTarget } from '@/constants/theme';
import { formatMessageTime, listMessages, sendMessage, subscribeToMessages, type Message } from '@/lib/chat';
import { useSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';
import { useLoad } from '@/lib/use-load';

function goBack(id: string) {
  if (router.canGoBack()) router.back();
  else router.replace({ pathname: '/plan/[id]', params: { id } });
}

/** ORG-18: the plan chat for the Organizer and everyone who joined. */
export default function PlanChat() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useSession();
  const me = session?.user.id;
  const { data, error, loading, reload } = useLoad(
    useCallback(async () => {
      const allowed = await supabase.rpc('can_chat', { p_plan_id: id });
      if (allowed.error) throw allowed.error;
      if (!allowed.data) throw new Error('not a member');
      const [plan, messages, members] = await Promise.all([
        supabase.from('plans').select('title, organizer_id').eq('id', id).single(),
        listMessages(id),
        supabase
          .from('plan_members')
          .select('user_id, profile:profiles(full_name)')
          .eq('plan_id', id)
          .eq('status', 'accepted'),
      ]);
      if (plan.error) throw plan.error;
      const names = new Map<string, string>();
      for (const m of (members.data ?? []) as unknown as { user_id: string; profile: { full_name: string | null } | null }[]) {
        names.set(m.user_id, m.profile?.full_name ?? 'New member');
      }
      const orgId = plan.data.organizer_id as string;
      if (orgId && !names.has(orgId)) {
        const { data: orgProfile } = await supabase.from('profiles').select('full_name').eq('id', orgId).single();
        names.set(orgId, orgProfile?.full_name ?? 'Organizer');
      }
      return { title: plan.data.title as string, organizerId: orgId, messages, names };
    }, [id]),
  );
  // Messages that arrived or were sent after the last load.
  const [live, setLive] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const add = useCallback((message: Message) => {
    setLive((prev) => (prev.some((m) => m.id === message.id) ? prev : [...prev, message]));
  }, []);

  useEffect(() => subscribeToMessages(id, add), [id, add]);

  async function send() {
    const body = text.trim();
    if (!body) return;
    setSending(true);
    setSendError(null);
    try {
      add(await sendMessage(id, body));
      setText('');
    } catch {
      setSendError('Could not send. Try again.');
    } finally {
      setSending(false);
    }
  }

  const newestFirst = useMemo(() => {
    const loaded = data?.messages ?? [];
    const seen = new Set(loaded.map((m) => m.id));
    const all = [...loaded, ...live.filter((m) => !seen.has(m.id))];
    return all.sort((a, b) => b.id - a.id);
  }, [data, live]);

  if (loading && !data) {
    return (
      <SafeAreaView style={styles.safe}>
        <Loading />
      </SafeAreaView>
    );
  }
  if (error || !data) {
    return (
      <SafeAreaView style={styles.safe}>
        <Button label="Back" variant="text" onPress={() => goBack(id)} />
        <ErrorState message="You can see this chat only if you joined the plan." onRetry={reload} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safe}>
      <View style={styles.header}>
        <Button label="Back" variant="text" onPress={() => goBack(id)} />
        <Text style={styles.title} numberOfLines={1}>
          {data.title}
        </Text>
      </View>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <FlatList
          inverted
          data={newestFirst}
          keyExtractor={(m) => String(m.id)}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Text style={styles.empty}>No messages yet. Say hi to the group.</Text>
            </View>
          }
          renderItem={({ item }) => {
            if (item.kind === 'system') {
              return (
                <View style={styles.system}>
                  <Text style={styles.systemText}>{item.body}</Text>
                </View>
              );
            }
            const mine = item.user_id === me;
            const author = item.user_id ? data.names.get(item.user_id) ?? 'Former member' : 'Former member';
            const isOrganizer = item.user_id === data.organizerId;
            return (
              <View style={[styles.bubbleRow, mine && styles.bubbleRowMine]}>
                <View style={[styles.bubble, mine ? styles.mine : styles.theirs]}>
                  {!mine ? (
                    <Text style={styles.author}>
                      {author}
                      {isOrganizer ? ' · Organizer' : ''}
                    </Text>
                  ) : null}
                  <Text style={[styles.body, mine && styles.bodyMine]}>{item.body}</Text>
                  <Text style={[styles.time, mine && styles.timeMine]}>{formatMessageTime(item.created_at)}</Text>
                </View>
              </View>
            );
          }}
        />
        {sendError ? (
          <View style={styles.errorWrap}>
            <Notice>{sendError}</Notice>
          </View>
        ) : null}
        <SafeAreaView edges={['bottom']} style={styles.composer}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Write to the group"
            placeholderTextColor={Colors.muted}
            style={styles.input}
            multiline
            maxLength={2000}
            onSubmitEditing={send}
            submitBehavior="submit"
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Send"
            disabled={sending || !text.trim()}
            onPress={send}
            style={[styles.send, (sending || !text.trim()) && styles.sendDisabled]}>
            <Ionicons name="arrow-up" size={22} color={Colors.white} />
          </Pressable>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.cream },
  flex: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.chat,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  title: { flex: 1, fontFamily: Fonts.bodyExtraBold, fontSize: 17, color: Colors.ink },
  list: { padding: Spacing.chat, gap: 8 },
  emptyWrap: { transform: [{ scaleY: -1 }], paddingVertical: 32 },
  empty: { fontFamily: Fonts.body, fontSize: 15, color: Colors.muted, textAlign: 'center' },
  system: {
    alignSelf: 'center',
    backgroundColor: Colors.blueTint,
    borderRadius: Radius.pill,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  systemText: { fontFamily: Fonts.bodyBold, fontSize: 13, color: Colors.blueDark },
  bubbleRow: { flexDirection: 'row' },
  bubbleRowMine: { justifyContent: 'flex-end' },
  bubble: { maxWidth: '80%', borderRadius: 18, paddingVertical: 8, paddingHorizontal: 12, gap: 2 },
  mine: { backgroundColor: Colors.blue, borderBottomRightRadius: 6 },
  theirs: { backgroundColor: Colors.white, borderWidth: 1, borderColor: Colors.line, borderBottomLeftRadius: 6 },
  author: { fontFamily: Fonts.bodyExtraBold, fontSize: 12, color: Colors.muted },
  body: { fontFamily: Fonts.body, fontSize: 15, lineHeight: 20, color: Colors.ink },
  bodyMine: { color: Colors.white },
  time: { fontFamily: Fonts.body, fontSize: 11, color: Colors.muted, alignSelf: 'flex-end' },
  timeMine: { color: Colors.blueTint },
  errorWrap: { paddingHorizontal: Spacing.chat },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    paddingHorizontal: Spacing.chat,
    paddingTop: 8,
    paddingBottom: 8,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.line,
  },
  input: {
    flex: 1,
    minHeight: TouchTarget,
    maxHeight: 120,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: Colors.fieldBorder,
    paddingHorizontal: 16,
    paddingTop: 11,
    paddingBottom: 11,
    fontFamily: Fonts.body,
    fontSize: 15,
    color: Colors.ink,
  },
  send: {
    width: TouchTarget,
    height: TouchTarget,
    borderRadius: TouchTarget / 2,
    backgroundColor: Colors.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendDisabled: { opacity: 0.5 },
});
