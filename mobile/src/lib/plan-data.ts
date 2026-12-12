import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';

import { supabase } from '@/lib/supabase';
import { needsStore, type Needs, type TripDates } from '@/preview/needs';
import { extrasStore, type ChangeKind, type PlanChange } from '@/preview/plan-extras';
import { tripStore, type Cost, type Rating } from '@/preview/trip';

/**
 * Shared costs (STU-22, ORG-22), food needs and days (ORG-07) and shared
 * changes with "Still in?" (ORG-19), saved in Supabase. The screens read them
 * from the stores, which this file fills.
 */

// Costs ------------------------------------------------------------------------

type CostRow = {
  id: string;
  plan_id: string;
  paid_by: string;
  amount_cents: number;
  description: string;
  shared_with: string[];
  settled: string[];
  created_at: string;
};

export async function loadCosts(planId: string) {
  const { data, error } = await supabase
    .from('plan_costs')
    .select('id, plan_id, paid_by, amount_cents, description, shared_with, settled, created_at')
    .eq('plan_id', planId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  const costs: Cost[] = (data as CostRow[]).map((c) => ({
    id: c.id,
    planId: c.plan_id,
    paidBy: c.paid_by,
    amountCents: c.amount_cents,
    description: c.description,
    sharedWith: c.shared_with,
    settled: c.settled,
    createdAt: c.created_at,
  }));
  tripStore.set((s) => ({ ...s, costs: [...costs, ...s.costs.filter((c) => c.planId !== planId)] }));
}

export async function addCost(
  planId: string,
  cost: { amountCents: number; description: string; sharedWith: string[] },
) {
  const { error } = await supabase.from('plan_costs').insert({
    plan_id: planId,
    amount_cents: cost.amountCents,
    description: cost.description,
    shared_with: cost.sharedWith,
  });
  if (error) throw error;
  await loadCosts(planId);
}

export async function settleMyShare(planId: string, costId: string) {
  const { error } = await supabase.rpc('settle_my_share', { p_cost_id: costId });
  if (error) throw error;
  await loadCosts(planId);
}

// Food needs and days ----------------------------------------------------------

export async function loadMyNeeds() {
  const { data, error } = await supabase.from('food_needs').select('diets, allergies').maybeSingle();
  if (error) throw error;
  needsStore.set((s) => ({ ...s, mine: { diets: data?.diets ?? [], allergies: data?.allergies ?? '' } }));
}

export async function saveMyNeeds(needs: Needs) {
  needsStore.set((s) => ({ ...s, mine: needs }));
  const { error } = await supabase
    .from('food_needs')
    .upsert({ diets: needs.diets, allergies: needs.allergies.trim(), updated_at: new Date().toISOString() });
  if (error) throw error;
}

/** Everyone's days and food needs in a plan, for the Organizer (ORG-07 #3). */
export async function loadGroupNeeds(planId: string) {
  const { data: days, error } = await supabase
    .from('plan_days')
    .select('user_id, arrive_on, leave_on')
    .eq('plan_id', planId);
  if (error) throw error;
  const ids = days.map((d) => d.user_id);
  const { data: members } = await supabase
    .from('plan_members')
    .select('user_id')
    .eq('plan_id', planId)
    .eq('status', 'accepted');
  const memberIds = [...new Set([...ids, ...(members ?? []).map((m) => m.user_id)])];
  const { data: needs, error: needsError } = memberIds.length
    ? await supabase.from('food_needs').select('user_id, diets, allergies').in('user_id', memberIds)
    : { data: [], error: null };
  if (needsError) throw needsError;
  const byUser = new Map<string, { days: TripDates | null; needs: Needs | null }>();
  for (const d of days) byUser.set(d.user_id, { days: { arrive: d.arrive_on, leave: d.leave_on }, needs: null });
  for (const n of needs ?? []) {
    const entry = byUser.get(n.user_id) ?? { days: null, needs: null };
    entry.needs = { diets: n.diets, allergies: n.allergies };
    byUser.set(n.user_id, entry);
  }
  return byUser;
}

/** My days for one plan. Returns null when I have not set them (I am there every day). */
export async function getMyDays(planId: string, me: string) {
  const { data, error } = await supabase
    .from('plan_days')
    .select('arrive_on, leave_on')
    .eq('plan_id', planId)
    .eq('user_id', me)
    .maybeSingle();
  if (error) throw error;
  const days: TripDates | null = data ? { arrive: data.arrive_on, leave: data.leave_on } : null;
  needsStore.set((s) => {
    const dates = { ...s.dates };
    if (days) dates[planId] = days;
    else delete dates[planId];
    return { ...s, dates };
  });
  return days;
}

export async function saveMyDays(planId: string, days: TripDates) {
  needsStore.set((s) => ({ ...s, dates: { ...s.dates, [planId]: days } }));
  const { error } = await supabase
    .from('plan_days')
    .upsert({ plan_id: planId, arrive_on: days.arrive, leave_on: days.leave });
  if (error) throw error;
}

// Changes and "Still in?" --------------------------------------------------------

type ChangeRow = {
  id: string;
  kind: ChangeKind;
  before_text: string;
  after_text: string;
  note: string;
  big: boolean;
  created_at: string;
  plan_change_answers: { user_id: string; answer: 'in' | 'out' }[];
};

export async function loadChanges(planId: string) {
  const { data, error } = await supabase
    .from('plan_changes')
    .select('id, kind, before_text, after_text, note, big, created_at, plan_change_answers (user_id, answer)')
    .eq('plan_id', planId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  const changes: PlanChange[] = (data as ChangeRow[]).map((c) => ({
    id: c.id,
    kind: c.kind,
    before: c.before_text,
    after: c.after_text,
    note: c.note,
    big: c.big,
    at: c.created_at,
    answers: Object.fromEntries(c.plan_change_answers.map((a) => [a.user_id, a.answer])),
  }));
  extrasStore.set((s) => ({
    ...s,
    plans: { ...s.plans, [planId]: { ...s.plans[planId], changes } },
  }));
}

export async function shareChange(
  planId: string,
  change: { kind: ChangeKind; before: string; after: string; note: string; big: boolean },
) {
  const { error } = await supabase.from('plan_changes').insert({
    plan_id: planId,
    kind: change.kind,
    before_text: change.before,
    after_text: change.after,
    note: change.note,
    big: change.big,
  });
  if (error) throw error;
  await loadChanges(planId);
}

export async function answerStillIn(planId: string, changeId: string, answer: 'in' | 'out') {
  const { error } = await supabase
    .from('plan_change_answers')
    .upsert({ change_id: changeId, answer, answered_at: new Date().toISOString() });
  if (error) throw error;
  await loadChanges(planId);
}

/** Keeps the plan's costs and changes up to date while the screen is open. */
export function usePlanData(planId: string) {
  useFocusEffect(
    useCallback(() => {
      if (!planId) return;
      const refresh = () => {
        loadCosts(planId).catch(() => {});
        loadChanges(planId).catch(() => {});
      };
      refresh();
      const channel = supabase
        .channel(`plan-data-${planId}-${Math.random().toString(36).slice(2, 8)}`)
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'plan_costs', filter: `plan_id=eq.${planId}` },
          refresh,
        )
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'plan_changes', filter: `plan_id=eq.${planId}` },
          refresh,
        )
        .on('postgres_changes', { event: '*', schema: 'public', table: 'plan_change_answers' }, refresh)
        .subscribe();
      return () => {
        supabase.removeChannel(channel);
      };
    }, [planId]),
  );
}

