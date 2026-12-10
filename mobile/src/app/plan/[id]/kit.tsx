import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { ErrorState, Loading } from '@/components/state';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { formatPrice, getPlan } from '@/lib/plans';
import { useLoad } from '@/lib/use-load';
import { newId } from '@/preview/plan-extras';
import { addDays, partnerMore, partnerStore } from '@/preview/partner';

/** PAR-04 #1, #2: the Organizer adds a Partner's home kit to a plan at home. */
export default function KitScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, error, loading, reload } = useLoad(useCallback(() => getPlan(id), [id]));
  const { kits, planKits } = partnerMore.useSnapshot();
  const partnerName = partnerStore.useSnapshot().profile.name.trim() || 'the Partner';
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
  const people = members.filter((m) => m.status === 'accepted').length + 1;
  const added = planKits.filter((k) => k.planId === id);

  return (
    <Screen>
      <Button label="Close" variant="text" onPress={() => router.back()} />
      <PreviewBanner note="Not saved yet. Kits come from the Partner preview on this phone." />
      <Text style={Type.title}>Add a home kit</Text>
      <Text style={Type.body}>
        {partnerName} gets the date, the area ({plan.city}) and the number of people ({people}). Not your address.
      </Text>
      {kits.length === 0 ? <Text style={Type.body}>No home kits yet.</Text> : null}
      {kits.map((k) => {
        const isAdded = added.some((a) => a.kitId === k.id);
        return (
          <Pressable
            key={k.id}
            accessibilityRole="button"
            disabled={isAdded}
            onPress={() => {
              partnerMore.set((s) => ({
                ...s,
                planKits: [
                  ...s.planKits,
                  {
                    id: newId(),
                    kitId: k.id,
                    kitTitle: k.title,
                    planId: plan.id,
                    planTitle: plan.title,
                    area: plan.city,
                    date: plan.starts_on,
                    people,
                    returnBy: addDays(plan.ends_on, k.returnDays),
                    returned: false,
                  },
                ],
              }));
              setMessage(`Added. ${partnerName} sees it with the date and the number of people.`);
            }}
            style={[styles.card, isAdded && styles.added]}>
            <Text style={styles.title}>{k.title}</Text>
            <Text style={styles.meta}>
              {formatPrice(k.priceCents)} · {k.included}
            </Text>
            <Text style={styles.strong}>{isAdded ? 'Added to the plan' : 'Add to the plan'}</Text>
          </Pressable>
        );
      })}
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
    gap: 6,
  },
  added: { borderColor: Colors.blue },
  title: { fontFamily: Fonts.bodyExtraBold, fontSize: 17, color: Colors.ink },
  strong: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.blue },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
});
