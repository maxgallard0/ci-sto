import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { formatDateRange, formatPrice, type MemberStatus, type PlanCard as Card } from '@/lib/plans';
import { joinWords } from '@/lib/interests';
import { useExtras } from '@/preview/plan-extras';

const memberLabel: Record<MemberStatus, string> = {
  requested: 'Request sent',
  accepted: "You're in",
  declined: "Didn't work out",
};

export function PlanCard({
  plan,
  memberStatus,
  sharedInterests,
}: {
  plan: Card;
  memberStatus?: MemberStatus;
  sharedInterests?: string[];
}) {
  const extras = useExtras(plan.id);
  const style = extras.style;
  const going = plan.going_count === 1 ? '1 person going' : `${plan.going_count} people going`;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/plan/[id]', params: { id: plan.id } })}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.row}>
        <Badge label={plan.kind === 'trip' ? 'Trip' : 'Event'} tone="ink" />
        {plan.status === 'draft' ? <Badge label="Draft" tone="soft" /> : null}
        {extras.cerchiaOnly ? <Badge label="Cerchia only" tone="soft" /> : null}
        {memberStatus ? (
          <Badge
            label={memberLabel[memberStatus]}
            tone={memberStatus === 'accepted' ? 'lime' : memberStatus === 'declined' ? 'soft' : 'blue'}
          />
        ) : null}
      </View>
      <Text style={styles.title}>{plan.title}</Text>
      <Text style={styles.meta}>
        {plan.city} · {formatDateRange(plan.starts_on, plan.ends_on)}
      </Text>
      {style ? <Badge label={style.label} tone="soft" /> : null}
      {sharedInterests?.length ? (
        <Badge label={`People who like ${joinWords(sharedInterests.slice(0, 2))}`} tone="blue" />
      ) : null}
      <View style={styles.footer}>
        <Text style={styles.going}>{going}</Text>
        <Text style={styles.price}>{formatPrice(plan.price_cents)}</Text>
      </View>
    </Pressable>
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
  pressed: { opacity: 0.9 },
  row: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  title: { fontFamily: Fonts.bodyExtraBold, fontSize: 19, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  going: { fontFamily: Fonts.bodyBold, fontSize: 13, color: Colors.success },
  price: { fontFamily: Fonts.bodyExtraBold, fontSize: 15, color: Colors.ink },
});
