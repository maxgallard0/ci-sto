import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { DateField } from '@/components/date-field';
import { Notice } from '@/components/notice';
import { StatusBadge } from '@/components/partner-booking';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { ErrorState, Loading } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { formatDay, getPlan, today } from '@/lib/plans';
import { useSession } from '@/lib/session';
import { useLoad } from '@/lib/use-load';
import { newId } from '@/preview/plan-extras';
import {
  addDays,
  hasRules,
  offerPriceLabel,
  paidCount,
  partnerScore,
  partnerStore,
  RULE_KEYS,
  RULE_LABELS,
  rulesMissing,
  updateBooking,
  useBookings,
  weekdayOf,
  type Booking,
} from '@/preview/partner';
import { tripStore } from '@/preview/trip';

/**
 * The Organizer books a Partner's group offer for the plan (PAR-06 #1).
 * PAR-14 #1, PAR-15: the group must fit the offer, and the Organizer accepts the house rules for the group.
 * PAR-05 #2, PAR-06 #3: the Organizer updates the group size; the Partner sees the new number.
 */
export default function BookPartner() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const { data, error, loading, reload } = useLoad(useCallback(() => getPlan(id, me), [id, me]));
  const { profile, offers } = partnerStore.useSnapshot();
  const allBookings = useBookings();
  const booking = allBookings.find((b) => b.planId === id && b.status !== 'declined');
  const ratings = Object.values(tripStore.useSnapshot().ratings).filter(
    (r) => r.place.trim().toLowerCase() === profile.name.trim().toLowerCase(),
  );
  const [offerId, setOfferId] = useState<string | null>(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('20:00');
  const [accepted, setAccepted] = useState(false);
  const [people, setPeople] = useState('');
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

  const { plan, members, organizer } = data;
  const going = members.filter((m) => m.status === 'accepted');
  const groupSize = going.length + 1;
  const offer = offers.find((o) => o.id === offerId) ?? null;
  const score = partnerScore(ratings);
  const rules = hasRules(profile.rules);
  const partnerName = profile.name.trim() || 'the Partner';

  function send() {
    if (!offer) return setMessage('Choose an offer.');
    if (profile.paused) return setMessage(`${partnerName} is full this week.`);
    if (!date) return setMessage('Choose the day.');
    if (!offer.days.includes(weekdayOf(date)))
      return setMessage(`This offer is for ${offer.days.join(', ')}. Choose one of those days.`);
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time.trim())) return setMessage('Write the time like 20:00.');
    if (offer.maxGroup && groupSize > offer.maxGroup) {
      return setMessage(`Your group has ${groupSize} people. This offer is for groups of up to ${offer.maxGroup}.`);
    }
    if (groupSize < offer.minGroup)
      return setMessage(`This offer needs at least ${offer.minGroup} people. Your group has ${groupSize}.`);
    if (rules && !accepted) return setMessage('Accept the house rules for your group first.');

    const confirmed = allBookings.filter((b) => b.date === date && b.status === 'confirmed').length;
    const booking: Booking = {
      id: newId(),
      offerId: offer.id,
      offerTitle: offer.title,
      planId: plan.id,
      planTitle: plan.title,
      organizerName: organizer?.full_name ?? 'Organizer',
      date,
      time: time.trim(),
      people: groupSize,
      peopleBefore: [],
      cancelBy: addDays(date, -2),
      // PAR-07 #1: a full evening puts the request on the waiting list.
      status: confirmed >= profile.groupsPerEvening ? 'waiting' : 'requested',
      members: [
        {
          id: me,
          name: organizer?.full_name ?? 'Organizer',
          university: organizer?.university ?? null,
          verified: true,
          rulesAccepted: true,
          paid: true,
        },
        ...going.map((m) => ({
          id: m.user_id,
          name: m.profile?.full_name ?? 'Student',
          university: m.profile?.university ?? null,
          verified: true,
          rulesAccepted: !rules,
          paid: false,
        })),
      ],
      pastRatings: [],
      rating: null,
      example: false,
      createdAt: new Date().toISOString(),
    };
    partnerStore.set((s) => ({ ...s, bookings: [...s.bookings, booking] }));
    setMessage(null);
  }

  function updatePeople() {
    if (!booking) return;
    const n = people.trim();
    if (!/^[1-9]\d*$/.test(n)) return setMessage('Write the number of people as a whole number.');
    if (Number(n) === booking.people) return setMessage('That is the same number.');
    updateBooking(booking.id, (b) => ({ ...b, peopleBefore: [...b.peopleBefore, b.people], people: Number(n) }));
    setPeople('');
    setMessage(
      today() > booking.cancelBy
        ? `Updated. The last day to cancel has passed, so ${partnerName} sees the change and may ask you about it.`
        : `Updated. ${partnerName} sees the new number.`,
    );
  }

  // A booking already exists for this plan.
  if (booking) {
    const missing = rulesMissing(booking);
    return (
      <Screen>
        <Button label="Close" variant="text" onPress={() => router.back()} />
        <PreviewBanner note="Not saved yet. The Partner sees it on this phone (Profile, See the app as a Partner)." />
        <Text style={Type.title}>Booking with {partnerName}</Text>
        <View style={styles.row}>
          <StatusBadge booking={booking} />
        </View>
        <Text style={Type.body}>
          {booking.status === 'confirmed'
            ? `${partnerName} confirmed your group.`
            : booking.status === 'waiting'
              ? `That evening is full. You are on ${partnerName}'s waiting list.`
              : booking.status === 'noshow'
                ? `${partnerName} marked that the group did not show up. It shows in your ratings.`
                : `Waiting for ${partnerName} to confirm.`}
        </Text>
        <View style={styles.card}>
          <Text style={styles.strong}>{booking.offerTitle}</Text>
          <Text style={styles.meta}>
            {formatDay(booking.date)} · {booking.time} · {booking.people} people
          </Text>
          <Text style={styles.meta}>Last day to cancel: {formatDay(booking.cancelBy)}</Text>
          <Text style={styles.meta}>
            {paidCount(booking)} of {booking.members.length} paid. {partnerName} confirms when everyone has paid the
            deposit.
          </Text>
          {missing.length ? (
            <Text style={styles.meta}>House rules not accepted yet: {missing.map((m) => m.name).join(', ')}</Text>
          ) : null}
        </View>
        {booking.status === 'requested' || booking.status === 'waiting' || booking.status === 'confirmed' ? (
          <>
            <TextField
              label="NEW GROUP SIZE"
              value={people}
              onChangeText={setPeople}
              placeholder={String(booking.people)}
              keyboardType="number-pad"
              maxLength={3}
            />
            <Button label="Update the group size" variant="text" onPress={updatePeople} />
            <Button
              label="Cancel the request"
              variant="text"
              onPress={() =>
                partnerStore.set((s) => ({ ...s, bookings: s.bookings.filter((b) => b.id !== booking.id) }))
              }
            />
          </>
        ) : null}
        {message ? <Notice>{message}</Notice> : null}
      </Screen>
    );
  }

  return (
    <Screen footer={<Button label="Send the request" onPress={send} />}>
      <Button label="Close" variant="text" onPress={() => router.back()} />
      <PreviewBanner note="Not saved yet. Offers come from the Partner preview on this phone." />
      <Text style={Type.title}>Book a Partner</Text>
      <View style={styles.card}>
        <Text style={styles.title}>{profile.name.trim() || 'Partner'}</Text>
        {profile.city.trim() ? <Text style={styles.meta}>{profile.city.trim()}</Text> : null}
        {profile.description.trim() ? <Text style={styles.body}>{profile.description.trim()}</Text> : null}
        <Text style={styles.meta}>{score === null ? 'No score yet' : `Score from students: ${score} / 5`}</Text>
        {profile.paused ? <Badge label="Full this week" tone="ink" /> : null}
      </View>

      <Text style={styles.section}>Group offers</Text>
      {offers.length === 0 ? (
        <Text style={Type.body}>
          No group offers yet. To try it, open Profile, then See the app as a Partner, and publish one.
        </Text>
      ) : (
        offers.map((o) => (
          <Pressable
            key={o.id}
            accessibilityRole="button"
            accessibilityState={{ selected: offerId === o.id }}
            onPress={() => setOfferId(o.id)}
            style={[styles.card, offerId === o.id && styles.selected]}>
            <Text style={styles.strong}>{o.title}</Text>
            {o.details ? <Text style={styles.body}>{o.details}</Text> : null}
            <Text style={styles.meta}>
              {offerPriceLabel(o)} · {o.days.join(', ')}
            </Text>
            <Text style={styles.meta}>
              Groups of {o.minGroup}
              {o.maxGroup ? ` to ${o.maxGroup}` : ' or more'}. Your group: {groupSize}.
            </Text>
          </Pressable>
        ))
      )}

      {offer ? (
        <>
          <DateField label="DAY" value={date} onChange={setDate} min={today()} initialMonth={plan.starts_on} />
          <TextField label="TIME" value={time} onChangeText={setTime} placeholder="20:00" maxLength={5} />
          {rules ? (
            <View style={styles.card}>
              <Text style={styles.strong}>House rules of {partnerName}</Text>
              {RULE_KEYS.filter((k) => profile.rules[k].trim()).map((k) => (
                <Text key={k} style={styles.meta}>
                  {RULE_LABELS[k]}: {profile.rules[k].trim()}
                </Text>
              ))}
              <Chip label="I accept them for my group" selected={accepted} onPress={() => setAccepted((v) => !v)} />
              <Text style={styles.meta}>Each person in the plan also accepts them in the app.</Text>
            </View>
          ) : null}
        </>
      ) : null}
      {message ? <Notice>{message}</Notice> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 6,
  },
  selected: { borderColor: Colors.blue, borderWidth: 2 },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink, marginTop: 8 },
  title: { fontFamily: Fonts.bodyExtraBold, fontSize: 19, color: Colors.ink },
  strong: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  body: { fontFamily: Fonts.body, fontSize: 15, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
});
