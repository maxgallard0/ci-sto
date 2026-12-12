import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Notice } from '@/components/notice';
import { Button } from '@/components/button';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import { saveIcebreaker, usePlanGroup } from '@/lib/group';
import { groupStore, isClosed, timeLeft, usePolls, winner } from '@/preview/group';

/**
 * Pinned at the top of the plan chat: the Organizer's ice-breaker
 * (STU-19 #3, ORG-20 #4) and the group's polls (STU-20).
 */
export function ChatPinned({ planId, isOrganizer }: { planId: string; isOrganizer: boolean }) {
  usePlanGroup(planId);
  const icebreaker = groupStore.useSnapshot().icebreakers[planId];
  const polls = usePolls(planId);
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const open = polls.filter((p) => !isClosed(p));
  const lastClosed = polls.find((p) => isClosed(p) && p.kind !== 'budget');
  const lastWinner = lastClosed ? winner(lastClosed) : null;

  function pin() {
    const value = text.trim();
    saveIcebreaker(planId, value || null)
      .then(() => setEditing(false))
      .catch(() => setError('Could not pin it. Try again.'));
  }

  return (
    <View style={styles.wrap}>
      {icebreaker && !editing ? (
        <View style={styles.icebreaker}>
          <View style={styles.row}>
            <Badge label="Ice-breaker" tone="lime" />
          </View>
          <Text style={styles.icebreakerText}>{icebreaker}</Text>
        </View>
      ) : null}
      {editing ? (
        <View style={styles.editor}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="What is one place you always wanted to see?"
            placeholderTextColor={Colors.muted}
            style={styles.input}
            maxLength={200}
            multiline
          />
          <View style={styles.row}>
            <Button label="Pin" onPress={pin} />
            <Button label="Cancel" variant="text" onPress={() => setEditing(false)} />
          </View>
          {error ? <Notice>{error}</Notice> : null}
        </View>
      ) : null}
      {open.map((p) => (
        <Pressable
          key={p.id}
          accessibilityRole="button"
          onPress={() =>
            router.push({
              pathname: '/plan/[id]/poll',
              params: { id: planId, pid: p.id },
            })
          }
          style={styles.poll}>
          <Ionicons name="stats-chart-outline" size={18} color={Colors.blueDark} />
          <Text style={styles.pollText} numberOfLines={1}>
            {p.question}
          </Text>
          <Text style={styles.pollMeta}>{p.deadline ? timeLeft(p.deadline) : 'Vote'}</Text>
        </Pressable>
      ))}
      {lastClosed && lastWinner ? (
        <Text style={styles.result} numberOfLines={1}>
          {lastClosed.question} · {lastClosed.chosenId ? 'Decided' : 'Won'}: {lastWinner.label}
        </Text>
      ) : null}
      <View style={styles.links}>
        <Button
          label="Polls"
          variant="text"
          onPress={() =>
            router.push({
              pathname: '/plan/[id]/polls',
              params: { id: planId },
            })
          }
        />
        {isOrganizer && !editing ? (
          <Button
            label={icebreaker ? 'Change ice-breaker' : 'Pin an ice-breaker'}
            variant="text"
            onPress={() => {
              setText(icebreaker ?? '');
              setEditing(true);
            }}
          />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: Spacing.chat, paddingTop: 8, gap: 6 },
  row: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  icebreaker: {
    backgroundColor: Colors.ink,
    borderRadius: Radius.sm,
    padding: 12,
    gap: 6,
  },
  icebreakerText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 15,
    color: Colors.white,
  },
  editor: { gap: 8 },
  input: {
    minHeight: 48,
    borderRadius: Radius.sm,
    borderWidth: 1.5,
    borderColor: Colors.fieldBorder,
    backgroundColor: Colors.white,
    padding: 12,
    fontFamily: Fonts.body,
    fontSize: 16,
    color: Colors.ink,
  },
  poll: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.blueTint,
    borderRadius: Radius.sm,
    paddingHorizontal: 12,
  },
  pollText: {
    flex: 1,
    fontFamily: Fonts.bodyBold,
    fontSize: 14,
    color: Colors.blueDark,
  },
  pollMeta: {
    fontFamily: Fonts.bodyBold,
    fontSize: 13,
    color: Colors.blueDark,
  },
  result: { fontFamily: Fonts.bodyBold, fontSize: 13, color: Colors.success },
  links: { flexDirection: 'row', gap: 4 },
});
