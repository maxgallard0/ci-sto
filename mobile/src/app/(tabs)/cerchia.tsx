import * as Linking from 'expo-linking';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { PersonRow } from '@/components/person-row';
import { Empty, ErrorState, Loading } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import { Type } from '@/constants/typography';
import {
  acceptCerchia,
  addByCode,
  loadCerchia,
  myInviteCode,
  peopleFromEndedPlans,
  relationTo,
  removeCerchia,
  requestCerchia,
  searchStudents,
  type Person,
} from '@/lib/cerchia';
import { useSession } from '@/lib/session';
import { useLoad } from '@/lib/use-load';

export default function CerchiaScreen() {
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const { data, error, loading, reload } = useLoad(
    useCallback(async () => {
      const [state, code] = await Promise.all([loadCerchia(me), myInviteCode()]);
      const trips = await peopleFromEndedPlans(me, state).catch(() => []);
      return { state, code, trips };
    }, [me]),
  );
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Person[] | null>(null);
  const [searching, setSearching] = useState(false);
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function search() {
    setSearching(true);
    try {
      setResults(await searchStudents(query, me));
    } finally {
      setSearching(false);
    }
  }

  async function act(action: () => Promise<unknown>, done: string) {
    setMessage(null);
    try {
      await action();
      setMessage(done);
    } catch {
      setMessage('Something went wrong. Try again.');
    }
    await reload();
  }

  async function addCode() {
    setCodeError(null);
    setAdding(true);
    try {
      const id = await addByCode(code);
      setCode('');
      await reload();
      router.push({ pathname: '/person/[id]', params: { id } });
    } catch (e) {
      setCodeError(e instanceof Error && e.message ? e.message : 'This code does not work.');
    } finally {
      setAdding(false);
    }
  }

  async function shareCode(value: string) {
    const link = Linking.createURL(`/add/${value}`);
    await Share.share({
      message: `Join my Cerchia on Ci sto. My code is ${value}. ${link}`,
    });
  }

  const state = data?.state ?? null;

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={Type.title}>Cerchia</Text>
        <Text style={Type.body}>The people you trust. Your Cerchia grows plan by plan.</Text>
        {loading && !data ? <Loading /> : null}
        {error ? <ErrorState message={error} onRetry={reload} /> : null}
        {message ? <Notice>{message}</Notice> : null}

        {state?.incoming.length ? (
          <>
            <Text style={styles.section}>Requests · {state.incoming.length}</Text>
            {state.incoming.map((p) => (
              <View key={p.id} style={styles.card}>
                <PersonRow id={p.id} name={p.full_name} photo={p.avatar_url} detail={p.university} />
                <View style={styles.row}>
                  <Button label="Accept" onPress={() => act(() => acceptCerchia(p.id, me), 'Added to your Cerchia.')} />
                  <Button
                    label="Decline"
                    variant="text"
                    onPress={() => act(() => removeCerchia(p.id, me), 'Request declined.')}
                  />
                </View>
              </View>
            ))}
          </>
        ) : null}

        {/* STU-24: keep the people from ended trips. STU-25: plan something again. */}
        {data?.trips.map((trip) => (
          <View key={trip.planId} style={styles.card}>
            <Text style={styles.tripTitle}>
              {trip.people.length ? `Add people from ${trip.title} to your Cerchia` : `Who you met on ${trip.title}`}
            </Text>
            <Text style={Type.body}>
              {trip.people.length
                ? 'The trip is over. Keep in touch with the people you met.'
                : 'Everyone from this trip is in your Cerchia.'}
            </Text>
            {trip.people.map((p) => (
              <PersonRow
                key={p.id}
                id={p.id}
                name={p.full_name}
                photo={p.avatar_url}
                detail={p.university}
                action={
                  <Button label="Add" variant="text" onPress={() => act(() => requestCerchia(p.id), 'Request sent.')} />
                }
              />
            ))}
            <Button
              label="Plan something again"
              onPress={() => router.push({ pathname: '/plan-again', params: { plan: trip.planId } })}
            />
          </View>
        ))}

        {data ? (
          <View style={styles.dark}>
            <Text style={styles.darkLabel}>YOUR CODE</Text>
            <Text style={styles.code}>{data.code}</Text>
            <Text style={styles.darkText}>Share it. Whoever adds it joins your Cerchia at once.</Text>
            <View style={styles.shareButton}>
              <Button label="Share my code" onPress={() => shareCode(data.code)} />
            </View>
          </View>
        ) : null}

        <TextField
          label="ADD WITH A CODE"
          value={code}
          onChangeText={(v) => setCode(v.toUpperCase())}
          placeholder="8 letters and numbers"
          autoCapitalize="characters"
          autoCorrect={false}
          maxLength={8}
          error={codeError}
          onSubmitEditing={addCode}
        />
        <Button label="Add" onPress={addCode} loading={adding} disabled={code.trim().length !== 8} />

        <TextField
          label="FIND A STUDENT"
          value={query}
          onChangeText={setQuery}
          placeholder="Name"
          autoCorrect={false}
          returnKeyType="search"
          onSubmitEditing={search}
        />
        <Button label="Search" onPress={search} loading={searching} disabled={query.trim().length < 2} />
        {results ? (
          results.length === 0 ? (
            <Empty title="Nobody found" body="Check the name, or ask for their code." />
          ) : (
            results.map((p) => {
              const relation = relationTo(state, p.id);
              const label =
                relation === 'cerchia'
                  ? 'In your Cerchia'
                  : relation === 'sent'
                    ? 'Request sent'
                    : relation === 'received'
                      ? 'Accept'
                      : 'Add';
              return (
                <PersonRow
                  key={p.id}
                  id={p.id}
                  name={p.full_name}
                  photo={p.avatar_url}
                  detail={p.university}
                  action={
                    <Button
                      label={label}
                      variant="text"
                      disabled={relation === 'cerchia' || relation === 'sent'}
                      onPress={() =>
                        act(
                          () => requestCerchia(p.id),
                          relation === 'received' ? 'Added to your Cerchia.' : 'Request sent.',
                        )
                      }
                    />
                  }
                />
              );
            })
          )
        ) : null}

        {state ? (
          <>
            <Text style={styles.section}>Your Cerchia · {state.members.length}</Text>
            {state.members.length === 0 ? (
              <Empty title="Your Cerchia is empty" body="Add people from a plan, by name or with a code." />
            ) : (
              state.members.map((p) => (
                <PersonRow key={p.id} id={p.id} name={p.full_name} photo={p.avatar_url} detail={p.university} />
              ))
            )}
            {state.outgoing.length ? (
              <>
                <Text style={styles.section}>Waiting for an answer</Text>
                {state.outgoing.map((p) => (
                  <PersonRow
                    key={p.id}
                    id={p.id}
                    name={p.full_name}
                    photo={p.avatar_url}
                    detail="Request sent"
                    action={
                      <Button
                        label="Cancel"
                        variant="text"
                        onPress={() => act(() => removeCerchia(p.id, me), 'Request cancelled.')}
                      />
                    }
                  />
                ))}
              </>
            ) : null}
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.cream },
  content: { padding: Spacing.screen, gap: 14 },
  section: {
    fontFamily: Fonts.bodyExtraBold,
    fontSize: 18,
    color: Colors.ink,
    marginTop: 8,
  },
  tripTitle: {
    fontFamily: Fonts.bodyExtraBold,
    fontSize: 17,
    color: Colors.ink,
  },
  row: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 14,
    gap: 10,
  },
  dark: {
    backgroundColor: Colors.ink,
    borderRadius: Radius.lg,
    padding: 18,
    gap: 6,
  },
  darkLabel: {
    fontFamily: Fonts.bodyExtraBold,
    fontSize: 12,
    letterSpacing: 0.3,
    color: Colors.line,
  },
  code: {
    fontFamily: Fonts.display,
    fontSize: 26,
    letterSpacing: 2,
    color: Colors.lime,
  },
  darkText: { fontFamily: Fonts.body, fontSize: 14, color: Colors.line },
  shareButton: { marginTop: 8 },
});
