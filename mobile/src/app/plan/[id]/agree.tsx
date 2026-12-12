import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Notice } from '@/components/notice';
import { PersonRow } from '@/components/person-row';
import { Screen } from '@/components/screen';
import { ErrorState, Loading } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { closeAgreement, remindAgreement, restartAgreement, sendAgreement, usePlanAgreement } from '@/lib/extras';
import { formatDateRange, formatPrice, getPlan } from '@/lib/plans';
import { useSession } from '@/lib/session';
import { useLoad } from '@/lib/use-load';
import { AGREEMENT_PARTS, daysBetween, parsePrice, useExtras } from '@/preview/plan-extras';

const STAYS = ['Hostel', 'Hotel', 'Apartment', 'Mountain hut', 'Camping'];

/** ORG-05: the Organizer asks the group to OK the dates, days, budget and stay before booking. */
export default function AgreeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const { data, error, loading, reload } = useLoad(useCallback(() => getPlan(id), [id]));
  usePlanAgreement(id);
  const agreement = useExtras(id).agreement;
  const [stay, setStay] = useState('');
  const [budget, setBudget] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function act(action: () => Promise<void>) {
    setBusy(true);
    setFormError(null);
    try {
      await action();
    } catch (e) {
      setFormError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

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
  const budgetText = budget ?? (plan.price_cents === null ? '' : String(plan.price_cents / 100));

  function send() {
    const cents = parsePrice(budgetText);
    if (!stay.trim()) return setFormError('Choose the type of stay.');
    if (cents === undefined) return setFormError('Write the budget as a number, for example 180.');
    act(() =>
      sendAgreement(id, {
        dates: formatDateRange(plan.starts_on, plan.ends_on),
        days: daysBetween(plan.starts_on, plan.ends_on),
        budgetCents: cents,
        stay: stay.trim(),
      }),
    );
  }

  // Step 1: set up and send.
  if (!agreement) {
    return (
      <Screen footer={<Button label="Send to the group" onPress={send} disabled={going.length === 0} loading={busy} />}>
        <Button label="Cancel" variant="text" onPress={() => router.back()} />
        <Text style={Type.title}>Get everyone&apos;s OK</Text>
        <Text style={Type.body}>
          Before you book, everyone who joined confirms the dates, the number of days, the budget and the type of stay.
        </Text>
        {going.length === 0 ? (
          <Notice>Nobody has joined yet. Accept people first, then ask for their OK.</Notice>
        ) : null}
        <View style={styles.card}>
          <Text style={styles.label}>Dates</Text>
          <Text style={styles.value}>{formatDateRange(plan.starts_on, plan.ends_on)}</Text>
          <Text style={styles.label}>Number of days</Text>
          <Text style={styles.value}>{daysBetween(plan.starts_on, plan.ends_on)}</Text>
          <Text style={styles.hint}>To change the dates, edit the plan first.</Text>
        </View>
        <TextField
          label="BUDGET PER PERSON (€)"
          value={budgetText}
          onChangeText={setBudget}
          placeholder="Leave empty if not decided"
          keyboardType="decimal-pad"
        />
        <Text style={styles.fieldLabel}>TYPE OF STAY</Text>
        <View style={styles.chips}>
          {STAYS.map((s) => (
            <Chip key={s} label={s} selected={stay === s} onPress={() => setStay(s)} />
          ))}
        </View>
        {formError ? <Notice>{formError}</Notice> : null}
      </Screen>
    );
  }

  // Step 2: answers.
  const ok = going.filter((m) => agreement.answers[m.user_id]?.kind === 'ok');
  const changes = going.filter((m) => agreement.answers[m.user_id]?.kind === 'change');
  const missing = going.filter((m) => !agreement.answers[m.user_id]);
  const allAgreed = going.length > 0 && ok.length === going.length;

  const remind = (userId: string) => act(() => remindAgreement(id, userId, Object.keys(agreement.reminded)));
  const closePlan = () => act(() => closeAgreement(id));
  const startAgain = () => act(() => restartAgreement(id));

  return (
    <Screen
      footer={
        agreement.closedAt ? null : allAgreed ? (
          <Button label="Close the plan" onPress={closePlan} loading={busy} />
        ) : null
      }>
      <Button label="Close" variant="text" onPress={() => router.back()} />
      <Text style={Type.title}>Group OK</Text>
      {agreement.closedAt ? (
        <Notice>The plan is closed. You can book now.</Notice>
      ) : allAgreed ? (
        <Notice>Everyone agreed.</Notice>
      ) : (
        <Text style={Type.body}>
          {ok.length} of {going.length} said OK.
        </Text>
      )}
      <View style={styles.card}>
        <Text style={styles.label}>Dates</Text>
        <Text style={styles.value}>{agreement.dates}</Text>
        <Text style={styles.label}>Number of days</Text>
        <Text style={styles.value}>{agreement.days}</Text>
        <Text style={styles.label}>Budget per person</Text>
        <Text style={styles.value}>{formatPrice(agreement.budgetCents)}</Text>
        <Text style={styles.label}>Type of stay</Text>
        <Text style={styles.value}>{agreement.stay}</Text>
      </View>

      <Text style={styles.section}>Suggested a change · {changes.length}</Text>
      {changes.map((m) => {
        const a = agreement.answers[m.user_id];
        if (a?.kind !== 'change') return null;
        const part = AGREEMENT_PARTS.find((p) => p.key === a.part)?.label;
        return (
          <View key={m.user_id} style={styles.card}>
            <PersonRow id={m.user_id} name={m.profile?.full_name} photo={m.profile?.avatar_url} />
            <Badge label={part ?? 'Change'} tone="soft" />
            <Text style={styles.comment}>&ldquo;{a.comment}&rdquo;</Text>
          </View>
        );
      })}
      <Text style={styles.section}>OK · {ok.length}</Text>
      {ok.map((m) => (
        <PersonRow key={m.user_id} id={m.user_id} name={m.profile?.full_name} photo={m.profile?.avatar_url} />
      ))}
      <Text style={styles.section}>No answer yet · {missing.length}</Text>
      {missing.map((m) => (
        <PersonRow
          key={m.user_id}
          id={m.user_id}
          name={m.profile?.full_name}
          photo={m.profile?.avatar_url}
          detail={agreement.reminded[m.user_id] ? 'Reminder sent' : null}
          action={
            agreement.reminded[m.user_id] ? null : (
              <Button label="Remind" variant="text" onPress={() => remind(m.user_id)} />
            )
          }
        />
      ))}
      {formError ? <Notice>{formError}</Notice> : null}
      {!agreement.closedAt ? <Button label="Change and ask again" variant="text" onPress={startAgain} /> : null}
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
  label: { fontFamily: Fonts.body, fontSize: 12, color: Colors.muted, marginTop: 6 },
  value: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  hint: { fontFamily: Fonts.body, fontSize: 13, color: Colors.muted, marginTop: 8 },
  fieldLabel: { fontFamily: Fonts.bodyExtraBold, fontSize: 13, color: Colors.muted, letterSpacing: 0.3 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink, marginTop: 8 },
  comment: { fontFamily: Fonts.body, fontSize: 15, color: Colors.ink },
});
