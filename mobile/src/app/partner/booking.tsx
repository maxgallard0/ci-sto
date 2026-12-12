import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { ComebackForm } from '@/components/comeback';
import { StatusBadge } from '@/components/partner-booking';
import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Notice } from '@/components/notice';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { Empty } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius, TouchTarget } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { formatDay, today } from '@/lib/plans';
import {
  addDays,
  allPaid,
  paidCount,
  partnerStore,
  RULE_KEYS,
  RULE_LABELS,
  rulesMissing,
  updateBooking,
  useBookings,
  type RuleKey,
} from '@/preview/partner';

const RATE_DAYS = 14;

/**
 * A group booking as the Partner sees it.
 * PAR-05, PAR-06: date, time, size, last day to cancel, changes in size.
 * PAR-08, PAR-09: paid places; confirm only when every place is paid (conflict C-10).
 * PAR-11, PAR-12: verified students, members and their university, ratings from other Partners (C-07).
 * PAR-13, PAR-14: who has not accepted the house rules yet (C-08).
 * PAR-05 #3, PAR-13, PAR-18: after the stay, mark a no-show or rate the group (C-09).
 */
export default function BookingScreen() {
  const { bid } = useLocalSearchParams<{ bid: string }>();
  const booking = useBookings().find((b) => b.id === bid);
  const { profile, bookings } = partnerStore.useSnapshot();
  const [message, setMessage] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [comment, setComment] = useState('');
  const [broken, setBroken] = useState<RuleKey[]>([]);

  if (!booking) {
    return (
      <Screen>
        <Button label="Close" variant="text" onPress={() => router.back()} />
        <Empty title="This booking is not here anymore" />
      </Screen>
    );
  }

  const now = today();
  const after = booking.date < now;
  const ratingClosed = after && !booking.rating && addDays(booking.date, RATE_DAYS) < now;
  const paid = paidCount(booking);
  const everyonePaid = allPaid(booking);
  const missingRules = rulesMissing(booking);
  const verified = booking.members.filter((m) => m.verified).length;
  const open = (booking.status === 'requested' || booking.status === 'waiting') && !after;
  const ruleKeys = RULE_KEYS.filter((k) => profile.rules[k].trim());

  function confirm() {
    if (!booking) return;
    if (!everyonePaid) return setMessage(`Waiting for deposit: ${paid} of ${booking.members.length} places are paid.`);
    const confirmedThatEvening = bookings.filter((b) => b.date === booking.date && b.status === 'confirmed').length;
    if (confirmedThatEvening >= profile.groupsPerEvening) {
      return setMessage(
        'This evening is full. Raise the groups per evening in Calendar, or keep this group on the waiting list.',
      );
    }
    const full = confirmedThatEvening + 1 >= profile.groupsPerEvening;
    partnerStore.set((s) => ({
      ...s,
      bookings: s.bookings.map((b) =>
        b.id === booking.id
          ? { ...b, status: 'confirmed' }
          : full && b.date === booking.date && b.status === 'requested'
            ? { ...b, status: 'waiting' }
            : b,
      ),
    }));
    setMessage(
      full
        ? 'Confirmed. The Organizer sees it in the plan. Other requests for this evening moved to the waiting list.'
        : 'Confirmed. The Organizer sees it in the plan.',
    );
  }

  function saveRating() {
    if (!score) return setMessage('Choose from 1 to 5 stars.');
    updateBooking(booking!.id, (b) => ({ ...b, rating: { score, comment: comment.trim(), broken } }));
    setMessage('Thank you. Other Partners see your rating when this group asks to book.');
  }

  return (
    <Screen>
      <Button label="Close" variant="text" onPress={() => router.back()} />
      <PreviewBanner note={booking.example ? 'An example group. Nothing is saved.' : 'Nothing is saved yet.'} />
      <View style={styles.row}>
        <StatusBadge booking={booking} />
        {booking.example ? <Badge label="Example" tone="soft" /> : null}
      </View>
      <Text style={Type.title}>{booking.planTitle}</Text>
      <Text style={styles.meta}>
        {booking.offerTitle} · Organizer: {booking.organizerName}
      </Text>

      <View style={styles.card}>
        <InfoLine label="Day" value={`${formatDay(booking.date)} · ${booking.time}`} />
        <InfoLine label="People" value={String(booking.people)} />
        {booking.peopleBefore.length ? (
          <Text style={styles.strong}>
            Changed from {booking.peopleBefore[booking.peopleBefore.length - 1]} to {booking.people} people
          </Text>
        ) : null}
        <InfoLine label="Last day to cancel" value={formatDay(booking.cancelBy)} />
      </View>

      <Text style={styles.section}>Payments</Text>
      <View style={styles.card}>
        <Text style={styles.big}>
          {paid} of {booking.members.length} paid
        </Text>
        {everyonePaid ? (
          <Badge label="Group confirmed" tone="lime" />
        ) : (
          <Text style={styles.strong}>Waiting for payments</Text>
        )}
      </View>

      <Text style={styles.section}>Who is coming</Text>
      <View style={styles.card}>
        <Text style={styles.strong}>
          {verified === booking.members.length
            ? `All ${verified} have a verified university email`
            : `${verified} of ${booking.members.length} have a verified university email`}
        </Text>
        {booking.members.map((m) => (
          <View key={m.id} style={styles.member}>
            <View style={styles.flex}>
              <Text style={styles.body}>{m.name}</Text>
              {m.university ? <Text style={styles.meta}>{m.university}</Text> : null}
            </View>
            <Text style={m.paid ? styles.success : styles.meta}>{m.paid ? 'Paid' : 'Not paid'}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.section}>House rules</Text>
      {ruleKeys.length === 0 ? (
        <Text style={Type.body}>You have no house rules yet. Add them in Profile.</Text>
      ) : missingRules.length ? (
        <View style={styles.card}>
          <Text style={styles.strong}>Rules not accepted yet · {missingRules.length}</Text>
          {missingRules.map((m) => (
            <Text key={m.id} style={styles.meta}>
              {m.name}
            </Text>
          ))}
        </View>
      ) : (
        <Text style={styles.success}>Everyone accepted your house rules.</Text>
      )}

      <Text style={styles.section}>What other Partners said</Text>
      {booking.pastRatings.length ? (
        booking.pastRatings.map((r) => (
          <View key={r.partner} style={styles.card}>
            <Text style={styles.strong}>
              {r.partner} · {'★'.repeat(r.score)}
            </Text>
            {r.comment ? <Text style={styles.body}>{r.comment}</Text> : null}
          </View>
        ))
      ) : (
        <Text style={Type.body}>New group, no ratings yet. You can still accept or decline.</Text>
      )}

      {message ? <Notice>{message}</Notice> : null}

      {open ? (
        <View style={styles.actions}>
          {!everyonePaid ? (
            <Notice>{`Waiting for deposit: ${paid} of ${booking.members.length} places are paid.`}</Notice>
          ) : null}
          <Button label="Confirm" onPress={confirm} disabled={!everyonePaid} />
          <Button
            label="Decline"
            variant="text"
            onPress={() => {
              updateBooking(booking.id, (b) => ({ ...b, status: 'declined' }));
              setMessage('The Organizer sees that it does not work this time.');
            }}
          />
        </View>
      ) : null}

      {after && booking.status === 'confirmed' ? (
        <>
          <Text style={styles.section}>After the stay</Text>
          {booking.rating ? (
            <View style={styles.card}>
              <Text style={styles.strong}>Your rating · {'★'.repeat(booking.rating.score)}</Text>
              {booking.rating.comment ? <Text style={styles.body}>{booking.rating.comment}</Text> : null}
              {booking.rating.broken.length ? (
                <Text style={styles.meta}>
                  Broken rules: {booking.rating.broken.map((k) => RULE_LABELS[k]).join(', ')}
                </Text>
              ) : (
                <Text style={styles.meta}>No broken rules.</Text>
              )}
            </View>
          ) : ratingClosed ? (
            <Text style={Type.body}>Closed without a rating. Ratings close {RATE_DAYS} days after the stay.</Text>
          ) : (
            <View style={styles.card}>
              <Text style={styles.strong}>Rate the group</Text>
              <Text style={styles.meta}>Other Partners see it. You have {RATE_DAYS} days after the stay.</Text>
              <View style={styles.stars}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Pressable
                    key={n}
                    accessibilityRole="button"
                    accessibilityLabel={`${n} ${n === 1 ? 'star' : 'stars'}`}
                    onPress={() => setScore(n)}
                    style={styles.star}>
                    <Text style={[styles.starText, n <= score && styles.starOn]}>★</Text>
                  </Pressable>
                ))}
              </View>
              <TextField
                label="COMMENT (OPTIONAL)"
                value={comment}
                onChangeText={setComment}
                placeholder="Friendly and on time"
                maxLength={200}
              />
              {ruleKeys.length ? (
                <>
                  <Text style={styles.label}>DID THEY BREAK A RULE?</Text>
                  <View style={styles.chips}>
                    {ruleKeys.map((k) => (
                      <Chip
                        key={k}
                        label={RULE_LABELS[k]}
                        selected={broken.includes(k)}
                        onPress={() => setBroken(broken.includes(k) ? broken.filter((x) => x !== k) : [...broken, k])}
                      />
                    ))}
                  </View>
                </>
              ) : null}
              <Button label="Save rating" onPress={saveRating} />
            </View>
          )}
          <ComebackForm booking={booking} />
          <Button
            label="The group did not show up"
            variant="text"
            onPress={() => {
              updateBooking(booking.id, (b) => ({ ...b, status: 'noshow' }));
              setMessage("Marked. It shows in the Organizer's ratings.");
            }}
          />
        </>
      ) : null}
      {booking.status === 'noshow' ? <Text style={Type.body}>You marked that this group did not show up.</Text> : null}
    </Screen>
  );
}

function InfoLine({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoLine}>
      <Text style={styles.meta}>{label}</Text>
      <Text style={styles.strong}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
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
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink, marginTop: 8 },
  label: { fontFamily: Fonts.bodyExtraBold, fontSize: 13, color: Colors.muted, letterSpacing: 0.3 },
  strong: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  body: { fontFamily: Fonts.body, fontSize: 15, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
  success: { fontFamily: Fonts.bodyBold, fontSize: 14, color: Colors.success },
  big: { fontFamily: Fonts.display, fontSize: 26, color: Colors.ink },
  infoLine: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  member: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 2 },
  actions: { gap: 10 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  stars: { flexDirection: 'row', gap: 4 },
  star: { width: TouchTarget, height: TouchTarget, alignItems: 'center', justifyContent: 'center' },
  starText: { fontSize: 30, color: Colors.line },
  starOn: { color: Colors.ink },
});
