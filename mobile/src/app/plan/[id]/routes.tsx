import * as Linking from 'expo-linking';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Notice } from '@/components/notice';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { ErrorState, Loading } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { getPlan } from '@/lib/plans';
import { getMyProfile } from '@/lib/profile';
import { useSession } from '@/lib/session';
import { useLoad } from '@/lib/use-load';
import { moreStore, setMore, walkUrl, type Route } from '@/preview/more';
import { newId } from '@/preview/plan-extras';
import { usePlanTrip } from '@/lib/trip';
import { tripStore } from '@/preview/trip';

/**
 * STU-21: routes by theme inside a trip, built from the plan's places.
 * Walking time comes from Google Maps when you open the directions.
 */
export default function RoutesScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const { data, error, loading, reload } = useLoad(
    useCallback(async () => {
      const [plan, profile] = await Promise.all([getPlan(id, me), getMyProfile(me)]);
      return { ...plan, myName: profile.full_name ?? 'You' };
    }, [id, me]),
  );
  const { routes: all, progress } = moreStore.useSnapshot();
  const routes = all[id] ?? [];
  usePlanTrip(id);
  const places = tripStore.useSnapshot().places.filter((p) => p.planId === id);
  const [open, setOpen] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [theme, setTheme] = useState('');
  const [stops, setStops] = useState<string[]>([]);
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

  const { plan, myName } = data;
  const setRoutes = (update: (r: Route[]) => Route[]) =>
    setMore((s) => ({ ...s, routes: { ...s.routes, [id]: update(s.routes[id] ?? []) } }));

  function create() {
    if (theme.trim().length < 3) return setMessage('Write the theme, for example "Brutalist buildings".');
    const route: Route = { id: newId(), theme: theme.trim(), stops, people: { [me]: myName }, createdBy: myName };
    setRoutes((r) => [...r, route]);
    setOpen(route.id);
    setAdding(false);
    setTheme('');
    setStops([]);
    setMessage(null);
  }

  return (
    <Screen>
      <Button label="Close" variant="text" onPress={() => router.back()} />
      <PreviewBanner note="Not saved yet." />
      <Text style={Type.title}>Routes</Text>
      <Text style={Type.body}>Choose a theme and walk the places in order, even when the group splits up.</Text>

      {routes.length === 0 && !adding ? <Text style={Type.body}>No themes yet. Start one.</Text> : null}
      {routes.map((r) => {
        const mine = Boolean(r.people[me]);
        const others = Object.entries(r.people)
          .filter(([pid]) => pid !== me)
          .map(([, n]) => n.split(' ')[0]);
        const at = Math.min(progress[r.id] ?? 0, Math.max(0, r.stops.length - 1));
        const finished = (progress[r.id] ?? 0) >= r.stops.length && r.stops.length > 0;
        return (
          <View key={r.id} style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.title}>{r.theme}</Text>
              {mine ? <Badge label="You chose it" tone="lime" /> : null}
            </View>
            <Text style={styles.meta}>
              {r.stops.length} {r.stops.length === 1 ? 'stop' : 'stops'}
              {others.length ? ` · Also going: ${others.join(', ')}` : ''}
            </Text>
            {!mine ? (
              <Button
                label="Choose this theme"
                variant="text"
                onPress={() =>
                  setRoutes((list) =>
                    list.map((x) => (x.id === r.id ? { ...x, people: { ...x.people, [me]: myName } } : x)),
                  )
                }
              />
            ) : null}
            {r.stops.length === 0 ? (
              <>
                <Text style={styles.body}>No route for this theme yet</Text>
                <Button
                  label="Suggest a place"
                  variant="text"
                  onPress={() => router.push({ pathname: '/plan/[id]/tips', params: { id } })}
                />
              </>
            ) : open === r.id ? (
              <View style={styles.stops}>
                {r.stops.map((s, i) => (
                  <Text key={`${s}${i}`} style={i === at && !finished ? styles.current : styles.meta}>
                    {i + 1}. {s}
                  </Text>
                ))}
                {finished ? (
                  <Text style={styles.success}>Route done</Text>
                ) : (
                  <>
                    <Text style={styles.strong}>Now: {r.stops[at]}</Text>
                    {at + 1 < r.stops.length ? (
                      <>
                        <Text style={styles.meta}>Next stop: {r.stops[at + 1]}</Text>
                        <Button
                          label="Walk to the next stop"
                          variant="text"
                          onPress={() => Linking.openURL(walkUrl(r.stops[at], r.stops[at + 1], plan.city))}
                        />
                      </>
                    ) : (
                      <Text style={styles.meta}>This is the last stop.</Text>
                    )}
                    <Button
                      label="I finished this stop"
                      onPress={() => setMore((s) => ({ ...s, progress: { ...s.progress, [r.id]: at + 1 } }))}
                    />
                  </>
                )}
              </View>
            ) : (
              <Button label="Follow the route" variant="text" onPress={() => setOpen(r.id)} />
            )}
          </View>
        );
      })}

      {adding ? (
        <View style={styles.card}>
          <TextField
            label="THEME"
            value={theme}
            onChangeText={setTheme}
            placeholder="Brutalist buildings"
            maxLength={40}
          />
          <Text style={styles.label}>STOPS, IN ORDER</Text>
          {places.length === 0 ? (
            <Text style={styles.meta}>
              The plan has no places yet. You can still start the theme and add places later.
            </Text>
          ) : (
            <View style={styles.chips}>
              {places.map((p) => {
                const n = stops.indexOf(p.name);
                return (
                  <Chip
                    key={p.id}
                    label={n >= 0 ? `${n + 1}. ${p.name}` : p.name}
                    selected={n >= 0}
                    onPress={() => setStops(n >= 0 ? stops.filter((s) => s !== p.name) : [...stops, p.name])}
                  />
                );
              })}
            </View>
          )}
          <Button label="Start the theme" onPress={create} />
          <Button label="Cancel" variant="text" onPress={() => setAdding(false)} />
        </View>
      ) : (
        <Button label="New theme" onPress={() => setAdding(true)} />
      )}
      {message ? <Notice>{message}</Notice> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 8,
  },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  stops: { gap: 6 },
  label: { fontFamily: Fonts.bodyExtraBold, fontSize: 13, color: Colors.muted, letterSpacing: 0.3 },
  title: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink },
  strong: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  current: { fontFamily: Fonts.bodyExtraBold, fontSize: 15, color: Colors.blue },
  body: { fontFamily: Fonts.body, fontSize: 15, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
  success: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.success },
});
