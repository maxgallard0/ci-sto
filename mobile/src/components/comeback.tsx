import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { DateField } from '@/components/date-field';
import { Notice } from '@/components/notice';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { formatDay, today } from '@/lib/plans';
import { newId } from '@/preview/plan-extras';
import { partnerMore, partnerStore, type Booking } from '@/preview/partner';

/** PAR-16 #1, #3: the Partner sends a "Come back" offer to the students who came. */
export function ComebackForm({ booking }: { booking: Booking }) {
  const { comebacks, noOffers } = partnerMore.useSnapshot();
  const sent = comebacks.find((c) => c.bookingId === booking.id);
  const [text, setText] = useState('');
  const [until, setUntil] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const off = booking.members.filter((m) => noOffers[m.id]);
  const to = booking.members.filter((m) => !noOffers[m.id]);

  if (sent) {
    return (
      <View style={styles.card}>
        <Text style={styles.strong}>Come back offer sent</Text>
        <Text style={styles.body}>{sent.text}</Text>
        <Text style={styles.meta}>
          Valid until {formatDay(sent.validUntil)} · sent to {sent.to.length}{' '}
          {sent.to.length === 1 ? 'person' : 'people'}
        </Text>
      </View>
    );
  }

  function send() {
    if (text.trim().length < 3) return setMessage('Write the offer, for example "15% off your next dinner".');
    if (!until) return setMessage('Choose until when the offer is valid.');
    if (!to.length) return setMessage('Everyone in this group turned offers off.');
    partnerMore.set((s) => ({
      ...s,
      comebacks: [
        ...s.comebacks,
        {
          id: newId(),
          bookingId: booking.id,
          text: text.trim(),
          validUntil: until,
          to: to.map((m) => ({ id: m.id, name: m.name })),
          createdAt: new Date().toISOString(),
        },
      ],
    }));
  }

  return (
    <View style={styles.card}>
      <Text style={styles.strong}>Invite them to come back</Text>
      <TextField
        label="OFFER"
        value={text}
        onChangeText={setText}
        placeholder="15% off your next dinner"
        maxLength={100}
      />
      <DateField label="VALID UNTIL" value={until} onChange={setUntil} min={today()} />
      {off.length ? (
        <Text style={styles.meta}>
          {off.length} {off.length === 1 ? 'person' : 'people'} turned offers off and will not get it.
        </Text>
      ) : null}
      <Button label="Send the offer" variant="text" onPress={send} />
      {message ? <Notice>{message}</Notice> : null}
    </View>
  );
}

/** PAR-16 #2, #3: offers from places I visited, and the switch to turn them off. */
export function ComebackOffers({ me }: { me: string }) {
  const { comebacks, noOffers } = partnerMore.useSnapshot();
  const { profile } = partnerStore.useSnapshot();
  const mine = comebacks.filter((c) => c.to.some((t) => t.id === me) && c.validUntil >= today());
  const off = Boolean(noOffers[me]);
  if (!mine.length && !off) return null;
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Text style={styles.section}>Offers from places you visited</Text>
        <Badge label="Preview" tone="ink" />
      </View>
      {off ? <Text style={styles.meta}>You turned these offers off.</Text> : null}
      {!off &&
        mine.map((c) => (
          <View key={c.id} style={styles.card}>
            <Text style={styles.meta}>{profile.name.trim() || 'Partner'}</Text>
            <Text style={styles.strong}>{c.text}</Text>
            <Text style={styles.meta}>Valid until {formatDay(c.validUntil)}</Text>
            {profile.description.trim() ? <Text style={styles.body}>{profile.description.trim()}</Text> : null}
          </View>
        ))}
      <Button
        label={off ? 'Get these offers again' : 'Turn these offers off'}
        variant="text"
        onPress={() =>
          partnerMore.set((s) => {
            const next = { ...s.noOffers };
            if (off) delete next[me];
            else next[me] = true;
            return { ...s, noOffers: next };
          })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 8,
  },
  strong: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  body: { fontFamily: Fonts.body, fontSize: 15, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
});
