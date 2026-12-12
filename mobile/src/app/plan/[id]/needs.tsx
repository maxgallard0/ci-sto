import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { DateField } from '@/components/date-field';
import { PersonRow } from '@/components/person-row';
import { Screen } from '@/components/screen';
import { ErrorState, Loading } from '@/components/state';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { formatDay, getPlan } from '@/lib/plans';
import { useSession } from '@/lib/session';
import { useLoad } from '@/lib/use-load';
import { Notice } from '@/components/notice';
import { getMyDays, loadGroupNeeds, loadMyNeeds, saveMyDays } from '@/lib/plan-data';
import { needsStore, summarizeNeeds, type Needs, type TripDates } from '@/preview/needs';

/**
 * ORG-07: the Organizer sees food needs, allergies and who arrives late or
 * leaves early. A person who joined sets the days they are there.
 */
export default function NeedsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const { data, error, loading, reload } = useLoad(
    useCallback(async () => {
      const plan = await getPlan(id, me);
      await loadMyNeeds();
      const isOrganizer = plan.plan.organizer_id === me;
      return {
        ...plan,
        myDays: isOrganizer ? null : await getMyDays(id, me),
        group: isOrganizer ? await loadGroupNeeds(id) : null,
      };
    }, [id, me]),
  );
  const { mine, dates } = needsStore.useSnapshot();
  const [message, setMessage] = useState<string | null>(null);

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
  const isOrganizer = plan.organizer_id === me;
  const myDates = dates[id] ?? { arrive: plan.starts_on, leave: plan.ends_on };
  const setMyDates = (patch: Partial<TripDates>) => {
    const next = { ...myDates, ...patch };
    if (next.leave < next.arrive) next.leave = next.arrive;
    setMessage(null);
    saveMyDays(id, next).catch(() => setMessage('Could not save your days. Try again.'));
  };

  if (!isOrganizer) {
    return (
      <Screen>
        <Button label="Close" variant="text" onPress={() => router.back()} />
        <Text style={Type.title}>Your days and needs</Text>
        <Text style={Type.body}>The Organizer sees them, so they can plan beds and meals.</Text>
        {message ? <Notice>{message}</Notice> : null}
        <View style={styles.row}>
          <View style={styles.half}>
            <DateField
              label="I ARRIVE"
              value={myDates.arrive}
              onChange={(v) => setMyDates({ arrive: v })}
              min={plan.starts_on}
            />
          </View>
          <View style={styles.half}>
            <DateField
              label="I LEAVE"
              value={myDates.leave}
              onChange={(v) => setMyDates({ leave: v })}
              min={myDates.arrive || plan.starts_on}
            />
          </View>
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Food needs</Text>
          <Text style={styles.value}>
            {[...mine.diets, ...(mine.allergies ? [`Allergic to ${mine.allergies}`] : [])].join(' · ') || 'None'}
          </Text>
          <Button label="Change in my profile" variant="text" onPress={() => router.push('/profile')} />
        </View>
      </Screen>
    );
  }

  const going = members.filter((m) => m.status === 'accepted');
  const none: Needs = { diets: [], allergies: '' };
  const needs: Needs[] = going.map((m) => data.group?.get(m.user_id)?.needs ?? none);
  const summary = summarizeNeeds(needs);
  const daysOf = (userId: string) => data.group?.get(userId)?.days ?? { arrive: plan.starts_on, leave: plan.ends_on };

  return (
    <Screen>
      <Button label="Close" variant="text" onPress={() => router.back()} />
      <Text style={Type.title}>Group needs</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Food</Text>
        <Text style={styles.value}>{summary.length ? summary.join(' · ') : 'No food needs'}</Text>
      </View>
      <Text style={styles.section}>Who is there when</Text>
      {going.length === 0 ? <Text style={Type.body}>Nobody has joined yet.</Text> : null}
      {going.map((m, i) => {
        const d = daysOf(m.user_id);
        const partial = d.arrive !== plan.starts_on || d.leave !== plan.ends_on;
        const n = needs[i];
        const food = [...n.diets, ...(n.allergies ? [`${n.allergies} allergy`] : [])].join(' · ');
        return (
          <PersonRow
            key={m.user_id}
            id={m.user_id}
            name={m.profile?.full_name}
            photo={m.profile?.avatar_url}
            detail={[partial ? `${formatDay(d.arrive)} – ${formatDay(d.leave)}` : 'All days', food]
              .filter(Boolean)
              .join(' · ')}
          />
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 4,
  },
  label: { fontFamily: Fonts.body, fontSize: 12, color: Colors.muted },
  value: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink, marginTop: 8 },
});
