import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { formatDay } from '@/lib/plans';
import { allPaid, paidCount, type Booking } from '@/preview/partner';

export function BookingCard({ booking }: { booking: Booking }) {
  const paid = paidCount(booking);
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/partner/booking', params: { bid: booking.id } })}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.row}>
        <StatusBadge booking={booking} />
        {booking.example ? <Badge label="Example" tone="soft" /> : null}
      </View>
      <Text style={styles.title}>{booking.planTitle}</Text>
      <Text style={styles.meta}>
        {formatDay(booking.date)} · {booking.time} · {booking.people} people
      </Text>
      <Text style={styles.meta}>
        Organizer: {booking.organizerName} · {paid} of {booking.members.length} paid
      </Text>
    </Pressable>
  );
}

export function StatusBadge({ booking }: { booking: Booking }) {
  if (booking.status === 'confirmed')
    return <Badge label={allPaid(booking) ? 'Group confirmed' : 'Confirmed'} tone="lime" />;
  if (booking.status === 'waiting') return <Badge label="Waiting list" tone="soft" />;
  if (booking.status === 'declined') return <Badge label="Not this time" tone="soft" />;
  if (booking.status === 'noshow') return <Badge label="Did not show up" tone="soft" />;
  return <Badge label={allPaid(booking) ? 'New request' : 'Waiting for payments'} tone="blue" />;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 6,
  },
  pressed: { opacity: 0.7 },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  title: { fontFamily: Fonts.bodyExtraBold, fontSize: 19, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
});
