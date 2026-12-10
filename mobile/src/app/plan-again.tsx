import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { DateField } from '@/components/date-field';
import { Notice } from '@/components/notice';
import { PersonRow } from '@/components/person-row';
import { Screen } from '@/components/screen';
import { Empty, ErrorState, Loading } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Type } from '@/constants/typography';
import { loadCerchia, peopleFromEndedPlans } from '@/lib/cerchia';
import { today } from '@/lib/plans';
import { useSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';
import { useLoad } from '@/lib/use-load';

/**
 * STU-25: start a new plan with the people I clicked with on a trip.
 * The plan is published at once so the invitations can go out; the people
 * chosen get an invitation and see who is in on the plan page.
 */
export default function PlanAgain() {
  const { plan: tripId } = useLocalSearchParams<{ plan: string }>();
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const { data, error, loading, reload } = useLoad(
    useCallback(async () => {
      const trips = await peopleFromEndedPlans(me, await loadCerchia(me));
      return trips.find((t) => t.planId === tripId) ?? null;
    }, [me, tripId]),
  );
  const [chosen, setChosen] = useState<string[] | null>(null);
  const [idea, setIdea] = useState('');
  const [city, setCity] = useState<string | null>(null);
  const [startsOn, setStartsOn] = useState('');
  const [endsOn, setEndsOn] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (loading && !data) {
    return (
      <Screen>
        <Loading />
      </Screen>
    );
  }
  if (error) {
    return (
      <Screen>
        <Button label="Close" variant="text" onPress={() => router.back()} />
        <ErrorState message={error} onRetry={reload} />
      </Screen>
    );
  }
  if (!data) {
    return (
      <Screen>
        <Button label="Close" variant="text" onPress={() => router.back()} />
        <Empty title="This trip is not here" body="Plan something again from a trip that has ended." />
      </Screen>
    );
  }

  const selected = chosen ?? data.everyone.map((p) => p.id);
  const place = city ?? data.city;

  async function create() {
    if (!selected.length) return setMessage('Choose at least one person.');
    if (idea.trim().length < 3) return setMessage('Write your idea, for example "Aperitivo on the Navigli".');
    if (place.trim().length < 2) return setMessage('Write the city.');
    if (!startsOn) return setMessage('Choose the day.');
    setSaving(true);
    setMessage(null);
    const { data: plan, error: planError } = await supabase
      .from('plans')
      .insert({
        title: idea.trim(),
        city: place.trim(),
        starts_on: startsOn,
        ends_on: endsOn && endsOn >= startsOn ? endsOn : startsOn,
        kind: endsOn && endsOn > startsOn ? 'trip' : 'event',
        status: 'published',
      })
      .select('id')
      .single();
    if (planError || !plan) {
      setSaving(false);
      return setMessage('Could not create the plan. Try again.');
    }
    const { error: inviteError } = await supabase
      .from('plan_invites')
      .insert(selected.map((user_id) => ({ plan_id: plan.id, user_id })));
    setSaving(false);
    if (inviteError) setMessage('The plan is ready, but the invitations did not go out. Invite people from the plan.');
    router.replace({ pathname: '/plan/[id]', params: { id: plan.id } });
  }

  return (
    <Screen footer={<Button label="Plan something again" onPress={create} loading={saving} />}>
      <Button label="Close" variant="text" onPress={() => router.back()} />
      <Text style={Type.title}>Plan something again</Text>
      <Text style={Type.body}>Who from {data.title} do you want to see again?</Text>
      {data.everyone.map((p) => {
        const on = selected.includes(p.id);
        return (
          <PersonRow
            key={p.id}
            id={p.id}
            name={p.full_name}
            photo={p.avatar_url}
            detail={p.university}
            action={
              <Chip
                label={on ? 'Invited' : 'Invite'}
                selected={on}
                onPress={() => setChosen(on ? selected.filter((x) => x !== p.id) : [...selected, p.id])}
              />
            }
          />
        );
      })}
      <TextField
        label="YOUR IDEA"
        value={idea}
        onChangeText={setIdea}
        placeholder="Aperitivo on the Navigli"
        maxLength={80}
      />
      <TextField label="CITY" value={place} onChangeText={setCity} placeholder="Milan" maxLength={60} />
      <View style={styles.row}>
        <View style={styles.half}>
          <DateField label="FROM" value={startsOn} onChange={setStartsOn} min={today()} />
        </View>
        <View style={styles.half}>
          <DateField label="TO (OPTIONAL)" value={endsOn} onChange={setEndsOn} min={startsOn || today()} />
        </View>
      </View>
      <Text style={Type.body}>
        They get an invitation. When someone says &quot;Ci sto&quot;, you see it on the plan.
      </Text>
      {message ? <Notice>{message}</Notice> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8 },
  half: { flex: 1 },
});
