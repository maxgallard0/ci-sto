import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/avatar';
import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { CiStoButton } from '@/components/ci-sto-button';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { ErrorState, Loading } from '@/components/state';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import {
  formatDateRange,
  formatDay,
  formatPrice,
  formatTime,
  getPlan,
  type Activity,
  type Member,
} from '@/lib/plans';
import { useSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';
import { useLoad } from '@/lib/use-load';

function confirm(title: string, message: string, onYes: () => void) {
  if (Platform.OS === 'web') {
    if (window.confirm(`${title}\n\n${message}`)) onYes();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Yes', style: 'destructive', onPress: onYes },
  ]);
}

function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/');
}

function groupByDay(activities: Activity[]) {
  const days = new Map<string, Activity[]>();
  for (const activity of activities) {
    days.set(activity.day, [...(days.get(activity.day) ?? []), activity]);
  }
  return [...days.entries()];
}

export default function PlanScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useSession();
  const userId = session?.user.id;
  const { data, error, loading, reload } = useLoad(useCallback(() => getPlan(id), [id]));
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [showPriceDetails, setShowPriceDetails] = useState(false);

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
        <Button label="Back" variant="text" onPress={goBack} />
        <ErrorState message={error ?? 'This plan is not available.'} onRetry={reload} />
      </Screen>
    );
  }

  const { plan, activities, members, organizer } = data;
  const isOrganizer = plan.organizer_id === userId;
  const going = members.filter((m) => m.status === 'accepted');
  const requests = members.filter((m) => m.status === 'requested');
  const mine = members.find((m) => m.user_id === userId);
  const isFull = plan.capacity !== null && going.length >= plan.capacity;
  const hasPriceDetails = plan.price_includes.length > 0 || plan.price_excludes.length > 0;

  async function run(action: () => PromiseLike<{ error: { message: string } | null }>) {
    setBusy(true);
    setActionError(null);
    const { error: actionErr } = await action();
    setBusy(false);
    if (actionErr) setActionError(actionErr.message);
    await reload();
  }

  const joinRequest = () =>
    run(() => supabase.from('plan_members').insert({ plan_id: plan.id }));
  const leave = () =>
    run(() => supabase.from('plan_members').delete().eq('plan_id', plan.id).eq('user_id', userId!));
  const answer = (member: Member, status: 'accepted' | 'declined') =>
    run(() =>
      supabase.from('plan_members').update({ status }).eq('plan_id', plan.id).eq('user_id', member.user_id),
    );
  const publish = () => run(() => supabase.from('plans').update({ status: 'published' }).eq('id', plan.id));
  const removeActivity = (activity: Activity) =>
    run(() => supabase.from('plan_activities').delete().eq('id', activity.id));
  const deleteDraft = () =>
    confirm('Delete this draft?', 'You cannot undo this.', async () => {
      const { error: deleteError } = await supabase.from('plans').delete().eq('id', plan.id);
      if (deleteError) setActionError(deleteError.message);
      else goBack();
    });

  let footer: React.ReactNode;
  if (isOrganizer) {
    footer =
      plan.status === 'draft' ? <Button label="Publish" onPress={publish} loading={busy} /> : null;
  } else if (!mine) {
    footer = (
      <View style={styles.footer}>
        <Text style={styles.footerPrice}>
          {plan.price_cents === null ? 'Price to be confirmed' : `${formatPrice(plan.price_cents)} per person`}
        </Text>
        <CiStoButton
          label={isFull ? 'Plan full' : 'Ci sto'}
          onPress={joinRequest}
          loading={busy}
          disabled={isFull}
        />
      </View>
    );
  } else {
    const label =
      mine.status === 'requested' ? 'Request sent' : mine.status === 'accepted' ? "You're in" : 'Not accepted';
    footer = (
      <View style={styles.footer}>
        <Badge label={label} tone={mine.status === 'accepted' ? 'lime' : 'blue'} />
        {mine.status !== 'declined' ? (
          <Button
            label={mine.status === 'requested' ? 'Cancel request' : 'Leave plan'}
            variant="text"
            onPress={() => confirm('Are you sure?', 'You can ask to join again later.', leave)}
          />
        ) : null}
      </View>
    );
  }

  return (
    <Screen footer={footer}>
      <Button label="Back" variant="text" onPress={goBack} />
      <View style={styles.row}>
        <Badge label={plan.kind === 'trip' ? 'Trip' : 'Event'} tone="ink" />
        {plan.status === 'draft' ? <Badge label="Draft: only you can see it" tone="soft" /> : null}
        {plan.status === 'cancelled' ? <Badge label="Cancelled" tone="soft" /> : null}
      </View>
      <Text style={Type.title}>{plan.title}</Text>
      <Text style={styles.meta}>
        {plan.city} · {formatDateRange(plan.starts_on, plan.ends_on)}
      </Text>

      {actionError ? <Notice>{actionError}</Notice> : null}

      {/* STU-10: full price and what it includes */}
      <Pressable
        accessibilityRole="button"
        disabled={!hasPriceDetails}
        onPress={() => setShowPriceDetails((v) => !v)}
        style={styles.card}>
        <Text style={Type.eyebrow}>Price per person</Text>
        <Text style={styles.price}>{formatPrice(plan.price_cents)}</Text>
        {hasPriceDetails ? (
          <Text style={styles.link}>{showPriceDetails ? 'Hide details' : 'What is included?'}</Text>
        ) : null}
        {showPriceDetails ? (
          <View style={styles.priceDetails}>
            {plan.price_includes.length ? (
              <View style={styles.listBlock}>
                <Text style={styles.listTitle}>Included</Text>
                {plan.price_includes.map((item) => (
                  <Text key={item} style={styles.listItem}>✓ {item}</Text>
                ))}
              </View>
            ) : null}
            {plan.price_excludes.length ? (
              <View style={styles.listBlock}>
                <Text style={styles.listTitle}>Not included</Text>
                {plan.price_excludes.map((item) => (
                  <Text key={item} style={styles.listItem}>✕ {item}</Text>
                ))}
              </View>
            ) : null}
          </View>
        ) : null}
      </Pressable>

      {plan.description ? <Text style={styles.body}>{plan.description}</Text> : null}

      {/* STU-08: program day by day */}
      <Text style={styles.section}>Program</Text>
      {activities.length === 0 ? (
        <Text style={styles.body}>Program coming soon</Text>
      ) : (
        groupByDay(activities).map(([day, items]) => (
          <View key={day} style={styles.card}>
            <Text style={styles.day}>{formatDay(day)}</Text>
            {items.map((activity) => (
              <View key={activity.id} style={styles.activity}>
                <Text style={styles.time}>{formatTime(activity.starts_at) ?? '—'}</Text>
                <View style={styles.activityText}>
                  <Text style={styles.activityTitle}>{activity.title}</Text>
                  {activity.place ? <Text style={styles.meta}>{activity.place}</Text> : null}
                </View>
                {isOrganizer ? (
                  <Button label="Remove" variant="text" onPress={() => removeActivity(activity)} />
                ) : null}
              </View>
            ))}
          </View>
        ))
      )}
      {isOrganizer ? (
        <Button
          label="Add activity"
          variant="text"
          onPress={() => router.push({ pathname: '/plan/[id]/activity', params: { id: plan.id } })}
        />
      ) : null}

      {/* STU-07: who is going */}
      <Text style={styles.section}>
        Who is going
        {plan.capacity
          ? ` · ${going.length} of ${plan.capacity}`
          : going.length
            ? ` · ${going.length}`
            : ''}
      </Text>
      <View style={styles.person}>
        <Avatar id={plan.organizer_id} name={organizer?.full_name} />
        <View>
          <Text style={styles.personName}>{organizer?.full_name ?? 'Organizer'}</Text>
          <Text style={styles.meta}>Organizer{organizer?.university ? ` · ${organizer.university}` : ''}</Text>
        </View>
      </View>
      {going.length === 0 ? <Text style={styles.body}>Be the first to join.</Text> : null}
      {going.map((member) => (
        <View key={member.user_id} style={styles.person}>
          <Avatar id={member.user_id} name={member.profile?.full_name} />
          <View>
            <Text style={styles.personName}>{member.profile?.full_name ?? 'New member'}</Text>
            {member.profile?.university ? <Text style={styles.meta}>{member.profile.university}</Text> : null}
          </View>
        </View>
      ))}

      {/* Organizer: requests and plan actions */}
      {isOrganizer ? (
        <>
          <Text style={styles.section}>Requests{requests.length ? ` · ${requests.length}` : ''}</Text>
          {requests.length === 0 ? <Text style={styles.body}>No new requests.</Text> : null}
          {requests.map((member) => (
            <View key={member.user_id} style={styles.card}>
              <View style={styles.person}>
                <Avatar id={member.user_id} name={member.profile?.full_name} />
                <Text style={styles.personName}>{member.profile?.full_name ?? 'New member'}</Text>
              </View>
              <View style={styles.row}>
                <Button label="Accept" onPress={() => answer(member, 'accepted')} disabled={busy || isFull} />
                <Button label="Decline" variant="text" onPress={() => answer(member, 'declined')} disabled={busy} />
              </View>
            </View>
          ))}
          <View style={styles.row}>
            <Button
              label="Edit plan"
              variant="text"
              onPress={() => router.push({ pathname: '/plan/new', params: { id: plan.id } })}
            />
            {plan.status === 'draft' ? <Button label="Delete draft" variant="text" onPress={deleteDraft} /> : null}
          </View>
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', alignItems: 'center' },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
  body: { fontFamily: Fonts.body, fontSize: 15, lineHeight: 21, color: Colors.ink },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink, marginTop: 8 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 8,
  },
  price: { fontFamily: Fonts.display, fontSize: 26, color: Colors.ink },
  link: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.blue },
  priceDetails: { gap: 12, marginTop: 4 },
  listBlock: { gap: 4 },
  listTitle: { fontFamily: Fonts.bodyExtraBold, fontSize: 13, color: Colors.muted },
  listItem: { fontFamily: Fonts.body, fontSize: 15, color: Colors.ink },
  day: { fontFamily: Fonts.bodyExtraBold, fontSize: 15, color: Colors.ink },
  activity: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  time: { fontFamily: Fonts.bodyBold, fontSize: 14, color: Colors.blue, width: 44 },
  activityText: { flex: 1 },
  activityTitle: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  person: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  personName: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  footer: { gap: 10 },
  footerPrice: { fontFamily: Fonts.bodyExtraBold, fontSize: 15, color: Colors.ink, textAlign: 'center' },
});
