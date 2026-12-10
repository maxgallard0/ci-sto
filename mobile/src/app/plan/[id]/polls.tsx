import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { getPlan } from '@/lib/plans';
import { useSession } from '@/lib/session';
import { useLoad } from '@/lib/use-load';
import { isClosed, results, timeLeft, usePolls, winner, type Poll } from '@/preview/group';

const kindLabel = { choice: 'Poll', activities: 'Activity vote', budget: 'Budget' } as const;

/** Group decisions for a plan: polls, activity votes and the group budget. */
export default function PollsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const { data } = useLoad(useCallback(() => getPlan(id, me), [id, me]));
  const polls = usePolls(id);
  const isOrganizer = data?.plan.organizer_id === me;
  const open = polls.filter((p) => !isClosed(p));
  const closed = polls.filter((p) => isClosed(p));
  const create = (kind: Poll['kind']) => router.push({ pathname: '/plan/[id]/poll-new', params: { id, kind } });

  return (
    <Screen>
      <Button label="Close" variant="text" onPress={() => router.back()} />
      <PreviewBanner note="Other people's votes are examples. Nothing is saved yet." />
      <Text style={Type.title}>Decide together</Text>
      <Text style={Type.body}>Vote on group choices instead of long discussions in the chat.</Text>
      <View style={styles.actions}>
        <Button label="New poll" onPress={() => create('choice')} />
        <Button label="Propose and vote on activities" variant="text" onPress={() => create('activities')} />
        {isOrganizer ? <Button label="Ask the group's budget" variant="text" onPress={() => create('budget')} /> : null}
      </View>

      <Text style={styles.section}>Open · {open.length}</Text>
      {open.length === 0 ? <Text style={Type.body}>No open polls.</Text> : null}
      {open.map((p) => (
        <PollRow key={p.id} poll={p} planId={id} />
      ))}
      {closed.length ? <Text style={styles.section}>Closed · {closed.length}</Text> : null}
      {closed.map((p) => (
        <PollRow key={p.id} poll={p} planId={id} />
      ))}
    </Screen>
  );
}

function PollRow({ poll, planId }: { poll: Poll; planId: string }) {
  const closed = isClosed(poll);
  const best = winner(poll);
  const { voters } = results(poll);
  const answered = poll.kind === 'budget' ? Object.keys(poll.budgets).length : voters;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/plan/[id]/poll', params: { id: planId, pid: poll.id } })}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.badges}>
        <Badge label={kindLabel[poll.kind]} tone="blue" />
        {poll.deadline && !closed ? <Badge label={timeLeft(poll.deadline)} tone="soft" /> : null}
        {poll.chosenId ? <Badge label="Decided" tone="lime" /> : null}
      </View>
      <Text style={styles.title}>{poll.question}</Text>
      <View style={styles.row}>
        <Text style={styles.meta}>
          {closed && best && poll.kind !== 'budget'
            ? `${poll.chosenId ? 'Chosen' : 'Won'}: ${best.label}`
            : answered === 0
              ? 'No answers yet'
              : `${answered} answered`}
        </Text>
        <Ionicons name="chevron-forward" size={20} color={Colors.muted} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  actions: { gap: 4, alignItems: 'flex-start' },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink, marginTop: 8 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 8,
  },
  pressed: { opacity: 0.85 },
  badges: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  title: { fontFamily: Fonts.bodyExtraBold, fontSize: 17, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted, flex: 1 },
});
