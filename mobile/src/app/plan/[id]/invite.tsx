import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/avatar';
import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { Empty, ErrorState, Loading } from '@/components/state';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { loadCerchia } from '@/lib/cerchia';
import { useSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';
import { useLoad } from '@/lib/use-load';

/** ORG-14 #1: the Organizer picks people from their Cerchia and invites them. */
export default function InviteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const { data, error, loading, reload } = useLoad(
    useCallback(async () => {
      const [cerchia, invites, members] = await Promise.all([
        loadCerchia(me),
        supabase.from('plan_invites').select('user_id').eq('plan_id', id),
        supabase.from('plan_members').select('user_id').eq('plan_id', id),
      ]);
      const taken = new Set([
        ...(invites.data ?? []).map((r) => r.user_id),
        ...(members.data ?? []).map((r) => r.user_id),
      ]);
      return cerchia.members.filter((p) => !taken.has(p.id));
    }, [id, me]),
  );
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  function toggle(personId: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(personId)) next.delete(personId);
      else next.add(personId);
      return next;
    });
  }

  async function send() {
    setSending(true);
    setSendError(null);
    const { error: insertError } = await supabase
      .from('plan_invites')
      .insert([...selected].map((user_id) => ({ plan_id: id, user_id })));
    setSending(false);
    if (insertError) setSendError('Could not send the invitations. Try again.');
    else router.back();
  }

  const count = selected.size;
  return (
    <Screen
      footer={
        <Button
          label={count === 1 ? 'Invite 1 person' : `Invite ${count} people`}
          onPress={send}
          loading={sending}
          disabled={count === 0}
        />
      }>
      <Button label="Cancel" variant="text" onPress={() => router.back()} />
      <Text style={Type.title}>Invite from your Cerchia</Text>
      <Text style={Type.body}>They get the plan with the &quot;Ci sto&quot; button. If they tap it, they are in.</Text>
      {sendError ? <Notice>{sendError}</Notice> : null}
      {loading && !data ? <Loading /> : null}
      {error ? <ErrorState message={error} onRetry={reload} /> : null}
      {data && data.length === 0 ? (
        <Empty title="Nobody to invite" body="Everyone in your Cerchia is invited already, or your Cerchia is empty." />
      ) : null}
      {data?.map((person) => {
        const on = selected.has(person.id);
        return (
          <Pressable
            key={person.id}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: on }}
            onPress={() => toggle(person.id)}
            style={[styles.row, on && styles.rowOn]}>
            <Avatar id={person.id} name={person.full_name} photo={person.avatar_url} />
            <View style={styles.text}>
              <Text style={styles.name}>{person.full_name ?? 'New member'}</Text>
              {person.university ? <Text style={styles.meta}>{person.university}</Text> : null}
            </View>
            <View style={[styles.box, on && styles.boxOn]}>{on ? <Text style={styles.tick}>✓</Text> : null}</View>
          </Pressable>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: Radius.sm,
    borderWidth: 1.5,
    borderColor: Colors.line,
    backgroundColor: Colors.white,
    minHeight: 56,
  },
  rowOn: { borderColor: Colors.blue },
  text: { flex: 1 },
  name: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 13, color: Colors.muted },
  box: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: Colors.fieldBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxOn: { backgroundColor: Colors.blue, borderColor: Colors.blue },
  tick: { color: Colors.white, fontFamily: Fonts.bodyExtraBold, fontSize: 15 },
});
