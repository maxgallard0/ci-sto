import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Notice } from '@/components/notice';
import { PlaceExtras } from '@/components/place-extras';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { ErrorState, Loading } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { loadCerchia } from '@/lib/cerchia';
import { getPlan } from '@/lib/plans';
import { getMyProfile } from '@/lib/profile';
import { useSession } from '@/lib/session';
import { useLoad } from '@/lib/use-load';
import { mapsUrl, newId, TIP_KINDS, tripStore, type Place, type Tip, type TipKind } from '@/preview/trip';

/**
 * Tips and places for a plan.
 * STU-15, ORG-15: tips from my Cerchia and from locals. ORG-15 #2: ask my Cerchia.
 * STU-16: where young locals go, from public sources. ORG-16: the plan's list of places.
 */
export default function TipsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const { data, error, loading, reload } = useLoad(
    useCallback(async () => {
      const [plan, cerchia, profile] = await Promise.all([getPlan(id, me), loadCerchia(me), getMyProfile(me)]);
      return { ...plan, cerchiaCount: cerchia.members.length, myName: profile.full_name ?? 'You' };
    }, [id, me]),
  );
  const store = tripStore.useSnapshot();
  const [adding, setAdding] = useState<'tip' | 'place' | null>(null);
  const [name, setName] = useState('');
  const [where, setWhere] = useState('');
  const [comment, setComment] = useState('');
  const [kind, setKind] = useState<TipKind>('Eat');
  const [formError, setFormError] = useState<string | null>(null);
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

  const { plan } = data;
  const isOrganizer = plan.organizer_id === me;
  const city = plan.city.trim().toLowerCase();
  const tips = store.tips.filter((t) => t.city.trim().toLowerCase() === city);
  const places = store.places.filter((p) => p.planId === id);
  const asked = store.asked[id];

  function reset() {
    setAdding(null);
    setName('');
    setWhere('');
    setComment('');
    setFormError(null);
  }

  function save() {
    if (name.trim().length < 2) return setFormError('Write the name of the place.');
    if (adding === 'tip') {
      if (!comment.trim()) return setFormError('Say in a few words why you recommend it.');
      const tip: Tip = {
        id: newId(),
        city: plan.city,
        name: name.trim(),
        comment: comment.trim(),
        where: where.trim(),
        kind,
        byId: me,
        byName: data!.myName,
        createdAt: new Date().toISOString(),
      };
      tripStore.set((s) => ({ ...s, tips: [tip, ...s.tips] }));
    } else {
      addPlace({ name: name.trim(), where: where.trim(), note: comment.trim(), tipId: null });
    }
    reset();
  }

  function addPlace(p: Pick<Place, 'name' | 'where' | 'note' | 'tipId'>) {
    tripStore.set((s) => ({ ...s, places: [...s.places, { ...p, id: newId(), planId: id, byName: data!.myName }] }));
  }

  function ask() {
    // ORG-15 #5
    if (data!.cerchiaCount === 0) {
      setMessage('Nobody is in your Cerchia yet. You see tips from locals here when there are some.');
      return;
    }
    tripStore.set((s) => ({ ...s, asked: { ...s.asked, [id]: new Date().toISOString() } }));
    setMessage(
      `Your question went to the ${data!.cerchiaCount} ${data!.cerchiaCount === 1 ? 'person' : 'people'} in your Cerchia. Their answers show here with their name.`,
    );
  }

  return (
    <Screen>
      <Button label="Close" variant="text" onPress={() => router.back()} />
      <PreviewBanner note="Tips and places are not saved yet." />
      <Text style={Type.title}>Tips and places</Text>
      <Text style={Type.body}>Places in {plan.city} that people you trust recommend.</Text>
      {message ? <Notice>{message}</Notice> : null}

      {adding ? (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{adding === 'tip' ? 'Add a tip' : 'Add a place to the plan'}</Text>
          {adding === 'tip' ? (
            <View style={styles.chips}>
              {TIP_KINDS.map((k) => (
                <Chip key={k} label={k} selected={kind === k} onPress={() => setKind(k)} />
              ))}
            </View>
          ) : null}
          <TextField label="NAME" value={name} onChangeText={setName} placeholder="Name of the place" maxLength={60} />
          <TextField label="WHERE" value={where} onChangeText={setWhere} placeholder="Street or area" maxLength={100} />
          <TextField
            label={adding === 'tip' ? 'WHY YOU RECOMMEND IT' : 'NOTE (OPTIONAL)'}
            value={comment}
            onChangeText={setComment}
            placeholder={adding === 'tip' ? 'Cheap, and only locals go there' : 'Meet here at 10:00'}
            maxLength={200}
            multiline
          />
          {formError ? <Text style={styles.error}>{formError}</Text> : null}
          <View style={styles.row}>
            <Button label="Save" onPress={save} />
            <Button label="Cancel" variant="text" onPress={reset} />
          </View>
        </View>
      ) : (
        <View style={styles.actions}>
          <Button label="Add a tip" onPress={() => setAdding('tip')} />
          {isOrganizer ? (
            <Button
              label={asked ? 'Asked your Cerchia' : 'Ask my Cerchia for tips'}
              variant="text"
              onPress={ask}
              disabled={Boolean(asked)}
            />
          ) : null}
        </View>
      )}

      {/* ORG-16: the plan's places */}
      <Text style={styles.section}>Places in this plan · {places.length}</Text>
      {places.length === 0 ? <Text style={Type.body}>No places yet</Text> : null}
      {places.map((p) => (
        <View key={p.id} style={styles.card}>
          <Text style={styles.cardTitle}>{p.name}</Text>
          {p.where ? <Text style={styles.meta}>{p.where}</Text> : null}
          {p.note ? <Text style={styles.body}>{p.note}</Text> : null}
          <Text style={styles.meta}>Added by {p.byName}</Text>
          <Button
            label="Directions"
            variant="text"
            onPress={() => Linking.openURL(mapsUrl(p.name, p.where || plan.city))}
          />
          <PlaceExtras placeId={p.id} isOrganizer={isOrganizer} />
        </View>
      ))}
      {isOrganizer && !adding ? <Button label="Add a place" variant="text" onPress={() => setAdding('place')} /> : null}

      {/* STU-15, ORG-15 */}
      <Text style={styles.section}>From your Cerchia and you · {tips.length}</Text>
      {tips.length === 0 ? <Text style={Type.body}>No tips yet for this city</Text> : null}
      {tips.map((t) => {
        const inPlan = places.some((p) => p.tipId === t.id);
        return (
          <View key={t.id} style={styles.card}>
            <View style={styles.row}>
              <Badge label={t.kind} tone="blue" />
              <Badge label={t.byId === me ? 'Your tip' : 'From your Cerchia'} tone="lime" />
            </View>
            <Text style={styles.cardTitle}>{t.name}</Text>
            <Text style={styles.body}>&ldquo;{t.comment}&rdquo;</Text>
            <Text style={styles.meta}>
              {t.byId === me ? 'You' : t.byName}
              {t.where ? ` · ${t.where}` : ''}
            </Text>
            <View style={styles.row}>
              <Button
                label="Directions"
                variant="text"
                onPress={() => Linking.openURL(mapsUrl(t.name, t.where || plan.city))}
              />
              {isOrganizer ? (
                <Button
                  label={inPlan ? 'In the plan' : 'Add to the plan'}
                  variant="text"
                  disabled={inPlan}
                  onPress={() =>
                    addPlace({ name: t.name, where: t.where, note: `Recommended by ${t.byName}`, tipId: t.id })
                  }
                />
              ) : null}
            </View>
          </View>
        );
      })}

      <Text style={styles.section}>Tips from locals</Text>
      <Text style={Type.body}>No tips from locals yet</Text>

      {/* STU-16 */}
      <Text style={styles.section}>Where locals go</Text>
      <Text style={Type.body}>
        No local tips yet. Later this shows parties, bars and events for your dates from public local sources, such as
        student pages and event listings, each with its link.
      </Text>
    </Screen>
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
  cardTitle: { fontFamily: Fonts.bodyExtraBold, fontSize: 17, color: Colors.ink },
  body: { fontFamily: Fonts.body, fontSize: 15, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
  error: { fontFamily: Fonts.bodyBold, fontSize: 13, color: Colors.ciStoRed },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
});
