/**
 * Phase 4A preview blocks on the plan page.
 * STU-11 vibe, STU-12 reward, STU-14 saving entry, ORG-04 trip days.
 */
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/avatar';
import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { countInterests } from '@/lib/interests';
import { formatDay, formatPrice, today } from '@/lib/plans';
import { countdown, moreStore, setMore } from '@/preview/more';
import { addDays, partnerMore, partnerStore, weekdayOf } from '@/preview/partner';
import { tripStore } from '@/preview/trip';

type Person = { id: string; name: string | null; photo: string | null; interests: string[] | null | undefined };

// STU-11 ----------------------------------------------------------------------

/**
 * The trip's vibe: who is going, with their interests, and mood tags from the group.
 * It changes with every person who joins. Colours, stickers and a cover video
 * (STU-11 #1) are an open question for the design system.
 */
export function VibeBlock({ planId, people }: { planId: string; people: Person[] }) {
  const seen = moreStore.useSnapshot().seenGoing[planId];
  const count = people.length;
  const newPeople = seen === undefined ? 0 : count - seen;
  useEffect(() => {
    setMore((s) => (s.seenGoing[planId] === count ? s : { ...s, seenGoing: { ...s.seenGoing, [planId]: count } }));
  }, [planId, count]);
  if (!count) return null;
  const moods = countInterests(people.map((p) => p.interests)).slice(0, 4);
  return (
    <View style={styles.vibe}>
      <View style={styles.row}>
        <Text style={styles.vibeTitle}>The vibe</Text>
        <Badge label="Preview" tone="ink" />
      </View>
      {newPeople > 0 ? (
        <Badge label={`Vibe updated by ${newPeople} new ${newPeople === 1 ? 'person' : 'people'}`} tone="lime" />
      ) : null}
      {moods.length ? (
        <View style={styles.row}>
          {moods.map((m) => (
            <View key={m.label} style={styles.mood}>
              <Text style={styles.moodText}>{m.label}</Text>
            </View>
          ))}
        </View>
      ) : null}
      <View style={styles.faces}>
        {people.slice(0, 8).map((p) => (
          <View key={p.id} style={styles.face}>
            <Avatar id={p.id} name={p.name} photo={p.photo} size={44} />
            <Text style={styles.faceName} numberOfLines={1}>
              {(p.name ?? 'Someone').split(' ')[0]}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

// STU-12 ----------------------------------------------------------------------

export function RewardBanner({ planId, isOrganizer }: { planId: string; isOrganizer: boolean }) {
  const reward = moreStore.useSnapshot().rewards[planId];
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!reward) return;
    const t = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(t);
  }, [reward]);
  if (!reward) return null;
  const left = countdown(reward.endsAt, now);
  const nextLeft = reward.nextAt ? countdown(reward.nextAt, now) : null;
  return (
    <View style={[styles.reward, !left && styles.rewardEnded]}>
      <View style={styles.row}>
        <Badge label={left ? 'Reward' : 'This offer ended'} tone={left ? 'lime' : 'soft'} />
        <Badge label="Preview" tone="ink" />
      </View>
      {left ? (
        <>
          <Text style={styles.rewardText}>Say Ci sto now: {reward.text}</Text>
          <Text style={styles.strong}>{left}</Text>
        </>
      ) : (
        <Text style={styles.body}>
          {reward.nextText && reward.nextAt
            ? nextLeft
              ? `Next reward: ${reward.nextText}, from ${new Date(reward.nextAt).toLocaleString()}`
              : `Next reward: ${reward.nextText}`
            : 'No new reward planned yet.'}
        </Text>
      )}
      {isOrganizer ? (
        <Button
          label="Change the reward"
          variant="text"
          onPress={() => router.push({ pathname: '/plan/[id]/reward', params: { id: planId } })}
        />
      ) : null}
    </View>
  );
}

/** STU-12 #2: called when a Student taps "Ci sto" while a reward is live. */
export function claimReward(planId: string, planTitle: string) {
  const reward = moreStore.get().rewards[planId];
  if (!reward || !countdown(reward.endsAt)) return null;
  setMore((s) => ({
    ...s,
    myRewards: [{ planId, planTitle, text: reward.text, at: new Date().toISOString() }, ...s.myRewards],
  }));
  return reward.text;
}

// STU-14 ----------------------------------------------------------------------

export function SaveEntry({ planId, priceCents }: { planId: string; priceCents: number | null }) {
  if (priceCents === null) return null;
  return (
    <Button
      label={`Save for this trip (${formatPrice(priceCents)})`}
      variant="text"
      onPress={() => router.push({ pathname: '/plan/[id]/save', params: { id: planId } })}
    />
  );
}

// ORG-04 #2, #3 -----------------------------------------------------------------

export function TripDays({ planId, startsOn, endsOn }: { planId: string; startsOn: string; endsOn: string }) {
  const { placeInfo } = moreStore.useSnapshot();
  const places = tripStore.useSnapshot().places.filter((p) => p.planId === planId);
  const days: string[] = [];
  for (let d = startsOn; d <= endsOn && days.length < 31; d = addDays(d, 1)) days.push(d);
  const lines = days
    .map((day) => {
      const wd = weekdayOf(day);
      const closed = places.filter((p) => placeInfo[p.id]?.closed.includes(wd)).map((p) => p.name);
      const free = places.filter((p) => placeInfo[p.id]?.free.includes(wd)).map((p) => p.name);
      return { day, closed, free };
    })
    .filter((l) => l.closed.length || l.free.length);
  if (!lines.length) return null;
  return (
    <View style={styles.days}>
      <View style={styles.row}>
        <Text style={styles.section}>Trip days</Text>
        <Badge label="Preview" tone="ink" />
      </View>
      {lines.map((l) => (
        <View key={l.day} style={styles.dayCard}>
          <Text style={styles.strong}>{formatDay(l.day)}</Text>
          {l.closed.map((n) => (
            <Text key={`c${n}`} style={styles.body}>
              Closed today: {n}
            </Text>
          ))}
          {l.free.map((n) => (
            <Text key={`f${n}`} style={styles.success}>
              Free today: {n}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink },
  strong: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  body: { fontFamily: Fonts.body, fontSize: 15, color: Colors.ink },
  success: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.success },
  vibe: { backgroundColor: Colors.ink, borderRadius: Radius.lg, padding: 18, gap: 12 },
  vibeTitle: { fontFamily: Fonts.display, fontSize: 22, color: Colors.lime },
  mood: { borderRadius: Radius.pill, backgroundColor: Colors.lime, paddingHorizontal: 12, paddingVertical: 6 },
  moodText: { fontFamily: Fonts.bodyBold, fontSize: 13, color: Colors.ink },
  faces: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  face: { alignItems: 'center', width: 56, gap: 4 },
  faceName: { fontFamily: Fonts.bodySemi, fontSize: 12, color: Colors.white },
  reward: { backgroundColor: Colors.limeTint, borderRadius: Radius.md, padding: 16, gap: 6 },
  rewardEnded: { backgroundColor: Colors.surface2 },
  rewardText: { fontFamily: Fonts.bodyExtraBold, fontSize: 17, color: Colors.ink },
  days: { gap: 10 },
  late: { borderColor: Colors.ink, borderWidth: 2 },
  dayCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 14,
    gap: 4,
  },
});

// PAR-04 #3 -----------------------------------------------------------------------

export function KitCards({ planId, isOrganizer }: { planId: string; isOrganizer: boolean }) {
  const kits = partnerMore.useSnapshot().planKits.filter((k) => k.planId === planId);
  const partnerName = partnerStore.useSnapshot().profile.name.trim() || 'the Partner';
  if (!kits.length) return null;
  const now = today();
  return (
    <View style={styles.days}>
      {kits.map((k) => {
        const late = !k.returned && k.returnBy < now;
        return (
          <View key={k.id} style={[styles.dayCard, late && styles.late]}>
            <View style={styles.row}>
              <Badge label={late ? 'Reminder' : 'Home kit'} tone={late ? 'ink' : 'soft'} />
              <Badge label="Preview" tone="ink" />
            </View>
            <Text style={styles.strong}>
              {k.kitTitle} from {partnerName}
            </Text>
            <Text style={styles.body}>
              {k.returned
                ? 'Given back. Thank you.'
                : late
                  ? `Give it back to ${partnerName}. It was due on ${formatDay(k.returnBy)}.`
                  : `Give it back by ${formatDay(k.returnBy)}.`}
            </Text>
            {isOrganizer && !k.returned ? (
              <Button
                label="Mark as given back"
                variant="text"
                onPress={() =>
                  partnerMore.set((s) => ({
                    ...s,
                    planKits: s.planKits.map((x) => (x.id === k.id ? { ...x, returned: true } : x)),
                  }))
                }
              />
            ) : null}
          </View>
        );
      })}
    </View>
  );
}
