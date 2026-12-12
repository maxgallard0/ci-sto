import { useFocusEffect } from 'expo-router';
import type { ImagePickerAsset } from 'expo-image-picker';
import { useCallback } from 'react';

import { supabase } from '@/lib/supabase';
import { setMore, type Habit, type Media, type Reward, type Route } from '@/preview/more';
import { updateExtras, type Agreement, type AgreementAnswer, type SpendStyle } from '@/preview/plan-extras';

/**
 * Phase 4B, block 4. Saved in Supabase:
 * ORG-01 spending style, ORG-05 group OK, STU-11 #3 "seen", STU-12 rewards,
 * STU-14 saving plan, STU-21 routes, ORG-17 photos and videos of a place.
 * ORG-04 (booking link and opening days) is on the plan's places, in src/lib/trip.ts.
 * The preview stores stay as the cache the screens read.
 */

const channelName = (name: string) => `${name}-${Math.random().toString(36).slice(2, 8)}`;

/** Loads on focus and again when one of the tables changes. */
function useLive(key: string, load: () => Promise<unknown>, tables: { table: string; filter?: string }[]) {
  useFocusEffect(
    useCallback(() => {
      if (!key) return;
      const refresh = () => {
        load().catch(() => {});
      };
      refresh();
      let channel = supabase.channel(channelName(key));
      for (const t of tables) {
        channel = channel.on('postgres_changes', { event: '*', schema: 'public', ...t }, refresh);
      }
      channel.subscribe();
      return () => {
        supabase.removeChannel(channel);
      };
      // load and tables are built from the key, so the key is enough.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [key]),
  );
}

// ORG-01 ---------------------------------------------------------------------------

export async function saveSpendStyle(planId: string, style: SpendStyle) {
  const { error } = await supabase.from('plans').update({ spend_style: style }).eq('id', planId);
  if (error) throw error;
}

/** ORG-01 #4: an option without a price blocks publishing. */
export function missingOptionPrice(style: SpendStyle | null | undefined) {
  return (style?.options ?? []).some((o) => o.priceCents === null);
}

// ORG-05 ---------------------------------------------------------------------------

type AnswerRow = { user_id: string; kind: 'ok' | 'change'; part: string | null; comment: string };

export async function loadAgreement(planId: string) {
  const [agreement, answers] = await Promise.all([
    supabase
      .from('plan_agreements')
      .select('dates, days, budget_cents, stay, reminded, sent_at, closed_at')
      .eq('plan_id', planId)
      .maybeSingle(),
    supabase.from('plan_agreement_answers').select('user_id, kind, part, comment').eq('plan_id', planId),
  ]);
  if (agreement.error) throw agreement.error;
  if (answers.error) throw answers.error;
  const a = agreement.data;
  const next: Agreement | undefined = a
    ? {
        sentAt: a.sent_at,
        dates: a.dates,
        days: a.days,
        budgetCents: a.budget_cents,
        stay: a.stay,
        closedAt: a.closed_at,
        reminded: Object.fromEntries((a.reminded as string[]).map((id) => [id, a.sent_at])),
        answers: Object.fromEntries(
          (answers.data as AnswerRow[]).map((r) => [
            r.user_id,
            r.kind === 'ok'
              ? { kind: 'ok' }
              : { kind: 'change', part: r.part as 'dates' | 'days' | 'budget' | 'stay', comment: r.comment },
          ]),
        ) as Agreement['answers'],
      }
    : undefined;
  updateExtras(planId, (prev) => ({ ...prev, agreement: next }));
}

export function usePlanAgreement(planId: string) {
  useLive(`plan-agreement-${planId}`, () => loadAgreement(planId), [
    { table: 'plan_agreements', filter: `plan_id=eq.${planId}` },
    { table: 'plan_agreement_answers', filter: `plan_id=eq.${planId}` },
  ]);
}

export async function sendAgreement(
  planId: string,
  a: { dates: string; days: number; budgetCents: number | null; stay: string },
) {
  const { error } = await supabase
    .from('plan_agreements')
    .insert({ plan_id: planId, dates: a.dates, days: a.days, budget_cents: a.budgetCents, stay: a.stay });
  if (error) throw error;
  await loadAgreement(planId);
}

export async function answerAgreement(planId: string, answer: AgreementAnswer) {
  const { error } = await supabase.from('plan_agreement_answers').upsert({
    plan_id: planId,
    kind: answer.kind,
    part: answer.kind === 'change' ? answer.part : null,
    comment: answer.kind === 'change' ? answer.comment : '',
    updated_at: new Date().toISOString(),
  });
  if (error) throw error;
  await loadAgreement(planId);
}

export async function remindAgreement(planId: string, userId: string, reminded: string[]) {
  const { error } = await supabase
    .from('plan_agreements')
    .update({ reminded: [...new Set([...reminded, userId])] })
    .eq('plan_id', planId);
  if (error) throw error;
  await loadAgreement(planId);
}

export async function closeAgreement(planId: string) {
  const { error } = await supabase
    .from('plan_agreements')
    .update({ closed_at: new Date().toISOString() })
    .eq('plan_id', planId);
  if (error) throw error;
  await loadAgreement(planId);
}

export async function restartAgreement(planId: string) {
  const { error } = await supabase.from('plan_agreements').delete().eq('plan_id', planId);
  if (error) throw error;
  await loadAgreement(planId);
}

// STU-11 #3 ------------------------------------------------------------------------

/** Saves how many people are going now. Returns how many were going last time, or null the first time. */
export async function markSeen(planId: string, going: number) {
  const { data, error } = await supabase.from('plan_seen').select('going').eq('plan_id', planId).maybeSingle();
  if (error) throw error;
  if (data?.going !== going) {
    await supabase.from('plan_seen').upsert({ plan_id: planId, going, seen_at: new Date().toISOString() });
  }
  return data ? data.going : null;
}

// STU-12 ---------------------------------------------------------------------------

export async function loadReward(planId: string) {
  const { data, error } = await supabase
    .from('plan_rewards')
    .select('text, ends_at, next_text, next_at, created_at')
    .eq('plan_id', planId)
    .maybeSingle();
  if (error) throw error;
  setMore((s) => {
    const rewards = { ...s.rewards };
    if (data) {
      rewards[planId] = {
        id: data.created_at,
        text: data.text,
        endsAt: data.ends_at,
        nextText: data.next_text,
        nextAt: data.next_at,
      } satisfies Reward;
    } else delete rewards[planId];
    return { ...s, rewards };
  });
}

export function usePlanReward(planId: string) {
  useLive(`plan-reward-${planId}`, () => loadReward(planId), [
    { table: 'plan_rewards', filter: `plan_id=eq.${planId}` },
  ]);
}

export async function startReward(planId: string, text: string, endsAt: string, nextText: string) {
  const { error } = await supabase.from('plan_rewards').upsert({
    plan_id: planId,
    text,
    ends_at: endsAt,
    next_text: nextText,
    next_at: nextText ? endsAt : null,
    created_at: new Date().toISOString(),
  });
  if (error) throw error;
  await loadReward(planId);
}

export async function stopReward(planId: string) {
  const { error } = await supabase.from('plan_rewards').delete().eq('plan_id', planId);
  if (error) throw error;
  await loadReward(planId);
}

/** STU-12 #2: the database gives the reward when I say "Ci sto" in time. Returns it, if I got one. */
export async function myReward(planId: string) {
  const { data } = await supabase.from('reward_claims').select('text').eq('plan_id', planId).maybeSingle();
  return data?.text ?? null;
}

type ClaimRow = { plan_id: string; text: string; created_at: string; plan: { title: string } | null };

export async function loadMyRewards(me: string) {
  const { data, error } = await supabase
    .from('reward_claims')
    .select('plan_id, text, created_at, plan:plans (title)')
    .eq('user_id', me)
    .order('created_at', { ascending: false });
  if (error) throw error;
  const rows = data as unknown as ClaimRow[];
  setMore((s) => ({
    ...s,
    myRewards: rows.map((r) => ({
      planId: r.plan_id,
      planTitle: r.plan?.title ?? 'A plan',
      text: r.text,
      at: r.created_at,
    })),
  }));
}

// STU-14 ---------------------------------------------------------------------------

export async function loadHabits(planId: string) {
  const { data, error } = await supabase
    .from('saving_habits')
    .select('id, name, monthly_cents, done')
    .eq('plan_id', planId)
    .order('created_at');
  if (error) throw error;
  const habits: Habit[] = data.map((h) => ({ id: h.id, name: h.name, monthlyCents: h.monthly_cents, done: h.done }));
  setMore((s) => ({ ...s, habits: { ...s.habits, [planId]: habits } }));
}

export async function addHabit(planId: string, name: string, monthlyCents: number) {
  const { error } = await supabase.from('saving_habits').insert({ plan_id: planId, name, monthly_cents: monthlyCents });
  if (error) throw error;
  await loadHabits(planId);
}

export async function setHabitDone(planId: string, habitId: string, done: boolean) {
  const { error } = await supabase.from('saving_habits').update({ done }).eq('id', habitId);
  if (error) throw error;
  await loadHabits(planId);
}

// STU-21 ---------------------------------------------------------------------------

type RouteRow = {
  id: string;
  theme: string;
  stops: string[];
  creator: { full_name: string | null } | null;
  walkers: { user_id: string; at_stop: number; profile: { full_name: string | null } | null }[];
};

export async function loadRoutes(planId: string, me: string) {
  const { data, error } = await supabase
    .from('plan_routes')
    .select(
      'id, theme, stops, creator:profiles!plan_routes_created_by_fkey (full_name), walkers:route_walkers (user_id, at_stop, profile:profiles (full_name))',
    )
    .eq('plan_id', planId)
    .order('created_at');
  if (error) throw error;
  const rows = data as unknown as RouteRow[];
  const routes: Route[] = rows.map((r) => ({
    id: r.id,
    theme: r.theme,
    stops: r.stops,
    createdBy: r.creator?.full_name ?? 'Someone',
    people: Object.fromEntries(r.walkers.map((w) => [w.user_id, w.profile?.full_name ?? 'Someone'])),
  }));
  const progress: Record<string, number> = {};
  rows.forEach((r) => {
    const mine = r.walkers.find((w) => w.user_id === me);
    if (mine) progress[r.id] = mine.at_stop;
  });
  setMore((s) => ({ ...s, routes: { ...s.routes, [planId]: routes }, progress: { ...s.progress, ...progress } }));
}

export function usePlanRoutes(planId: string, me: string) {
  useLive(planId && me ? `plan-routes-${planId}` : '', () => loadRoutes(planId, me), [
    { table: 'plan_routes', filter: `plan_id=eq.${planId}` },
    { table: 'route_walkers' },
  ]);
}

export async function createRoute(planId: string, me: string, theme: string, stops: string[]) {
  const { data, error } = await supabase
    .from('plan_routes')
    .insert({ plan_id: planId, theme, stops })
    .select('id')
    .single();
  if (error) throw error;
  const walker = await supabase.from('route_walkers').insert({ route_id: data.id });
  if (walker.error) throw walker.error;
  await loadRoutes(planId, me);
  return data.id as string;
}

export async function chooseRoute(planId: string, me: string, routeId: string) {
  const { error } = await supabase.from('route_walkers').insert({ route_id: routeId });
  if (error) throw error;
  await loadRoutes(planId, me);
}

export async function goToStop(planId: string, me: string, routeId: string, at: number) {
  // Following a route also chooses its theme.
  const { error } = await supabase.from('route_walkers').upsert({ route_id: routeId, user_id: me, at_stop: at });
  if (error) throw error;
  await loadRoutes(planId, me);
}

// ORG-04 ---------------------------------------------------------------------------

export async function savePlaceInfo(
  placeId: string,
  info: Partial<{ booking_url: string; closed: string[]; free: string[] }>,
) {
  const { error } = await supabase.from('plan_places').update(info).eq('id', placeId);
  if (error) throw error;
}

// ORG-17 ---------------------------------------------------------------------------

const BUCKET = 'plan-photos';

type MediaRow = { place_id: string; path: string; kind: 'image' | 'video' };

/** Photos and videos of the plan's places, with links that work for an hour. */
export async function loadPlaceMedia(planId: string) {
  const { data, error } = await supabase
    .from('place_media')
    .select('place_id, path, kind')
    .eq('plan_id', planId)
    .order('created_at');
  if (error) throw error;
  const rows = data as MediaRow[];
  const links = rows.length
    ? await supabase.storage.from(BUCKET).createSignedUrls(
        rows.map((r) => r.path),
        60 * 60,
      )
    : { data: [], error: null };
  if (links.error) throw links.error;
  const urlOf = new Map((links.data ?? []).map((l) => [l.path, l.signedUrl]));
  const byPlace: Record<string, Media[]> = {};
  rows.forEach((r) => {
    const uri = urlOf.get(r.path);
    if (uri) (byPlace[r.place_id] ??= []).push({ uri, kind: r.kind });
  });
  const placeIds = new Set(rows.map((r) => r.place_id));
  setMore((s) => {
    const media = Object.fromEntries(Object.entries(s.media).filter(([id]) => !placeIds.has(id)));
    return { ...s, media: { ...media, ...byPlace } };
  });
}

const MAX_MB = 50;

/** Uploads photos and short videos of a place. Returns how many were added. */
export async function uploadPlaceMedia(planId: string, placeId: string, me: string, assets: ImagePickerAsset[]) {
  let added = 0;
  for (const asset of assets) {
    const video = asset.type === 'video';
    const type = asset.mimeType ?? (video ? 'video/mp4' : 'image/jpeg');
    const ext = type.split('/')[1] === 'quicktime' ? 'mov' : (type.split('/')[1] ?? 'jpg').replace('jpeg', 'jpg');
    const path = `${planId}/${me}/place-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const body = await (await fetch(asset.uri)).arrayBuffer();
    if (body.byteLength > MAX_MB * 1024 * 1024) continue;
    const upload = await supabase.storage.from(BUCKET).upload(path, body, { contentType: type });
    if (upload.error) continue;
    const { error } = await supabase
      .from('place_media')
      .insert({ place_id: placeId, plan_id: planId, path, kind: video ? 'video' : 'image' });
    if (error) {
      await supabase.storage.from(BUCKET).remove([path]);
      continue;
    }
    added++;
  }
  await loadPlaceMedia(planId);
  return added;
}
