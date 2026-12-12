import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { BookingCard, StatusBadge } from '@/components/partner-booking';
import { BackButton } from '@/components/back-button';
import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Notice } from '@/components/notice';
import { ToolRow } from '@/components/plan-preview';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { Empty, ErrorState, Loading } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius, TouchTarget } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { formatDateRange, formatDay, formatPrice, listPublishedPlans, today } from '@/lib/plans';
import { useLoad } from '@/lib/use-load';
import { extrasStore } from '@/preview/plan-extras';
import {
  offerPriceLabel,
  paidCount,
  partnerMore,
  partnerScore,
  partnerStore,
  RULE_KEYS,
  RULE_LABELS,
  updateProfile,
  useBookings,
  type Booking,
} from '@/preview/partner';
import { tripStore } from '@/preview/trip';

const TABS = ['Bookings', 'Calendar', 'Offers', 'Profile'] as const;
type Tab = (typeof TABS)[number];

function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/profile');
}

/** The Partner side of Ci sto (preview). Tabs follow conflict C-12: Bookings, Calendar, Offers, Profile. */
export default function PartnerHome() {
  const [tab, setTab] = useState<Tab>('Bookings');
  const { profile } = partnerStore.useSnapshot();
  const bookings = useBookings();
  const requests = bookings.filter((b) => b.status === 'requested').length;

  return (
    <Screen>
      <BackButton onPress={goBack} />
      <PreviewBanner note="This is how a Partner will see Ci sto. Nothing is saved, and bookings from other groups are examples." />
      <Text style={Type.title}>{profile.name.trim() || 'Partner'}</Text>
      <View style={styles.tabs}>
        {TABS.map((t) => (
          <Chip
            key={t}
            label={t === 'Bookings' && requests ? `Bookings · ${requests}` : t}
            selected={tab === t}
            onPress={() => setTab(t)}
          />
        ))}
      </View>
      {tab === 'Bookings' ? <BookingsTab /> : null}
      {tab === 'Calendar' ? <CalendarTab /> : null}
      {tab === 'Offers' ? <OffersTab /> : null}
      {tab === 'Profile' ? <ProfileTab /> : null}
    </Screen>
  );
}

// Bookings (PAR-06, PAR-09) ----------------------------------------------------

function KitOrders() {
  const { planKits } = partnerMore.useSnapshot();
  if (!planKits.length) return null;
  return (
    <>
      <Text style={styles.section}>Home kits · {planKits.length}</Text>
      {planKits.map((k) => (
        <View key={k.id} style={styles.card}>
          <Text style={styles.title}>{k.kitTitle}</Text>
          <Text style={styles.meta}>
            {formatDay(k.date)} · {k.area} · {k.people} people
          </Text>
          <Text style={k.returned ? styles.success : styles.meta}>
            {k.returned ? 'Given back' : `Back by ${formatDay(k.returnBy)}`}
          </Text>
        </View>
      ))}
    </>
  );
}

function BookingsTab() {
  const bookings = useBookings();
  const kitCount = partnerMore.useSnapshot().planKits.length;
  const now = today();
  const open = bookings.filter((b) => b.status === 'requested').sort((a, b) => a.date.localeCompare(b.date));
  const waiting = bookings.filter((b) => b.status === 'waiting');
  const coming = bookings.filter((b) => b.status === 'confirmed' && b.date >= now);
  const past = bookings.filter((b) => (b.status === 'confirmed' && b.date < now) || b.status === 'noshow');

  if (!bookings.length && !kitCount) {
    return (
      <Empty title="No bookings yet" body="Publish a group offer in Offers. Requests from student groups show here." />
    );
  }
  return (
    <View style={styles.block}>
      <Section title="Requests" items={open} />
      <Section title="Waiting list" items={waiting} />
      <Section title="Coming" items={coming} />
      <Section title="After the stay" items={past} />
      <KitOrders />
    </View>
  );
}

function Section({ title, items }: { title: string; items: Booking[] }) {
  if (!items.length) return null;
  return (
    <>
      <Text style={styles.section}>
        {title} · {items.length}
      </Text>
      {items.map((b) => (
        <BookingCard key={b.id} booking={b} />
      ))}
    </>
  );
}

