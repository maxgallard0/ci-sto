/**
 * STU-13: after a plan does not work out, show other open plans.
 * Plans in the same city or of the same kind come first. Full plans are left out.
 */
import { useCallback } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { PlanCard } from '@/components/plan-card';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { listPublishedPlans, type Plan } from '@/lib/plans';
import { useLoad } from '@/lib/use-load';

export function SimilarPlans({ plan, me }: { plan: Plan; me: string }) {
  const { data } = useLoad(useCallback(() => listPublishedPlans(), []));
  const score = (p: { city: string; kind: string }) => Number(p.city === plan.city) * 2 + Number(p.kind === plan.kind);
  const others = (data ?? [])
    .filter((p) => p.id !== plan.id && p.organizer_id !== me)
    .filter((p) => p.capacity === null || p.going_count < p.capacity)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 3);

  return (
    <View style={styles.block}>
      <View style={styles.note}>
        <Text style={styles.title}>This one didn&apos;t work out</Text>
        <Text style={styles.body}>
          Groups fill up and plans change. There are other plans open right now, and your Cerchia keeps growing with
          every plan.
        </Text>
      </View>
      {others.length ? (
        <>
          <Text style={styles.section}>Open plans you might like</Text>
          {others.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </>
      ) : data ? (
        <Text style={styles.body}>No other open plans right now. Check Plans again soon.</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  block: { gap: 12 },
  note: {
    backgroundColor: Colors.surface2,
    borderRadius: Radius.md,
    padding: 16,
    gap: 6,
  },
  title: { fontFamily: Fonts.bodyExtraBold, fontSize: 17, color: Colors.ink },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink },
  body: { fontFamily: Fonts.body, fontSize: 15, color: Colors.ink },
});
