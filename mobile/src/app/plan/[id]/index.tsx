import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { BackButton } from '@/components/back-button';
import { Button } from '@/components/button';
import { CiStoButton } from '@/components/ci-sto-button';
import { Notice } from '@/components/notice';
import { PersonRow } from '@/components/person-row';
import {
  AgreementCard,
  CerchiaRecommendations,
  ChangeBanner,
  Decisions,
  DepositCard,
  HouseRulesCard,
  OrganizerTools,
  PartnerOffers,
  SpendStyleBlock,
  TripHub,
} from '@/components/plan-preview';
import { usePlanGroup } from '@/lib/group';
import { usePlanTrip } from '@/lib/trip';
import { usePlanData } from '@/lib/plan-data';
import { missingOptionPrice, myReward, usePlanAgreement, usePlanReward } from '@/lib/extras';
import { KitCards, RewardBanner, SaveEntry, TripDays, VibeBlock } from '@/components/plan-more';
import { Screen } from '@/components/screen';
import { SimilarPlans } from '@/components/similar-plans';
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
  type Invite,
  type Member,
} from '@/lib/plans';
import { countInterests, joinWords, shared } from '@/lib/interests';
import { answered, groupMatch } from '@/lib/quiz';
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
  const { data, error, loading, reload } = useLoad(useCallback(() => getPlan(id, userId), [id, userId]));
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [showPriceDetails, setShowPriceDetails] = useState(false);
  usePlanGroup(id);
  usePlanTrip(id);
  usePlanData(id);
  usePlanAgreement(id);
  usePlanReward(id);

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
        <BackButton onPress={goBack} />
        <ErrorState message={error ?? 'This plan is not available.'} onRetry={reload} />
      </Screen>
    );
  }

  const { plan, activities, members, organizer, invites, cerchia, myInterests, myAnswers } = data;
  const isOrganizer = plan.organizer_id === userId;
  const inCerchia = (id: string) => id !== userId && cerchia.has(id);
  // STU-07 #1: people from my Cerchia first.
  const going = members
    .filter((m) => m.status === 'accepted')
    .sort((a, b) => Number(inCerchia(b.user_id)) - Number(inCerchia(a.user_id)));
  const cerchiaGoing = going.filter((m) => inCerchia(m.user_id)).length;
  const myInvite = invites.find((i) => i.user_id === userId);
  const memberIds = new Set(members.map((m) => m.user_id));
  // ORG-14 #2: three lists.
  const invitedIn = invites.filter((i) => members.some((m) => m.user_id === i.user_id && m.status === 'accepted'));
  const invitedNo = invites.filter((i) => !memberIds.has(i.user_id) && i.response === 'declined');
  const invitedWaiting = invites.filter((i) => !memberIds.has(i.user_id) && i.response === 'pending');
  const requests = members.filter((m) => m.status === 'requested');
  const mine = members.find((m) => m.user_id === userId);
  const isFull = plan.capacity !== null && going.length >= plan.capacity;
  // ORG-21: only the Organizer's Cerchia and invited people can ask to join.
  const cerchiaOnly = plan.cerchia_only;
  const closedToMe = cerchiaOnly && !isOrganizer && !cerchia.has(plan.organizer_id) && !myInvite;
  // ORG-18 #1 and #3: the Organizer and accepted people are in the chat.
  const canChat = isOrganizer || mine?.status === 'accepted';
  // STU-04 #2, STU-07 #4: interests I share with each person.
  const sharedWith = (interests: string[] | null | undefined, id: string) => {
    if (id === userId) return [];
    return shared(myInterests, interests);
  };
  const groupInterests = countInterests([organizer?.interests, ...going.map((m) => m.profile?.interests)]);
  const hasPriceDetails = plan.price_includes.length > 0 || plan.price_excludes.length > 0;

  async function run(
    action: () => PromiseLike<{ error: { message: string } | null }>,
    done?: () => string | null | Promise<string | null>,
  ) {
    setBusy(true);
    setActionError(null);
    const { error: actionErr } = await action();
    setBusy(false);
    if (actionErr) setActionError(actionErr.message);
    else if (done) setActionError(await done());
    await reload();
  }

  // STU-12 #2: a live reward is saved in my profile when I say "Ci sto".
  const joinRequest = () =>
    run(
      () => supabase.from('plan_members').insert({ plan_id: plan.id }),
      async () => {
        const reward = await myReward(plan.id);
        return reward ? `Request sent. Your reward is saved in your profile: ${reward}.` : null;
      },
    );
  const leave = () => run(() => supabase.from('plan_members').delete().eq('plan_id', plan.id).eq('user_id', userId!));
  const answer = (member: Member, status: 'accepted' | 'declined') =>
    run(() => supabase.from('plan_members').update({ status }).eq('plan_id', plan.id).eq('user_id', member.user_id));
  const notGoing = () =>
    run(() =>
      supabase.from('plan_invites').update({ response: 'declined' }).eq('plan_id', plan.id).eq('user_id', userId!),
    );
  const remind = (invite: Invite) =>
    run(() =>
      supabase
        .from('plan_invites')
        .update({ reminded_at: new Date().toISOString() })
        .eq('plan_id', plan.id)
        .eq('user_id', invite.user_id),
    );
  const publish = () => {
    // ORG-01 #4
    if (missingOptionPrice(plan.spend_style)) {
      setActionError('Add a price to this option. Open "Spending style" to add it.');
      return;
    }
    run(() => supabase.from('plans').update({ status: 'published' }).eq('id', plan.id));
  };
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
    footer = plan.status === 'draft' ? <Button label="Publish" onPress={publish} loading={busy} /> : null;
  } else if (!mine) {
    footer = (
      <View style={styles.footer}>
        <Text style={styles.footerPrice}>
          {plan.price_cents === null ? 'Price to be confirmed' : `${formatPrice(plan.price_cents)} per person`}
        </Text>
        <CiStoButton
          label={isFull ? 'Plan full' : closedToMe ? 'Cerchia only' : 'Ci sto'}
          onPress={joinRequest}
          loading={busy}
          disabled={isFull || closedToMe}
        />
        {myInvite && myInvite.response === 'pending' ? (
          <Button label="Not going" variant="text" onPress={notGoing} disabled={busy} />
        ) : null}
      </View>
    );
  } else {
    const label =
      mine.status === 'requested' ? 'Request sent' : mine.status === 'accepted' ? "You're in" : "Didn't work out";
    footer = (
      <View style={styles.footer}>
        <Badge
          label={label}
          tone={mine.status === 'accepted' ? 'lime' : mine.status === 'declined' ? 'soft' : 'blue'}
        />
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
      <BackButton onPress={goBack} />
      <View style={styles.row}>
        <Badge label={plan.kind === 'trip' ? 'Trip' : 'Event'} tone="ink" />
        {plan.status === 'draft' ? <Badge label="Draft: only you can see it" tone="soft" /> : null}
        {plan.status === 'cancelled' ? <Badge label="Cancelled" tone="soft" /> : null}
        {cerchiaOnly ? <Badge label="Cerchia only" tone="soft" /> : null}
      </View>
      <Text style={Type.title}>{plan.title}</Text>
      <Text style={styles.meta}>
        {plan.city} · {formatDateRange(plan.starts_on, plan.ends_on)}
      </Text>
      <SpendStyleBlock style={plan.spend_style} />
      {/* STU-01 #3, #4 */}
      {!isOrganizer && userId ? (
        answered(myAnswers) ? (
          (() => {
            const others = [
              organizer?.this_or_that,
              ...going.filter((m) => m.user_id !== userId).map((m) => m.profile?.this_or_that),
            ];
            const { matches, top } = groupMatch(myAnswers, others);
            return (
              <View style={styles.card}>
                <Text style={Type.eyebrow}>This or that</Text>
                <Text style={styles.activityTitle}>
                  {matches === 0
                    ? 'No match in this group yet'
                    : `You match with ${matches} ${matches === 1 ? 'person' : 'people'}`}
                </Text>
                {top.length ? (
                  <Text style={styles.meta}>{top.map(([label, n]) => `${label} · ${n}`).join('   ')}</Text>
                ) : null}
              </View>
            );
          })()
        ) : (
          <View style={styles.card}>
            <Text style={styles.body}>Answer 5 quick questions to see your match</Text>
            <Button label="Start" variant="text" onPress={() => router.push('/quiz')} />
          </View>
        )
      ) : null}
      <RewardBanner planId={plan.id} isOrganizer={isOrganizer} />
      {/* STU-05 #2 */}
      {plan.languages?.length ? (
        <View style={styles.row}>
          <Text style={styles.meta}>The group speaks</Text>
          {plan.languages.map((l) => (
            <Badge key={l} label={l} tone="soft" />
          ))}
        </View>
      ) : null}

      {actionError ? <Notice>{actionError}</Notice> : null}
      {closedToMe && !mine ? (
        <Notice>{`This plan is for ${organizer?.full_name ?? 'the Organizer'}'s Cerchia. Ask them to add you, or find another plan.`}</Notice>
      ) : null}
      {myInvite && !mine ? (
        <Notice>
          {myInvite.response === 'declined'
            ? 'You said you are not going. You can still tap "Ci sto".'
            : `${organizer?.full_name ?? 'The Organizer'} invited you${myInvite.reminded_at ? ' and sent you a reminder' : ''}. Tap "Ci sto" and you are in.`}
        </Notice>
      ) : null}

      {(mine?.status === 'accepted' || isOrganizer) && userId ? (
        <ChangeBanner planId={plan.id} me={userId} asOrganizer={isOrganizer} />
      ) : null}

      {canChat ? (
        <Button
          label="Open the group chat"
          onPress={() =>
            router.push({
              pathname: '/plan/[id]/chat',
              params: { id: plan.id },
            })
          }
        />
      ) : null}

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
                  <Text key={item} style={styles.listItem}>
                    ✓ {item}
                  </Text>
                ))}
              </View>
            ) : null}
            {plan.price_excludes.length ? (
              <View style={styles.listBlock}>
                <Text style={styles.listTitle}>Not included</Text>
                {plan.price_excludes.map((item) => (
                  <Text key={item} style={styles.listItem}>
                    ✕ {item}
                  </Text>
                ))}
              </View>
            ) : null}
          </View>
        ) : null}
      </Pressable>

      {plan.description ? <Text style={styles.body}>{plan.description}</Text> : null}
      {!mine && !isOrganizer ? <SaveEntry planId={plan.id} priceCents={plan.price_cents} /> : null}

      {mine?.status === 'declined' && userId ? <SimilarPlans plan={plan} me={userId} /> : null}
      <Decisions planId={plan.id} />
      {canChat ? <TripHub planId={plan.id} isOrganizer={isOrganizer} /> : null}
      <PartnerOffers planId={plan.id} goingCount={going.length} />
      {!isOrganizer && userId && plan.status === 'published' && mine?.status !== 'declined' ? (
        <CerchiaRecommendations planId={plan.id} me={userId} />
      ) : null}
      {isOrganizer && plan.status === 'published' ? (
        <OrganizerTools plan={plan} goingCount={going.length} onChanged={reload} />
      ) : null}
      {mine?.status === 'accepted' && userId ? (
        <>
          <AgreementCard plan={plan} me={userId} organizerName={organizer?.full_name ?? 'The Organizer'} />
          <DepositCard plan={plan} me={userId} />
          <HouseRulesCard
            planId={plan.id}
            me={userId}
            name={mine.profile?.full_name ?? 'Student'}
            university={mine.profile?.university ?? null}
          />
        </>
      ) : null}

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
                {isOrganizer ? <Button label="Remove" variant="text" onPress={() => removeActivity(activity)} /> : null}
              </View>
            ))}
          </View>
        ))
      )}
      {isOrganizer ? (
        <Button
          label="Add activity"
          variant="text"
          onPress={() =>
            router.push({
              pathname: '/plan/[id]/activity',
              params: { id: plan.id },
            })
          }
        />
      ) : null}

      {canChat ? <KitCards planId={plan.id} isOrganizer={isOrganizer} /> : null}
      {canChat ? <TripDays planId={plan.id} startsOn={plan.starts_on} endsOn={plan.ends_on} /> : null}

      {/* STU-11 */}
      <VibeBlock
        planId={plan.id}
        people={[
          ...(organizer
            ? [
                {
                  id: plan.organizer_id,
                  name: organizer.full_name,
                  photo: organizer.avatar_url,
                  interests: organizer.interests,
                },
              ]
            : []),
          ...going.map((m) => ({
            id: m.user_id,
            name: m.profile?.full_name ?? null,
            photo: m.profile?.avatar_url ?? null,
            interests: m.profile?.interests,
          })),
        ]}
      />

      {/* STU-07: who is going */}
      <Text style={styles.section}>
        Who is going
        {plan.capacity ? ` · ${going.length} of ${plan.capacity}` : going.length ? ` · ${going.length}` : ''}
      </Text>
      <PersonRow
        id={plan.organizer_id}
        name={organizer?.full_name ?? 'Organizer'}
        photo={organizer?.avatar_url}
        detail={
          sharedWith(organizer?.interests, plan.organizer_id).length
            ? `Organizer · You both like ${joinWords(sharedWith(organizer?.interests, plan.organizer_id))}`
            : `Organizer${organizer?.university ? ` · ${organizer.university}` : ''}`
        }
        badge={inCerchia(plan.organizer_id) ? <Badge label="Cerchia" tone="lime" /> : null}
      />
      {/* ORG-09: group interests, most common first */}
      {groupInterests.length ? (
        <View style={styles.row}>
          {groupInterests.slice(0, 8).map((g) => (
            <Badge key={g.label} label={g.count > 1 ? `${g.label} · ${g.count}` : g.label} tone="soft" />
          ))}
        </View>
      ) : isOrganizer && going.length ? (
        <Text style={styles.meta}>Nobody in the group added interests yet. Ask them to add some in their profile.</Text>
      ) : null}
      {going.length === 0 ? <Text style={styles.body}>Be the first to join.</Text> : null}
      {going.some((m) => m.user_id !== userId) && cerchiaGoing === 0 && !isOrganizer ? (
        <Text style={styles.meta}>Nobody from your Cerchia yet</Text>
      ) : null}
      {going.map((member) => (
        <PersonRow
          key={member.user_id}
          id={member.user_id}
          name={member.user_id === userId ? 'You' : member.profile?.full_name}
          photo={member.profile?.avatar_url}
          detail={
            sharedWith(member.profile?.interests, member.user_id).length
              ? `You both like ${joinWords(sharedWith(member.profile?.interests, member.user_id))}`
              : member.profile?.university
          }
          badge={
            inCerchia(member.user_id) ? (
              <Badge label="Cerchia" tone="lime" />
            ) : isOrganizer ? (
              // STU-19 #2, ORG-20 #2: people the Organizer does not know yet.
              <Badge label="New to the group" tone="blue" />
            ) : null
          }
        />
      ))}

      {/* Organizer: requests and plan actions */}
      {isOrganizer ? (
        <>
          <Text style={styles.section}>Requests{requests.length ? ` · ${requests.length}` : ''}</Text>
          {requests.length === 0 ? <Text style={styles.body}>No new requests.</Text> : null}
          {requests.map((member) => (
            <View key={member.user_id} style={styles.card}>
              <PersonRow
                id={member.user_id}
                name={member.profile?.full_name}
                photo={member.profile?.avatar_url}
                detail={member.profile?.university}
                badge={inCerchia(member.user_id) ? <Badge label="Cerchia" tone="lime" /> : null}
              />
              <View style={styles.row}>
                <Button label="Accept" onPress={() => answer(member, 'accepted')} disabled={busy || isFull} />
                <Button label="Decline" variant="text" onPress={() => answer(member, 'declined')} disabled={busy} />
              </View>
            </View>
          ))}
          {/* ORG-14: invitations from my Cerchia */}
          <Text style={styles.section}>Invitations</Text>
          {plan.status === 'published' ? (
            <Button
              label="Invite from my Cerchia"
              variant="text"
              onPress={() =>
                router.push({
                  pathname: '/plan/[id]/invite',
                  params: { id: plan.id },
                })
              }
            />
          ) : (
            <Text style={styles.body}>Publish the plan to invite people from your Cerchia.</Text>
          )}
          {invites.length ? (
            <>
              <Text style={styles.listTitle}>In · {invitedIn.length}</Text>
              {invitedIn.map((i) => (
                <PersonRow key={i.user_id} id={i.user_id} name={i.profile?.full_name} photo={i.profile?.avatar_url} />
              ))}
              <Text style={styles.listTitle}>Not going · {invitedNo.length}</Text>
              {invitedNo.map((i) => (
                <PersonRow key={i.user_id} id={i.user_id} name={i.profile?.full_name} photo={i.profile?.avatar_url} />
              ))}
              <Text style={styles.listTitle}>No answer yet · {invitedWaiting.length}</Text>
              {invitedWaiting.map((i) => (
                <PersonRow
                  key={i.user_id}
                  id={i.user_id}
                  name={i.profile?.full_name}
                  photo={i.profile?.avatar_url}
                  detail={i.reminded_at ? 'Reminder sent' : null}
                  action={
                    i.reminded_at ? null : (
                      <Button label="Remind" variant="text" onPress={() => remind(i)} disabled={busy} />
                    )
                  }
                />
              ))}
            </>
          ) : null}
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
  body: {
    fontFamily: Fonts.body,
    fontSize: 15,
    lineHeight: 21,
    color: Colors.ink,
  },
  section: {
    fontFamily: Fonts.bodyExtraBold,
    fontSize: 18,
    color: Colors.ink,
    marginTop: 8,
  },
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
  listTitle: {
    fontFamily: Fonts.bodyExtraBold,
    fontSize: 13,
    color: Colors.muted,
  },
  listItem: { fontFamily: Fonts.body, fontSize: 15, color: Colors.ink },
  day: { fontFamily: Fonts.bodyExtraBold, fontSize: 15, color: Colors.ink },
  activity: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  time: {
    fontFamily: Fonts.bodyBold,
    fontSize: 14,
    color: Colors.blue,
    width: 44,
  },
  activityText: { flex: 1 },
  activityTitle: {
    fontFamily: Fonts.bodyBold,
    fontSize: 15,
    color: Colors.ink,
  },
  footer: { gap: 10 },
  footerPrice: {
    fontFamily: Fonts.bodyExtraBold,
    fontSize: 15,
    color: Colors.ink,
    textAlign: 'center',
  },
});