// Calendar (PAR-07) --------------------------------------------------------------

function CalendarTab() {
  const { profile } = partnerStore.useSnapshot();
  const bookings = useBookings();
  const active = bookings.filter(
    (b) => (b.status === 'requested' || b.status === 'confirmed' || b.status === 'waiting') && b.date >= today(),
  );
  const days = [...new Set(active.map((b) => b.date))].sort();
  const setGroups = (n: number) => updateProfile({ groupsPerEvening: Math.max(1, Math.min(10, n)) });

  return (
    <View style={styles.block}>
      <View style={styles.card}>
        <Text style={styles.strong}>Groups per evening</Text>
        <Text style={styles.meta}>When an evening is full, new requests go to the waiting list.</Text>
        <View style={styles.stepper}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Fewer groups"
            onPress={() => setGroups(profile.groupsPerEvening - 1)}
            style={styles.stepButton}>
            <Text style={styles.stepText}>−</Text>
          </Pressable>
          <Text style={styles.big}>{profile.groupsPerEvening}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="More groups"
            onPress={() => setGroups(profile.groupsPerEvening + 1)}
            style={styles.stepButton}>
            <Text style={styles.stepText}>+</Text>
          </Pressable>
        </View>
      </View>
      <View style={styles.card}>
        <Text style={styles.strong}>{profile.paused ? 'New requests are paused' : 'Taking new requests'}</Text>
        <Text style={styles.meta}>
          {profile.paused ? 'Your offers show "Full this week".' : 'Pause them when you cannot host more this week.'}
        </Text>
        <Button
          label={profile.paused ? 'Take requests again' : 'Pause new requests'}
          variant="text"
          onPress={() => updateProfile({ paused: !profile.paused })}
        />
      </View>
      {days.length === 0 ? <Empty title="No groups coming" body="Requests and bookings show here by evening." /> : null}
      {days.map((day) => {
        const items = active.filter((b) => b.date === day);
        const confirmed = items.filter((b) => b.status === 'confirmed').length;
        const requests = items.filter((b) => b.status !== 'confirmed');
        return (
          <View key={day} style={styles.dayBlock}>
            <View style={styles.row}>
              <Text style={styles.section}>{formatDay(day)}</Text>
              <Badge
                label={`${confirmed} of ${profile.groupsPerEvening} ${profile.groupsPerEvening === 1 ? 'group' : 'groups'}`}
                tone={confirmed >= profile.groupsPerEvening ? 'ink' : 'soft'}
              />
            </View>
            {items
              .filter((b) => b.status === 'confirmed')
              .map((b) => (
                <BookingCard key={b.id} booking={b} />
              ))}
            {requests.length > 1 ? (
              <Text style={styles.meta}>These requests overlap. Open each one and choose.</Text>
            ) : null}
            <View style={requests.length > 1 ? styles.sideBySide : undefined}>
              {requests.map((b) => (
                <Pressable
                  key={b.id}
                  accessibilityRole="button"
                  onPress={() => router.push({ pathname: '/partner/booking', params: { bid: b.id } })}
                  style={({ pressed }) => [styles.card, requests.length > 1 && styles.half, pressed && styles.pressed]}>
                  <StatusBadge booking={b} />
                  <Text style={styles.strong}>{b.planTitle}</Text>
                  <Text style={styles.meta}>
                    {b.time} · {b.people} people
                  </Text>
                  <Text style={styles.meta}>
                    {paidCount(b)} of {b.members.length} paid
                  </Text>
                  <Text style={styles.link}>Choose</Text>
                </Pressable>
              ))}
            </View>
          </View>
        );
      })}
    </View>
  );
}

// Offers (PAR-02, PAR-03) --------------------------------------------------------

