/**
 * Phase 1 preview sections for the plan page. They use example data from
 * src/preview/plan-extras.ts and are marked with a "Preview" badge.
 */
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { PreviewBanner } from '@/components/preview-banner';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius, TouchTarget } from '@/constants/theme';
import { formatDateRange, formatDay, formatPrice, today, toIsoDate, type Plan } from '@/lib/plans';
import {
  AGREEMENT_PARTS,
  CHANGE_KINDS,
  daysBetween,
  extrasStore,
  updateExtras,
  useExtras,
  type Agreement,
  type AgreementPart,
  type Deposit,
} from '@/preview/plan-extras';

type IconName = keyof typeof Ionicons.glyphMap;

// ORG-01: label and options -------------------------------------------------

export function SpendStyleBlock({ planId }: { planId: string }) {
  const style = useExtras(planId).style;
  if (!style) return null;
  return (
    <View style={styles.block}>
      <View style={styles.row}>
        <Badge label={style.label} tone="lime" />
        <Badge label="Preview" tone="ink" />
      </View>
      {style.options.length ? (
        <View style={styles.card}>
          <Text style={styles.eyebrow}>Options</Text>
          {style.options.map((o) => (
            <View key={o.id} style={styles.option}>
              <View style={styles.flex}>
                <Text style={styles.strong}>{o.name}</Text>
                <Text style={styles.meta}>{o.label}</Text>
              </View>
              <Text style={styles.strong}>{formatPrice(o.priceCents)}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

/** ORG-01 #4: an option without a price blocks publishing. */
export function missingOptionPrice(planId: string) {
  return (extrasStore.get().plans[planId]?.style?.options ?? []).some((o) => o.priceCents === null);
}

// ORG-19: the change banner for people who joined --------------------------

export function ChangeBanner({ planId, me, asOrganizer }: { planId: string; me: string; asOrganizer?: boolean }) {
  const changes = useExtras(planId).changes ?? [];
  const latest = changes[0];
  if (!latest) return null;
  const kind = CHANGE_KINDS.find((k) => k.key === latest.kind)?.label ?? 'Change';
  const answer = latest.answers[me];
  const reply = (value: 'in' | 'out') =>
    updateExtras(planId, (prev) => ({
      ...prev,
      changes: (prev.changes ?? []).map((c) =>
        c.id === latest.id ? { ...c, answers: { ...c.answers, [me]: value } } : c,
      ),
    }));
  return (
    <View style={[styles.card, styles.highlight]}>
      <View style={styles.row}>
        <Badge label={`Changed: ${kind}`} tone="blue" />
        <Badge label="Preview" tone="ink" />
      </View>
      <Text style={styles.strong}>
        {latest.before ? `${latest.before} → ` : ''}
        {latest.after}
      </Text>
      {latest.note ? <Text style={styles.meta}>{latest.note}</Text> : null}
      {asOrganizer ? (
        <Text style={styles.meta}>
          Everyone who joined sees this at the top of the plan{latest.big ? ' and is asked "Still in?"' : ''}.
        </Text>
      ) : latest.big ? (
        answer ? (
          <Text style={styles.success}>{answer === 'in' ? "You said you're still in." : 'You said you are out.'}</Text>
        ) : (
          <>
            <Text style={styles.strong}>Still in?</Text>
            <View style={styles.row}>
              <Button label="Yes, I'm in" onPress={() => reply('in')} />
              <Button label="I'm out" variant="text" onPress={() => reply('out')} />
            </View>
          </>
        )
      ) : null}
    </View>
  );
}

// ORG-05: the group OK, for people who joined ------------------------------

function exampleAgreement(plan: Plan): Agreement {
  return {
    sentAt: new Date().toISOString(),
    dates: formatDateRange(plan.starts_on, plan.ends_on),
    days: daysBetween(plan.starts_on, plan.ends_on),
    budgetCents: plan.price_cents,
    stay: 'Hostel',
    answers: {},
    reminded: {},
    closedAt: null,
  };
}

export function AgreementCard({ plan, me, organizerName }: { plan: Plan; me: string; organizerName: string }) {
  const stored = useExtras(plan.id).agreement;
  const agreement = stored ?? exampleAgreement(plan);
  const answer = agreement.answers[me];
  const [suggesting, setSuggesting] = useState(false);
  const [part, setPart] = useState<AgreementPart>('budget');
  const [comment, setComment] = useState('');

  const save = (value: Agreement['answers'][string]) => {
    updateExtras(plan.id, (prev) => {
      const base = prev.agreement ?? agreement;
      return { ...prev, agreement: { ...base, answers: { ...base.answers, [me]: value } } };
    });
    setSuggesting(false);
  };

  return (
    <View style={styles.card}>
      <PreviewBanner note={stored ? 'Not saved yet.' : 'Example request. Not saved yet.'} />
      <Text style={styles.title}>{organizerName} asks for your OK</Text>
      <InfoLine label="Dates" value={agreement.dates} />
      <InfoLine label="Number of days" value={String(agreement.days)} />
      <InfoLine label="Budget per person" value={formatPrice(agreement.budgetCents)} />
      <InfoLine label="Type of stay" value={agreement.stay} />
      {answer && !suggesting ? (
        <>
          <Text style={styles.success}>
            {answer.kind === 'ok' ? 'You said OK.' : `You suggested a change: "${answer.comment}"`}
          </Text>
          <Button label="Change my answer" variant="text" onPress={() => setSuggesting(true)} />
        </>
      ) : suggesting ? (
        <>
          <Text style={styles.eyebrow}>What do you want to change?</Text>
          <View style={styles.row}>
            {AGREEMENT_PARTS.map((p) => (
              <Chip key={p.key} label={p.label} selected={part === p.key} onPress={() => setPart(p.key)} />
            ))}
          </View>
          <TextField label="YOUR SUGGESTION" value={comment} onChangeText={setComment} placeholder="Could we keep it under €150?" maxLength={200} />
          <View style={styles.row}>
            <Button
              label="Send suggestion"
              onPress={() => save({ kind: 'change', part, comment: comment.trim() })}
              disabled={!comment.trim()}
            />
            <Button label="OK" variant="text" onPress={() => save({ kind: 'ok' })} />
          </View>
        </>
      ) : (
        <View style={styles.row}>
          <Button label="OK" onPress={() => save({ kind: 'ok' })} />
          <Button label="Suggest a change" variant="text" onPress={() => setSuggesting(true)} />
        </View>
      )}
    </View>
  );
}

// ORG-12, ORG-13: the deposit, for people who joined -----------------------

function exampleDeposit(plan: Plan): Deposit {
  const start = new Date(`${plan.starts_on}T00:00:00`);
  start.setDate(start.getDate() - 7);
  const weekBefore = toIsoDate(start);
  return { amountCents: 5000, deadline: weekBefore < today() ? plan.starts_on : weekBefore, paid: {}, reminded: {} };
}

export function DepositCard({ plan, me }: { plan: Plan; me: string }) {
  const stored = useExtras(plan.id).deposit;
  const deposit = stored ?? exampleDeposit(plan);
  const paid = deposit.paid[me];
  const passed = deposit.deadline < today();
  const pay = () =>
    updateExtras(plan.id, (prev) => {
      const base = prev.deposit ?? deposit;
      return { ...prev, deposit: { ...base, paid: { ...base.paid, [me]: new Date().toISOString() } } };
    });
  return (
    <View style={styles.card}>
      <PreviewBanner note={stored ? 'No real payment.' : 'Example request. No real payment.'} />
      <Text style={styles.title}>Deposit</Text>
      <Text style={styles.big}>{formatPrice(deposit.amountCents)}</Text>
      <Text style={styles.meta}>Pay by {formatDay(deposit.deadline)} to keep your spot.</Text>
      {paid ? (
        <Text style={styles.success}>Paid. Your spot is confirmed.</Text>
      ) : passed ? (
        <Text style={styles.meta}>The deadline has passed. Ask the Organizer if there is still a spot.</Text>
      ) : (
        <Button label={`Pay ${formatPrice(deposit.amountCents)}`} onPress={pay} />
      )}
    </View>
  );
}

// Organizer tools -----------------------------------------------------------

export function OrganizerTools({ plan, goingCount }: { plan: Plan; goingCount: number }) {
  const extras = useExtras(plan.id);
  const agreement = extras.agreement;
  const okCount = agreement ? Object.values(agreement.answers).filter((a) => a.kind === 'ok').length : 0;
  const deposit = extras.deposit;
  const paidCount = deposit ? Object.keys(deposit.paid).length : 0;
  const lastChange = extras.changes?.[0];
  const open = (pathname: '/plan/[id]/style' | '/plan/[id]/agree' | '/plan/[id]/deposit' | '/plan/[id]/change', view?: string) =>
    router.push({ pathname, params: view ? { id: plan.id, view } : { id: plan.id } });

  return (
    <View style={styles.block}>
      <View style={styles.row}>
        <Text style={styles.section}>Organizer tools</Text>
        <Badge label="Preview" tone="ink" />
      </View>
      <ToolRow
        icon="pricetag-outline"
        title="Spending style"
        detail={extras.style ? extras.style.label : 'Not set'}
        onPress={() => open('/plan/[id]/style')}
      />
      <ToolRow
        icon="checkmark-done-outline"
        title="Group OK"
        detail={
          agreement
            ? agreement.closedAt
              ? 'Plan closed'
              : `${okCount} of ${goingCount} said OK`
            : 'Ask for OK on dates, budget and stay'
        }
        onPress={() => open('/plan/[id]/agree')}
      />
      <ToolRow
        icon="wallet-outline"
        title="Deposit"
        detail={deposit ? `${paidCount} of ${goingCount} paid` : 'Ask for a deposit'}
        onPress={() => open('/plan/[id]/deposit')}
      />
      <ToolRow
        icon="megaphone-outline"
        title="Share a change"
        detail={lastChange ? `Last: ${lastChange.after}` : 'Tell everyone at once'}
        onPress={() => open('/plan/[id]/change')}
      />
      {lastChange ? (
        <Button label="See who is still in" variant="text" onPress={() => open('/plan/[id]/change', 'answers')} />
      ) : null}
    </View>
  );
}

// PAR-02: offers from Partners on the plan ----------------------------------

export function PartnerOffers({ planId, goingCount }: { planId: string; goingCount: number }) {
  const offers = extrasStore.use().offers.filter((o) => o.planId === planId);
  if (!offers.length) return null;
  return (
    <View style={styles.block}>
      <View style={styles.row}>
        <Text style={styles.section}>Offers from Partners</Text>
        <Badge label="Preview" tone="ink" />
      </View>
      {offers.map((o) => (
        <View key={o.id} style={styles.card}>
          <Text style={styles.meta}>{o.partnerName}</Text>
          <Text style={styles.title}>{o.title}</Text>
          {o.details ? <Text style={styles.body}>{o.details}</Text> : null}
          <Text style={styles.strong}>{formatPrice(o.priceCents)} per person</Text>
          {o.minPeople ? (
            <Text style={goingCount >= o.minPeople ? styles.success : styles.meta}>
              {goingCount >= o.minPeople
                ? 'Minimum group reached'
                : `Needs ${o.minPeople - goingCount} more ${o.minPeople - goingCount === 1 ? 'person' : 'people'}`}
            </Text>
          ) : null}
        </View>
      ))}
    </View>
  );
}

// Small parts ---------------------------------------------------------------

function InfoLine({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoLine}>
      <Text style={styles.meta}>{label}</Text>
      <Text style={styles.strong}>{value}</Text>
    </View>
  );
}

/** Info row from the design system: icon circle, title, detail. */
function ToolRow({ icon, title, detail, onPress }: { icon: IconName; title: string; detail: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.toolRow, pressed && styles.pressed]}>
      <View style={styles.iconCircle}>
        <Ionicons name={icon} size={20} color={Colors.ink} />
      </View>
      <View style={styles.flex}>
        <Text style={styles.strong}>{title}</Text>
        <Text style={styles.meta} numberOfLines={1}>
          {detail}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={Colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  block: { gap: 10 },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  flex: { flex: 1 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 8,
  },
  highlight: { borderColor: Colors.blue },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink },
  title: { fontFamily: Fonts.bodyExtraBold, fontSize: 17, color: Colors.ink },
  eyebrow: { fontFamily: Fonts.bodyExtraBold, fontSize: 12, letterSpacing: 0.3, textTransform: 'uppercase', color: Colors.muted },
  strong: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  body: { fontFamily: Fonts.body, fontSize: 15, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
  success: { fontFamily: Fonts.bodyBold, fontSize: 14, color: Colors.success },
  big: { fontFamily: Fonts.display, fontSize: 26, color: Colors.ink },
  option: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 4 },
  infoLine: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  toolRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: TouchTarget + 12,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  pressed: { opacity: 0.7 },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