// Rating a place and private reports (ORG-23) ------------------------------------

export async function loadMyRating(planId: string) {
  const [rating, reports] = await Promise.all([
    supabase.from('place_ratings').select('place, score, review, rated_at').eq('plan_id', planId).maybeSingle(),
    supabase.from('place_reports').select('place, text, created_at').eq('plan_id', planId).order('created_at'),
  ]);
  if (rating.error) throw rating.error;
  if (reports.error) throw reports.error;
  tripStore.set((s) => {
    const ratings = { ...s.ratings };
    if (rating.data)
      ratings[planId] = {
        score: rating.data.score as Rating['score'],
        place: rating.data.place,
        review: rating.data.review,
        at: rating.data.rated_at,
      };
    else delete ratings[planId];
    return {
      ...s,
      ratings,
      reports: {
        ...s.reports,
        [planId]: reports.data.map((r) => ({ place: r.place, text: r.text, at: r.created_at })),
      },
    };
  });
}

export async function saveRating(planId: string, rating: { place: string; score: Rating['score']; review: string }) {
  const { error } = await supabase.from('place_ratings').upsert({
    plan_id: planId,
    place: rating.place,
    score: rating.score,
    review: rating.review,
    rated_at: new Date().toISOString(),
  });
  if (error) throw error;
  await loadMyRating(planId);
}

export async function sendReport(planId: string, place: string, text: string) {
  const { error } = await supabase.from('place_reports').insert({ plan_id: planId, place, text });
  if (error) throw error;
  await loadMyRating(planId);
}
