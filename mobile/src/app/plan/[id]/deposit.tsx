import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { DateField } from '@/components/date-field';
import { Notice } from '@/components/notice';
import { PersonRow } from '@/components/person-row';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { ErrorState, Loading } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { formatDay, formatPrice, getPlan, today } from '@/lib/plans';
import { useSession } from '@/lib/session';
import { useLoad } from '@/lib/use-load';
import { examplePaid, parsePrice, updateExtras, useExtras } from '@/preview/plan-extras';

/**
 * ORG-12 and ORG-13: the Organizer asks for a deposit with a deadline and sees who paid.
 * Preview only: there are no real payments. Conflict C-02 (who holds the money) is open.
 */
export default function DepositScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const { data, error, loading, reload } = useLoad(useCallback(() => getPlan(id), [id]));
  const deposit = useExtras(id).deposit;
  const [amount, setAmount] = useState('');
  const [deadline, setDeadline] = useState('');
  const [errors, setErrors] = useState<{ amount?: string; deadline?: string }>({});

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
  const going = members.filter((m) => m.status === 'accepted' && m.user_id !== me);

  function ask() {
    const cents = parsePrice(amount);
    const next: typeof errors = {};
    if (!cents) next.amount = 'Write the deposit per person, for example 50.';
    if (!deadline) next.deadline = 'Choose the last day to pay.';
    setErrors(next);
    if (Object.keys(next).length || !cents) return;
    updateExtras(id, (prev) => ({
      ...prev,
      deposit: { amountCents: cents, deadline, paid: examplePaid(going.map((m) => m.user_id)), reminded: {} },
    }));
  }

  if (!deposit) {
    return (
      <Screen footer={<Button label="Ask for the deposit" onPress={ask} />}>
        <Button label="Cancel" variant="text" onPress={() => router.back()} />
        <PreviewBanner note="Example data. There are no real payments yet." />
        <Text style={Type.title}>Deposit</Text>
        <Text style={Type.body}>
          Everyone who joined pays a deposit before the deadline. Then you know who is really coming before you book.
        </Text>
        <TextField
          label="DEPOSIT PER PERSON (€)"
          value={amount}
          onChangeText={setAmount}
          placeholder="50"
          keyboardType="decimal-pad"
          error={errors.amount}
        />
        <DateField
          label="PAY BY"
          value={deadline}
          onChange={setDeadline}
          min={today()}
          initialMonth={plan.starts_on}
          error={errors.deadline}
        />
        <Text style={styles.hint}>Open question for the team (C-02): who holds the money, and is it refunded?</Text>
      </Screen>
    );
  }

  const passed = deposit.deadline < today();
  const paid = going.filter((m) => deposit.paid[m.user_id]);
  const unpaid = going.filter((m) => !deposit.paid[m.user_id]);
  const allPaid = going.length > 0 && unpaid.length === 0;
  const remind = (userId: string) =>
    updateExtras(id, (prev) => ({
      ...prev,
      deposit: prev.deposit && {
        ...prev.deposit,
        reminded: { ...prev.deposit.reminded, [userId]: new Date().toISOString() },
      },
    }));

  return (
    <Screen>
      <Button label="Close" variant="text" onPress={() => router.back()} />
      <PreviewBanner note="Other people's payments are examples. There are no real payments yet." />
      <Text style={Type.title}>Deposit</Text>
      <View style={styles.card}>
        <Text style={styles.big}>{formatPrice(deposit.amountCents)}</Text>
        <Text style={styles.meta}>per person · pay by {formatDay(deposit.deadline)}</Text>
        <Text style={styles.meta}>
          {paid.length} of {going.length} paid · {formatPrice(deposit.amountCents * paid.length)} collected
        </Text>
      </View>
      {allPaid ? (
        <Notice>{`All confirmed. Ready to book: ${paid.length + 1} beds, you included.`}</Notice>
      ) : passed ? (
        <Notice>The deadline has passed. People who did not pay lost their spot.</Notice>
      ) : null}

      <Text style={styles.section}>Confirmed · {paid.length}</Text>
      {paid.length === 0 ? <Text style={styles.hint}>Nobody has paid yet.</Text> : null}
      {paid.map((m) => (
        <PersonRow key={m.user_id} id={m.user_id} name={m.profile?.full_name} photo={m.profile?.avatar_url} detail="Paid" />
      ))}

      <Text style={styles.section}>
        {passed ? 'Not confirmed' : 'Not paid yet'} · {unpaid.length}
      </Text>
      {unpaid.map((m) => (
        <PersonRow
          key={m.user_id}
          id={m.user_id}
          name={m.profile?.full_name}
          photo={m.profile?.avatar_url}
          detail={
            passed ? 'Not paid · spot is free' : deposit.reminded[m.user_id] ? 'Reminder sent' : 'Not paid'
          }
          action={
            passed || deposit.reminded[m.user_id] ? null : (
              <Button label="Remind" variant="text" onPress={() => remind(m.user_id)} />
            )
          }
        />
      ))}
      <Button
        label="Change the deposit"
        variant="text"
        onPress={() => updateExtras(id, (prev) => ({ ...prev, deposit: undefined }))}
      />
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
    gap: 4,
  },
  big: { fontFamily: Fonts.display, fontSize: 26, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
  hint: { fontFamily: Fonts.body, fontSize: 13, color: Colors.muted },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink, marginTop: 8 },
});
