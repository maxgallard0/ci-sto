import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { ErrorState, Loading } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { formatPrice, getPlan, today } from '@/lib/plans';
import { useSession } from '@/lib/session';
import { useLoad } from '@/lib/use-load';
import { parsePrice } from '@/preview/plan-extras';
import { addCost, settleMyShare, usePlanData } from '@/lib/plan-data';
import { balances, settle, tripStore } from '@/preview/trip';

/** STU-22, ORG-22: add shared costs, split them equally and see who owes whom. */
export default function CostsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const { data, error, loading, reload } = useLoad(useCallback(() => getPlan(id, me), [id, me]));
  usePlanData(id);
  const allCosts = tripStore.useSnapshot().costs;
  const [saving, setSaving] = useState(false);
  const [adding, setAdding] = useState(false);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [selected, setSelected] = useState<string[] | null>(null);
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

  const { plan, members, organizer } = data;
  const people = [
    { id: plan.organizer_id, name: organizer?.full_name ?? 'Organizer' },
    ...members
      .filter((m) => m.status === 'accepted')
      .map((m) => ({ id: m.user_id, name: m.profile?.full_name ?? 'New member' })),
  ];
  const nameOf = (userId: string) => (userId === me ? 'You' : (people.find((p) => p.id === userId)?.name ?? 'Someone'));
  const costs = allCosts.filter((c) => c.planId === id);
  const chosen = selected ?? people.map((p) => p.id);
  const payments = settle(balances(costs));
  const mine = payments.filter((p) => p.from === me || p.to === me);
  const ended = plan.ends_on < today();

  async function save() {
    const cents = parsePrice(amount);
    // ORG-22 #4, STU-22 #3
    if (!cents) return setFormError('Write the amount.');
    if (!description.trim()) return setFormError('Write what it was for.');
    if (chosen.length === 0) return setFormError('Choose at least one person.');
    setSaving(true);
    try {
      await addCost(id, { amountCents: cents, description: description.trim(), sharedWith: chosen });
    } catch {
      setSaving(false);
      return setFormError('Could not save. Check your connection and try again.');
    }
    setSaving(false);
    setAdding(false);
    setAmount('');
    setDescription('');
    setSelected(null);
    setFormError(null);
  }

  const markPaid = (costId: string) =>
    settleMyShare(id, costId).catch(() => setFormError('Could not save. Check your connection and try again.'));

  return (
    <Screen>
      <Button label="Close" variant="text" onPress={() => router.back()} />
      <Text style={Type.title}>Costs</Text>
      <Text style={Type.body}>No money moves in the app. Pay each other as you like.</Text>

      {/* STU-22 #2, #4 */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{ended ? 'Who still has to pay whom' : 'Your balance'}</Text>
        {costs.length === 0 ? <Text style={styles.meta}>No costs yet.</Text> : null}
        {costs.length > 0 && (ended ? payments : mine).length === 0 ? (
          <Text style={styles.success}>{ended ? 'Everyone is even.' : 'You are even.'}</Text>
        ) : null}
        {(ended ? payments : mine).map((p, i) => (
          <Text key={i} style={styles.body}>
            {p.from === me
              ? `You owe ${nameOf(p.to)} ${formatPrice(p.cents)}`
              : p.to === me
                ? `${nameOf(p.from)} owes you ${formatPrice(p.cents)}`
                : `${nameOf(p.from)} owes ${nameOf(p.to)} ${formatPrice(p.cents)}`}
          </Text>
        ))}
      </View>

      {adding ? (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Add a cost you paid</Text>
          <TextField
            label="AMOUNT (€)"
            value={amount}
            onChangeText={setAmount}
            placeholder="42,50"
            keyboardType="decimal-pad"
          />
          <TextField
            label="FOR"
            value={description}
            onChangeText={setDescription}
            placeholder="Groceries"
            maxLength={60}
          />
          <Text style={styles.label}>SHARED WITH</Text>
          <View style={styles.chips}>
            {people.map((p) => (
              <Chip
                key={p.id}
                label={nameOf(p.id)}
                selected={chosen.includes(p.id)}
                onPress={() =>
                  setSelected(chosen.includes(p.id) ? chosen.filter((x) => x !== p.id) : [...chosen, p.id])
                }
              />
            ))}
          </View>
          {chosen.length && parsePrice(amount) ? (
            <Text style={styles.meta}>{formatPrice(Math.round(parsePrice(amount)! / chosen.length))} each</Text>
          ) : null}
          {formError ? <Notice>{formError}</Notice> : null}
          <View style={styles.row}>
            <Button label="Save" onPress={save} loading={saving} />
            <Button label="Cancel" variant="text" onPress={() => setAdding(false)} />
          </View>
        </View>
      ) : (
        <Button label="Add a cost" onPress={() => setAdding(true)} />
      )}

      <Text style={styles.section}>All costs · {costs.length}</Text>
      {costs.map((c) => {
        const myShare = c.sharedWith.includes(me) && c.paidBy !== me;
        const settled = c.settled.includes(me);
        return (
          <View key={c.id} style={styles.card}>
            <View style={styles.between}>
              <Text style={styles.cardTitle}>{c.description}</Text>
              <Text style={styles.cardTitle}>{formatPrice(c.amountCents)}</Text>
            </View>
            <Text style={styles.meta}>
              Paid by {nameOf(c.paidBy)} · split between {c.sharedWith.length}
            </Text>
            {c.settled.length ? (
              <Text style={styles.success}>Paid back: {c.settled.map(nameOf).join(', ')}</Text>
            ) : null}
            {myShare && !settled ? (
              <Button label="Mark my share as paid" variant="text" onPress={() => markPaid(c.id)} />
            ) : null}
          </View>
        );
      })}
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
  cardTitle: { fontFamily: Fonts.bodyExtraBold, fontSize: 17, color: Colors.ink },
  label: { fontFamily: Fonts.bodyExtraBold, fontSize: 13, color: Colors.muted, letterSpacing: 0.3 },
  body: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
  success: { fontFamily: Fonts.bodyBold, fontSize: 14, color: Colors.success },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink, marginTop: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  row: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  between: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
});
