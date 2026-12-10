import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Notice } from '@/components/notice';
import { PersonRow } from '@/components/person-row';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { ErrorState, Loading } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { formatDateRange, getPlan, type Member } from '@/lib/plans';
import { useSession } from '@/lib/session';
import { useLoad } from '@/lib/use-load';
import { CHANGE_KINDS, exampleStillIn, newId, updateExtras, useExtras, type ChangeKind } from '@/preview/plan-extras';

/**
 * ORG-19: the Organizer shares a change once. Big changes (dates or place) ask
 * everyone "Still in?". With ?view=answers it shows who confirmed.
 */
export default function ShareChangeScreen() {
  const { id, view } = useLocalSearchParams<{ id: string; view?: string }>();
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const { data, error, loading, reload } = useLoad(useCallback(() => getPlan(id), [id]));
  const changes = useExtras(id).changes ?? [];
  const [kind, setKind] = useState<ChangeKind | null>(null);
  const [before, setBefore] = useState<string | null>(null);
  const [after, setAfter] = useState('');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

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

  const { plan, members } = data;
  const going = members.filter((m) => m.status === 'accepted' && m.user_id !== me);
  const suggestedBefore =
    kind === 'dates' ? formatDateRange(plan.starts_on, plan.ends_on) : kind === 'place' ? plan.city : '';
  const beforeText = before ?? suggestedBefore;

  if (view === 'answers') {
    const latestBig = changes.find((c) => c.big);
    return (
      <Screen>
        <Button label="Close" variant="text" onPress={() => router.back()} />
        <PreviewBanner note="Other people's answers are examples." />
        <Text style={Type.title}>Changes</Text>
        {changes.length === 0 ? <Text style={Type.body}>You have not shared a change yet.</Text> : null}
        {changes.map((c) => (
          <View key={c.id} style={styles.card}>
            <Text style={styles.cardTitle}>{CHANGE_KINDS.find((k) => k.key === c.kind)?.label}</Text>
            <Text style={styles.body}>
              {c.before ? `${c.before} → ` : ''}
              {c.after}
            </Text>
            {c.note ? <Text style={styles.meta}>{c.note}</Text> : null}
          </View>
        ))}
        {latestBig ? <StillInLists members={going} answers={latestBig.answers} /> : null}
      </Screen>
    );
  }

  function share() {
    if (!kind) return setFormError('Choose what changed.');
    // ORG-19 #4: a place cannot be left empty.
    if (!after.trim()) return setFormError(kind === 'place' ? 'Write the new place.' : 'Write what it is now.');
    const big = CHANGE_KINDS.find((k) => k.key === kind)?.big ?? false;
    updateExtras(id, (prev) => ({
      ...prev,
      changes: [
        {
          id: newId(),
          kind,
          before: beforeText.trim(),
          after: after.trim(),
          note: note.trim(),
          big,
          at: new Date().toISOString(),
          answers: big ? exampleStillIn(going.map((m) => m.user_id)) : {},
        },
        ...(prev.changes ?? []),
      ],
    }));
    router.replace({ pathname: '/plan/[id]/change', params: { id, view: 'answers' } });
  }

  const big = kind ? CHANGE_KINDS.find((k) => k.key === kind)?.big : false;
  return (
    <Screen footer={<Button label="Share the change" onPress={share} />}>
      <Button label="Cancel" variant="text" onPress={() => router.back()} />
      <PreviewBanner />
      <Text style={Type.title}>Share a change</Text>
      <Text style={Type.body}>
        Post it once. It shows at the top of the plan for everyone who joined.
      </Text>
      <View style={styles.chips}>
        {CHANGE_KINDS.map((k) => (
          <Chip
            key={k.key}
            label={k.label}
            selected={kind === k.key}
            onPress={() => {
              setKind(k.key);
              setBefore(null);
            }}
          />
        ))}
      </View>
      {big ? <Notice>This is a big change. Everyone who joined is asked &quot;Still in?&quot;.</Notice> : null}
      <TextField label="BEFORE" value={beforeText} onChangeText={setBefore} placeholder="What it was" maxLength={80} />
      <TextField
        label="NOW"
        value={after}
        onChangeText={setAfter}
        placeholder={kind === 'place' ? 'Livigno' : kind === 'time' ? 'Train at 8:10, not 7:10' : 'What it is now'}
        maxLength={80}
      />
      <TextField
        label="NOTE (OPTIONAL)"
        value={note}
        onChangeText={setNote}
        placeholder="Why it changed"
        maxLength={200}
        multiline
      />
      {formError ? <Notice>{formError}</Notice> : null}
    </Screen>
  );
}

function StillInLists({ members, answers }: { members: Member[]; answers: Record<string, 'in' | 'out'> }) {
  const groups = [
    { title: 'Still in', people: members.filter((m) => answers[m.user_id] === 'in') },
    { title: 'Out', people: members.filter((m) => answers[m.user_id] === 'out') },
    { title: 'No answer yet', people: members.filter((m) => !answers[m.user_id]) },
  ];
  return (
    <>
      {groups.map((g) => (
        <View key={g.title} style={styles.group}>
          <Text style={styles.section}>
            {g.title} · {g.people.length}
          </Text>
          {g.people.map((m) => (
            <PersonRow key={m.user_id} id={m.user_id} name={m.profile?.full_name} photo={m.profile?.avatar_url} />
          ))}
        </View>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 4,
  },
  cardTitle: { fontFamily: Fonts.bodyExtraBold, fontSize: 17, color: Colors.ink },
  body: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink, marginTop: 8 },
  group: { gap: 8 },
});