function OffersTab() {
  const { offers: groupOffers, profile } = partnerStore.useSnapshot();
  const { offers } = extrasStore.useSnapshot();
  const { data, error, loading, reload } = useLoad(useCallback(() => listPublishedPlans(), []));
  const plans = new Map((data ?? []).map((p) => [p.id, p]));

  return (
    <View style={styles.block}>
      <Button label="New group offer" onPress={() => router.push('/partner/group-offer')} />
      <Text style={styles.section}>Group offers · {groupOffers.length}</Text>
      {groupOffers.length === 0 ? (
        <Text style={Type.body}>
          A group price on the days you choose. Organizers in Ci sto can book it for their plan.
        </Text>
      ) : null}
      {groupOffers.map((o) => (
        <View key={o.id} style={styles.card}>
          <View style={styles.row}>
            <Badge label="Active" tone="lime" />
            {profile.paused ? <Badge label="Full this week" tone="ink" /> : null}
          </View>
          <Text style={styles.title}>{o.title}</Text>
          <Text style={styles.meta}>{o.days.join(', ')}</Text>
          <Text style={styles.strong}>{offerPriceLabel(o)}</Text>
          <Text style={styles.meta}>
            Groups of {o.minGroup}
            {o.maxGroup ? ` to ${o.maxGroup}` : ' or more'} people
          </Text>
          <Button
            label="Remove offer"
            variant="text"
            onPress={() => partnerStore.set((s) => ({ ...s, offers: s.offers.filter((x) => x.id !== o.id) }))}
          />
        </View>
      ))}

      <Text style={styles.section}>Offers for student trips · {offers.length}</Text>
      <Button label="Make an offer for a trip" variant="text" onPress={() => router.push('/partner/offer')} />
      {loading && !data ? <Loading /> : null}
      {error ? <ErrorState message={error} onRetry={reload} /> : null}
      {offers.length === 0 ? (
        <Text style={Type.body}>Make an offer for a student trip. Students see it on the trip page.</Text>
      ) : null}
      {offers.map((o) => {
        const plan = plans.get(o.planId);
        const joined = plan?.going_count ?? 0;
        const missing = o.minPeople ? o.minPeople - joined : 0;
        return (
          <View key={o.id} style={styles.card}>
            <Text style={styles.meta}>
              {o.planTitle}
              {plan ? ` · ${formatDateRange(plan.starts_on, plan.ends_on)}` : ''}
            </Text>
            <Text style={styles.title}>{o.title}</Text>
            <Text style={styles.strong}>{formatPrice(o.priceCents)} per person</Text>
            <Text style={styles.big}>
              {joined} {joined === 1 ? 'person' : 'people'} joined
            </Text>
            {o.minPeople ? (
              <Text style={missing > 0 ? styles.strong : styles.success}>
                {missing > 0
                  ? `Minimum not reached: ${missing} more ${missing === 1 ? 'person' : 'people'} needed (minimum ${o.minPeople})`
                  : `Minimum reached (${o.minPeople})`}
              </Text>
            ) : null}
            <Button
              label="Remove offer"
              variant="text"
              onPress={() => extrasStore.set((s) => ({ ...s, offers: s.offers.filter((x) => x.id !== o.id) }))}
            />
          </View>
        );
      })}
      <ExperiencesAndKits />
    </View>
  );
}

// STU-06, PAR-04 -----------------------------------------------------------------

function ExperiencesAndKits() {
  const { experiences, kits } = partnerMore.useSnapshot();
  return (
    <>
      <Text style={styles.section}>Experiences · {experiences.length}</Text>
      <Text style={styles.meta}>Students who travel on their own join them with other students.</Text>
      {experiences.map((e) => (
        <View key={e.id} style={styles.card}>
          <Text style={styles.title}>{e.title}</Text>
          <Text style={styles.meta}>
            {formatPrice(e.priceCents)} per person · {e.duration}
          </Text>
          <Text style={styles.strong}>
            {Object.keys(e.requests).length} {Object.keys(e.requests).length === 1 ? 'request' : 'requests'}
          </Text>
        </View>
      ))}
      <Button
        label="New experience"
        variant="text"
        onPress={() => router.push({ pathname: '/partner/new-item', params: { kind: 'experience' } })}
      />
      <Text style={styles.section}>Home kits · {kits.length}</Text>
      <Text style={styles.meta}>For plans at home, like board games to rent or an aperitivo box.</Text>
      {kits.map((k) => (
        <View key={k.id} style={styles.card}>
          <Text style={styles.title}>{k.title}</Text>
          <Text style={styles.meta}>
            {formatPrice(k.priceCents)} · back within {k.returnDays} {k.returnDays === 1 ? 'day' : 'days'}
          </Text>
          <Text style={styles.meta}>{k.included}</Text>
        </View>
      ))}
      <Button
        label="New home kit"
        variant="text"
        onPress={() => router.push({ pathname: '/partner/new-item', params: { kind: 'kit' } })}
      />
    </>
  );
}

