import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { ErrorState, Loading } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius, TouchTarget } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { formatPrice, getPlan } from '@/lib/plans';
import { useSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';
import { useLoad } from '@/lib/use-load';
import { groupStore, isClosed, results, timeLeft, updatePoll, winner } from '@/preview/group';
import { newId, parsePrice } from '@/preview/plan-extras';

/** One poll, activity vote or budget question. */
export default function PollScreen() {
  const { id, pid } = useLocalSearchParams<{ id: string; pid: string }>();
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const { data, error, loading, reload } = useLoad(useCallback(() => getPlan(id, me), [id, me]));
  const poll = groupStore.useSnapshot().polls.find((p) => p.id === pid);
  const [idea, setIdea] = useState('');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  if (!poll) {
    return (
      <Screen>
        <Button label="Close" variant="text" onPress={() => router.back()} />
        <ErrorState message="This poll is not available. Preview polls are lost when the app restarts." onRetry={() => router.back()} />
      </Screen>
    );
  }
  if (loading && !data) {
    return (
      <Screen>
        <Loading />
      </Screen>
    );
  }
  if (error || !data) {
    return (
      <Screen>
        <Button label="Close" variant="text" onPress={() => router.back()} />
        <ErrorState message={error ?? 'This plan is not available.'} onRetry={reload} />
      </Screen>
    );
  }

  const { plan, members, organizer } = data;
  const isOrganizer = plan.organizer_id === me;
  const people = [
    { id: plan.organizer_id, name: organizer?.full_name ?? 'Organizer' },
    ...members.filter((m) => m.status === 'accepted').map((m) => ({ id: m.user_id, name: m.profile?.full_name ?? 'New member' })),
  ];
  const nameOf = (userId: string | null) =>
    userId === me ? 'you' : (people.find((p) => p.id === userId)?.name ?? 'someone');
  const closed = isClosed(poll);
  const { ranked, skipped, voters } = results(poll);
  const mine = poll.votes[me];
  const myPicks = mine && mine !== 'skip' ? mine : [];
  const best = winner(poll);

  function vote(optionId: string) {
    if (closed) return;
    setMessage(null);
    updatePoll(poll!.id, (p) => {
      const current = p.votes[me];
      const picks = current && current !== 'skip' ? current : [];
      let next: string[];
      if (picks.includes(optionId)) next = picks.filter((x) => x !== optionId);
      else if (p.maxPicks === 1) next = [optionId];
      else if (picks.length >= p.maxPicks) {
        setMessage(`You can pick up to ${p.maxPicks}.`);
        return p;
      } else next = [...picks, optionId];
      const votes = { ...p.votes };
      if (next.length) votes[me] = next;
      else delete votes[me];
      return { ...p, votes };
    });
  }

  const skip = () => updatePoll(poll.id, (p) => ({ ...p, votes: { ...p.votes, [me]: 'skip' } }));
  const close = () => updatePoll(poll.id, (p) => ({ ...p, closedAt: new Date().toISOString() }));
  const choose = (optionId: string) =>
    updatePoll(poll.id, (p) => ({ ...p, chosenId: optionId, closedAt: p.closedAt ?? new Date().toISOString() }));
  const remind = () => updatePoll(poll.id, (p) => ({ ...p, reminded: new Date().toISOString() }));
  function propose() {
    const label = idea.trim();
    if (!label) return;
    updatePoll(poll!.id, (p) => ({ ...p, options: [...p.options, { id: newId(), label, by: me }] }));
    setIdea('');
  }
  function saveBudget() {
    const cents = parsePrice(budget);
    if (!cents) return setMessage('Write an amount, for example 200.');
    updatePoll(poll!.id, (p) => ({ ...p, budgets: { ...p.budgets, [me]: cents } }));
    setBudget('');
    setMessage('Saved. Only the lowest budget is shown, without names.');
  }
  // ORG-06 #3, ORG-08 #3: the top activities go into the real program.
  async function addTopToProgram() {
    const top = ranked.filter((o) => o.votes > 0).slice(0, 3);
    if (!top.length) return;
    setAdding(true);
    const { error: insertError } = await supabase
      .from('plan_activities')
      .insert(top.map((o) => ({ plan_id: plan.id, day: plan.starts_on, title: o.label })));
    setAdding(false);
    if (insertError) setMessage('Could not add them to the program. Try again.');
    else {
      close();
      setMessage(`Added to the program on the first day: ${top.map((o) => o.label).join(', ')}. You can move them later.`);
    }
  }

  const missing = people.filter((p) =>
    poll.kind === 'budget' ? p.id !== plan.organizer_id && !(p.id in poll.budgets) : !(p.id in poll.votes),
  );

  return (
    <Screen>
      <Button label="Close" variant="text" onPress={() => router.back()} />
      <PreviewBanner note="Other people's answers are examples." />
      <View style={styles.badges}>
        {poll.deadline ? <Badge label={timeLeft(poll.deadline)} tone="soft" /> : null}
        {closed ? <Badge label="Closed" tone="ink" /> : null}
      </View>
      <Text style={Type.title}>{poll.question}</Text>
      {message ? <Notice>{message}</Notice> : null}

      {poll.kind === 'budget' ? (
        <>
          {isOrganizer ? (
            Object.keys(poll.budgets).length === 0 ? (
              <Text style={Type.body}>No answers yet</Text>
            ) : (
              <View style={styles.card}>
                <Text style={styles.meta}>Lowest budget in the group</Text>
                <Text style={styles.big}>{formatPrice(Math.min(...Object.values(poll.budgets)))}</Text>
                <Text style={styles.meta}>
                  {Object.keys(poll.budgets).length} of {people.length - 1} answered
                </Text>
              </View>
            )
          ) : poll.budgets[me] ? (
            <Text style={styles.success}>You answered {formatPrice(poll.budgets[me])}. Only you see your amount.</Text>
          ) : (
            <>
              <TextField
                label="MY MAXIMUM BUDGET (€)"
                value={budget}
                onChangeText={setBudget}
                placeholder="200"
                keyboardType="decimal-pad"
              />
              <Button label="Send" onPress={saveBudget} />
            </>
          )}
        </>
      ) : (
        <>
          {poll.maxPicks > 1 && !closed ? <Text style={Type.body}>Pick up to {poll.maxPicks}.</Text> : null}
          {ranked.length === 0 ? (
            <Text style={Type.body}>{poll.kind === 'activities' ? 'No ideas yet' : 'No options yet'}</Text>
          ) : null}
          {ranked.map((o) => {
            const picked = myPicks.includes(o.id);
            const share = voters ? o.votes / voters : 0;
            return (
              <View key={o.id} style={styles.optionWrap}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: picked, disabled: closed }}
                  disabled={closed}
                  onPress={() => vote(o.id)}
                  style={[styles.option, picked && styles.optionPicked, poll.chosenId === o.id && styles.optionChosen]}>
                  <View style={[styles.bar, { width: `${Math.round(share * 100)}%` }]} />
                  <View style={styles.optionText}>
                    <Text style={styles.optionLabel}>{o.label}</Text>
                    {poll.kind === 'activities' ? (
                      <Text style={styles.meta}>Proposed by {nameOf(o.by)}</Text>
                    ) : null}
                  </View>
                  <Text style={styles.count}>{o.votes}</Text>
                </Pressable>
                {isOrganizer && poll.kind === 'choice' && !poll.chosenId ? (
                  <Button label="Choose" variant="text" onPress={() => choose(o.id)} />
                ) : null}
              </View>
            );
          })}
          {poll.allowSkip && !closed ? (
            <Button
              label={mine === 'skip' ? "You'll skip this one" : "I'll skip this one"}
              variant="text"
              onPress={skip}
              disabled={mine === 'skip'}
            />
          ) : null}
          {skipped ? <Text style={styles.meta}>{skipped} will skip this one</Text> : null}
          {closed && best ? (
            <Notice>{`${poll.chosenId ? 'Decided' : 'Won'}: ${best.label}`}</Notice>
          ) : null}
          {poll.kind === 'activities' && !closed ? (
            <View style={styles.optionRow}>
              <View style={styles.flex}>
                <TextField label="PROPOSE AN ACTIVITY" value={idea} onChangeText={setIdea} placeholder="Ice skating" maxLength={60} />
              </View>
              <Button label="Add" variant="text" onPress={propose} disabled={!idea.trim()} />
            </View>
          ) : null}
        </>
      )}

      {!closed ? (
        <>
          <Text style={styles.section}>Still missing · {missing.length}</Text>
          {missing.map((p) => (
            <Text key={p.id} style={styles.body}>
              {p.name}
            </Text>
          ))}
          {missing.length ? (
            poll.reminded ? (
              <Text style={styles.meta}>Reminder sent</Text>
            ) : (
              <Button label="Remind the group" variant="text" onPress={remind} />
            )
          ) : null}
        </>
      ) : null}

      {isOrganizer && !closed ? <Button label="Close the poll" variant="text" onPress={close} /> : null}
      {isOrganizer && poll.kind === 'activities' && ranked.some((o) => o.votes > 0) ? (
        <Button label="Add top 3 to the program" onPress={addTopToProgram} loading={adding} />
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  badges: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 4,
  },
  big: { fontFamily: Fonts.display, fontSize: 26, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 13, color: Colors.muted },
  body: { fontFamily: Fonts.body, fontSize: 15, color: Colors.ink },
  success: { fontFamily: Fonts.bodyBold, fontSize: 14, color: Colors.success },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink, marginTop: 8 },
  optionWrap: { gap: 2 },
  option: {
    minHeight: TouchTarget + 8,
    borderRadius: Radius.sm,
    borderWidth: 1.5,
    borderColor: Colors.fieldBorder,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    overflow: 'hidden',
  },
  optionPicked: { borderColor: Colors.blue, borderWidth: 2 },
  optionChosen: { borderColor: Colors.ink, borderWidth: 2 },
  bar: { position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: Colors.blueTint },
  optionText: { flex: 1, paddingVertical: 8 },
  optionLabel: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  count: { fontFamily: Fonts.bodyExtraBold, fontSize: 15, color: Colors.ink },
  optionRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  flex: { flex: 1 },
});
