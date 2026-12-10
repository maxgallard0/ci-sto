import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Notice } from '@/components/notice';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { Colors, Fonts } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { getPlan } from '@/lib/plans';
import { useSession } from '@/lib/session';
import { useLoad } from '@/lib/use-load';
import { addPoll, DEADLINES, exampleBudgets, exampleVotes, type PollKind } from '@/preview/group';
import { newId } from '@/preview/plan-extras';

const copy = {
  choice: {
    title: 'New poll',
    body: 'Ask the group a quick question. Everyone in the plan sees it in the chat.',
    question: 'Where do we eat tonight?',
  },
  activities: {
    title: 'Activity vote',
    body: 'Everyone can propose activities and pick up to 3 favourites.',
    question: 'What should we do?',
  },
  budget: {
    title: "Ask the group's budget",
    body: 'Each person writes their maximum budget. You see the lowest one and how many answered, without names.',
    question: 'What is your maximum budget per person?',
  },
} as const;

/** Create a poll (STU-20, ORG-10), an activity vote (ORG-06, ORG-08, ORG-11) or a budget question (ORG-03). */
export default function NewPollScreen() {
  const { id, kind: rawKind } = useLocalSearchParams<{ id: string; kind?: string }>();
  const kind: PollKind = rawKind === 'activities' || rawKind === 'budget' ? rawKind : 'choice';
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const { data } = useLoad(useCallback(() => getPlan(id, me), [id, me]));
  const [question, setQuestion] = useState(kind === 'choice' ? '' : copy[kind].question);
  const [options, setOptions] = useState<{ id: string; label: string }[]>(
    kind === 'choice'
      ? [
          { id: newId(), label: '' },
          { id: newId(), label: '' },
        ]
      : [],
  );
  const [allowSkip, setAllowSkip] = useState(kind === 'choice');
  const [hours, setHours] = useState<number | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // Everyone in the plan except me: the Organizer and the people who joined.
  const others = data
    ? [data.plan.organizer_id, ...data.members.filter((m) => m.status === 'accepted').map((m) => m.user_id)].filter(
        (x) => x !== me,
      )
    : [];

  function create() {
    const filled = options.map((o) => ({ ...o, label: o.label.trim() })).filter((o) => o.label);
    if (question.trim().length < 3) return setFormError('Write the question.');
    if (kind === 'choice' && filled.length < 2) return setFormError('Add at least two options.');
    const maxPicks = kind === 'activities' ? 3 : 1;
    const ids = filled.map((o) => o.id);
    addPoll({
      planId: id,
      kind,
      question: question.trim(),
      options: filled.map((o) => ({ ...o, by: me })),
      allowSkip,
      deadline: hours === null ? null : new Date(Date.now() + hours * 3_600_000).toISOString(),
      maxPicks,
      createdBy: me,
      votes: ids.length ? exampleVotes(others, ids, allowSkip, maxPicks) : {},
      budgets: kind === 'budget' ? exampleBudgets(others) : {},
    });
    router.back();
  }

  return (
    <Screen footer={<Button label="Post to the group" onPress={create} />}>
      <Button label="Cancel" variant="text" onPress={() => router.back()} />
      <PreviewBanner />
      <Text style={Type.title}>{copy[kind].title}</Text>
      <Text style={Type.body}>{copy[kind].body}</Text>
      <TextField
        label="QUESTION"
        value={question}
        onChangeText={setQuestion}
        placeholder={copy[kind].question}
        maxLength={120}
      />
      {kind !== 'budget' ? (
        <>
          <Text style={styles.label}>{kind === 'activities' ? 'YOUR IDEAS (OPTIONAL)' : 'OPTIONS'}</Text>
          {options.map((o, i) => (
            <View key={o.id} style={styles.optionRow}>
              <View style={styles.flex}>
                <TextField
                  label={`${kind === 'activities' ? 'IDEA' : 'OPTION'} ${i + 1}`}
                  value={o.label}
                  onChangeText={(v) => setOptions((prev) => prev.map((x) => (x.id === o.id ? { ...x, label: v } : x)))}
                  placeholder={kind === 'activities' ? 'Sunset at the lake' : i === 0 ? 'Pizza' : 'Ramen'}
                  maxLength={60}
                />
              </View>
              {options.length > (kind === 'choice' ? 2 : 0) ? (
                <Button
                  label="Remove"
                  variant="text"
                  onPress={() => setOptions((prev) => prev.filter((x) => x.id !== o.id))}
                />
              ) : null}
            </View>
          ))}
          <Button
            label={kind === 'activities' ? 'Add an idea' : 'Add an option'}
            variant="text"
            onPress={() => setOptions((prev) => [...prev, { id: newId(), label: '' }])}
          />
        </>
      ) : null}
      {kind === 'choice' ? (
        <View style={styles.chips}>
          <Chip label={'Allow "I\'ll skip this one"'} selected={allowSkip} onPress={() => setAllowSkip((v) => !v)} />
        </View>
      ) : null}
      <Text style={styles.label}>DEADLINE</Text>
      <View style={styles.chips}>
        {DEADLINES.map((d) => (
          <Chip key={d.label} label={d.label} selected={hours === d.hours} onPress={() => setHours(d.hours)} />
        ))}
      </View>
      {formError ? <Notice>{formError}</Notice> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: { fontFamily: Fonts.bodyExtraBold, fontSize: 13, color: Colors.muted, letterSpacing: 0.3 },
  optionRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  flex: { flex: 1 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