// Profile (PAR-01, PAR-10 #5, PAR-17, PAR-19) -------------------------------------

function ProfileTab() {
  const { profile, offers } = partnerStore.useSnapshot();
  const ratings = Object.values(tripStore.useSnapshot().ratings).filter(
    (r) => profile.name.trim() && r.place.trim().toLowerCase() === profile.name.trim().toLowerCase(),
  );
  const score = partnerScore(ratings);
  const recommended = ratings.filter((r) => r.score >= 4);
  const [message, setMessage] = useState<string | null>(null);
  const [min, setMin] = useState(profile.groupMin ? String(profile.groupMin) : '');
  const [max, setMax] = useState(profile.groupMax ? String(profile.groupMax) : '');

  const setName = (name: string) => {
    updateProfile({ name });
    extrasStore.set((s) => ({ ...s, partnerName: name }));
  };

  async function addPhotos() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return setMessage('Allow Ci sto to use your photos in the phone settings.');
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      selectionLimit: 6,
      quality: 0.8,
    });
    if (result.canceled) return;
    updateProfile({ photos: [...profile.photos, ...result.assets.map((a) => a.uri)].slice(0, 6) });
  }

  function save() {
    const whole = (v: string) => (v.trim() === '' ? null : /^[1-9]\d*$/.test(v.trim()) ? Number(v.trim()) : undefined);
    const groupMin = whole(min);
    const groupMax = whole(max);
    if (groupMin === undefined || groupMax === undefined) return setMessage('Write the group sizes as whole numbers.');
    if (groupMin && groupMax && groupMax < groupMin)
      return setMessage('The largest group must be bigger than the smallest.');
    updateProfile({ groupMin, groupMax });
    // PAR-01 #3
    setMessage(
      profile.photos.length
        ? 'Profile saved.'
        : 'Profile saved. Add at least one photo, so students see what your place is like.',
    );
  }

  return (
    <View style={styles.block}>
      <View style={styles.card}>
        <Text style={Type.eyebrow}>Your score from students</Text>
        <Text style={styles.big}>{score === null ? 'No score yet' : `${score} / 5`}</Text>
        <Text style={styles.meta}>
          {ratings.length
            ? `From ${ratings.length} ${ratings.length === 1 ? 'group' : 'groups'}. Students see it on your page.`
            : 'Groups rate your place after their stay. Students see your score on your page.'}
        </Text>
      </View>

      <Text style={styles.section}>Recommended by students · {recommended.length}</Text>
      {recommended.length === 0 ? (
        <Text style={Type.body}>
          No recommendations yet. Host a group through Ci sto: after the stay, they can rate and recommend your place.
        </Text>
      ) : (
        recommended.map((r) => (
          <View key={r.at} style={styles.card}>
            <Text style={styles.strong}>{'★'.repeat(r.score)}</Text>
            {r.review ? <Text style={Type.body}>{r.review}</Text> : null}
          </View>
        ))
      )}

      <Text style={styles.section}>Your page</Text>
      <TextField
        label="NAME OF YOUR PLACE"
        value={profile.name}
        onChangeText={setName}
        placeholder="Hostel Alpina"
        maxLength={60}
      />
      <TextField
        label="CITY"
        value={profile.city}
        onChangeText={(city) => updateProfile({ city })}
        placeholder="Milan"
        maxLength={40}
      />
      <TextField
        label="WHAT IS YOUR PLACE LIKE?"
        value={profile.description}
        onChangeText={(description) => updateProfile({ description })}
        placeholder="A hostel 5 minutes from the lifts, with a big kitchen for groups"
        multiline
        maxLength={300}
      />
      <View style={styles.row}>
        <View style={styles.flex}>
          <TextField
            label="SMALLEST GROUP"
            value={min}
            onChangeText={setMin}
            placeholder="4"
            keyboardType="number-pad"
            maxLength={3}
          />
        </View>
        <View style={styles.flex}>
          <TextField
            label="LARGEST GROUP"
            value={max}
            onChangeText={setMax}
            placeholder="20"
            keyboardType="number-pad"
            maxLength={3}
          />
        </View>
      </View>
      <Text style={styles.label}>PHOTOS</Text>
      {profile.photos.length ? (
        <View style={styles.photos}>
          {profile.photos.map((uri) => (
            <Pressable
              key={uri}
              accessibilityRole="button"
              accessibilityLabel="Remove photo"
              onPress={() => updateProfile({ photos: profile.photos.filter((p) => p !== uri) })}>
              <Image source={{ uri }} style={styles.photo} contentFit="cover" />
            </Pressable>
          ))}
        </View>
      ) : (
        <Text style={styles.meta}>No photos yet. Tap a photo later to remove it.</Text>
      )}
      <Button label="Add photos" variant="text" onPress={addPhotos} />

      <Text style={styles.section}>House rules</Text>
      <Text style={styles.meta}>Groups see them on your offers and accept them before they book.</Text>
      {RULE_KEYS.map((k) => (
        <TextField
          key={k}
          label={RULE_LABELS[k].toUpperCase()}
          value={profile.rules[k]}
          onChangeText={(v) => updateProfile({ rules: { ...profile.rules, [k]: v } })}
          placeholder={RULE_PLACEHOLDERS[k]}
          maxLength={120}
        />
      ))}
      {message ? <Notice>{message}</Notice> : null}
      <Button label="Save profile" onPress={save} />

      <Text style={styles.section}>Partner community</Text>
      <ToolRow
        icon="people-circle-outline"
        title="Partner Convent"
        detail={profile.convent ? 'You joined' : 'Meet the Ci sto team and other Partners'}
        onPress={() => router.push('/partner/convent')}
      />
      <Text style={styles.meta}>
        {offers.length} active group {offers.length === 1 ? 'offer' : 'offers'} on your page.
      </Text>
    </View>
  );
}

