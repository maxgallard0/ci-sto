import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';

import { loadPlaceMedia } from '@/lib/extras';
import { supabase } from '@/lib/supabase';
import type { Weekday } from '@/preview/partner';
import { tripStore, type Place, type Tip, type TipKind } from '@/preview/trip';

/**
 * Tips for a city (STU-15, ORG-15), the plan's places (ORG-16) and
 * recommendations from my Cerchia (STU-17), saved in Supabase.
 * The screens read them from tripStore, which this file fills.
 */

type TipRow = {
  id: string;
  city: string;
  name: string;
  comment: string;
  location: string;
  kind: TipKind;
  author_id: string;
  created_at: string;
  author: { full_name: string | null } | null;
};

type PlaceRow = {
  id: string;
  plan_id: string;
  name: string;
  location: string;
  note: string;
  tip_id: string | null;
  booking_url: string;
  closed: Weekday[];
  free: Weekday[];
  author: { full_name: string | null } | null;
};

const nameOf = (p: { full_name: string | null } | null) => p?.full_name ?? 'Someone';

/** Loads the tips for the plan's city, its places, recommendations and "asked" into tripStore. */
export async function loadTrip(planId: string) {
  const { data: plan, error: planError } = await supabase
    .from('plans')
    .select('city, tips_asked_at')
    .eq('id', planId)
    .maybeSingle();
  if (planError) throw planError;
  if (!plan) return;
  const [tips, places, recs] = await Promise.all([
    supabase
      .from('city_tips')
      .select('id, city, name, comment, location, kind, author_id, created_at, author:profiles (full_name)')
      .ilike('city', plan.city.trim().replace(/[%_\\]/g, '\\$&'))
      .order('created_at', { ascending: false }),
    supabase
      .from('plan_places')
      .select('id, plan_id, name, location, note, tip_id, booking_url, closed, free, author:profiles (full_name)')
      .eq('plan_id', planId)
      .order('created_at'),
    supabase.from('plan_recommendations').select('author_id, text, updated_at').eq('plan_id', planId),
  ]);
  if (tips.error) throw tips.error;
  if (places.error) throw places.error;
  if (recs.error) throw recs.error;
  const city = plan.city.trim().toLowerCase();
  const tipList: Tip[] = (tips.data as unknown as TipRow[]).map((t) => ({
    id: t.id,
    city: t.city,
    name: t.name,
    comment: t.comment,
    where: t.location,
    kind: t.kind,
    byId: t.author_id,
    byName: nameOf(t.author),
    createdAt: t.created_at,
  }));
  const placeList: Place[] = (places.data as unknown as PlaceRow[]).map((p) => ({
    id: p.id,
    planId: p.plan_id,
    name: p.name,
    where: p.location,
    note: p.note,
    byName: nameOf(p.author),
    tipId: p.tip_id,
    bookingUrl: p.booking_url,
    closed: p.closed,
    free: p.free,
  }));
  tripStore.set((s) => {
    const asked = { ...s.asked };
    if (plan.tips_asked_at) asked[planId] = plan.tips_asked_at;
    else delete asked[planId];
    return {
      ...s,
      tips: [...tipList, ...s.tips.filter((t) => t.city.trim().toLowerCase() !== city)],
      places: [...s.places.filter((p) => p.planId !== planId), ...placeList],
      asked,
      recommendations: {
        ...s.recommendations,
        [planId]: recs.data.map((r) => ({ byId: r.author_id, text: r.text, at: r.updated_at })),
      },
    };
  });
}

/** Keeps the plan's tips and places up to date while the screen is open. */
export function usePlanTrip(planId: string) {
  useFocusEffect(
    useCallback(() => {
      if (!planId) return;
      const refresh = () => {
        loadTrip(planId).catch(() => {});
      };
      // ORG-17
      const refreshMedia = () => {
        loadPlaceMedia(planId).catch(() => {});
      };
      refresh();
      refreshMedia();
      const channel = supabase
        .channel(`plan-trip-${planId}-${Math.random().toString(36).slice(2, 8)}`)
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'plan_places', filter: `plan_id=eq.${planId}` },
          refresh,
        )
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'place_media', filter: `plan_id=eq.${planId}` },
          refreshMedia,
        )
        .subscribe();
      return () => {
        supabase.removeChannel(channel);
      };
    }, [planId]),
  );
}

export async function addTip(
  planId: string,
  tip: { city: string; name: string; comment: string; where: string; kind: TipKind },
) {
  const { error } = await supabase
    .from('city_tips')
    .insert({ city: tip.city, name: tip.name, comment: tip.comment, location: tip.where, kind: tip.kind });
  if (error) throw error;
  await loadTrip(planId);
}

export async function addPlace(
  planId: string,
  place: { name: string; where: string; note: string; tipId: string | null },
) {
  const { error } = await supabase
    .from('plan_places')
    .insert({ plan_id: planId, name: place.name, location: place.where, note: place.note, tip_id: place.tipId });
  if (error) throw error;
  await loadTrip(planId);
}

/** ORG-15 #2: the Organizer asks their Cerchia for tips. */
export async function askForTips(planId: string) {
  const { error } = await supabase.from('plans').update({ tips_asked_at: new Date().toISOString() }).eq('id', planId);
  if (error) throw error;
  await loadTrip(planId);
}

/** STU-17: my recommendation of a plan. */
export async function saveRecommendation(planId: string, text: string) {
  const { error } = await supabase
    .from('plan_recommendations')
    .upsert({ plan_id: planId, text, updated_at: new Date().toISOString() });
  if (error) throw error;
  await loadTrip(planId);
}