const RULE_PLACEHOLDERS: Record<(typeof RULE_KEYS)[number], string> = {
  curfew: 'Quiet after 23:00',
  alcohol: 'Only drinks from the bar',
  smoking: 'Only outside',
  occupancy: 'Up to 6 people in a room',
  safety: 'Keep the fire doors free',
};

const styles = StyleSheet.create({
  tabs: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  block: { gap: 12 },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  flex: { flex: 1 },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink, marginTop: 8 },
  label: { fontFamily: Fonts.bodyExtraBold, fontSize: 13, color: Colors.muted, letterSpacing: 0.3 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 6,
  },
  pressed: { opacity: 0.7 },
  title: { fontFamily: Fonts.bodyExtraBold, fontSize: 19, color: Colors.ink },
  strong: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
  link: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.blue, marginTop: 4 },
  big: { fontFamily: Fonts.display, fontSize: 26, color: Colors.ink },
  success: { fontFamily: Fonts.bodyBold, fontSize: 14, color: Colors.success },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 20, marginTop: 4 },
  stepButton: {
    width: TouchTarget,
    height: TouchTarget,
    borderRadius: Radius.pill,
    borderWidth: 1.5,
    borderColor: Colors.fieldBorder,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  stepText: { fontFamily: Fonts.bodyExtraBold, fontSize: 22, color: Colors.ink },
  dayBlock: { gap: 10 },
  sideBySide: { flexDirection: 'row', gap: 10 },
  half: { flex: 1 },
  photos: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  photo: { width: 100, height: 100, borderRadius: Radius.sm },
});
