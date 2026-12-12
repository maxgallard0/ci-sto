import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';

import { supabase } from '@/lib/supabase';
import { groupStore, type Poll, type PollKind } from '@/preview/group';

/**
 * Polls, activity votes, the anonymous budget (ORG-03) and the pinned
 * ice-breaker, saved in Supabase. The screens read them from groupStore,
 * which this file fills and keeps up to date.
 */

type PollRow = {
  id: string;
  plan_id: string;
  kind: PollKind;
  question: string;
  allow_skip: boolean;
  deadline: string | null;
  max_picks: number;
  reminded_at: string | null;
  closed_at: string | null;
  chosen_id: string | null;
  created_by: string;
  created_at: string;
  plan_poll_options: { id: string; label: string; added_by: string; created_at: string }[];
  plan_poll_votes: { user_id: string; picks: string[]; skipped: boolean }[];
};

const POLL_FIELDS =
  'id, plan_id, kind, question, allow_skip, deadline, max_picks, reminded_at, closed_at, chosen_id, created_by, created_at, plan_poll_options (id, label, added_by, created_at), plan_poll_votes (user_id, picks, skipped)';

async function toPoll(row: PollRow): Promise<Poll> {
  const votes: Poll['votes'] = {};
  for (const v of row.plan_poll_votes) votes[v.user_id] = v.skipped ? 'skip' : v.picks;
  const budgets: Poll['budgets'] = {};
  let myBudget: number | null = null;
  if (row.kind === 'budget') {
    const { data, error } = await supabase.rpc('poll_budgets', { p_poll_id: row.id });
    if (error) throw error;
    // Without names: every answer under a number. My own answer is also in myBudget.
    (data as { amount_cents: number; mine: boolean }[]).forEach((b, i) => {
      budgets[`answer-${i}`] = b.amount_cents;
      if (b.mine) myBudget = b.amount_cents;
    });
  }
  return {
    id: row.id,
    planId: row.plan_id,
    kind: row.kind,
    question: row.question,
    options: [...row.plan_poll_options]
      .sort((a, b) => a.created_at.localeCompare(b.created_at))
      .map((o) => ({ id: o.id, label: o.label, by: o.added_by })),
    allowSkip: row.allow_skip,
    deadline: row.deadline,
    maxPicks: row.max_picks,
    votes,
    budgets,
    myBudget,
    reminded: row.reminded_at,
    closedAt: row.closed_at,
    chosenId: row.chosen_id,
    createdBy: row.created_by,
    createdAt: row.created_at,
  };
}

/** Loads the plan's polls and ice-breaker into groupStore. */
export async function loadGroup(planId: string) {
  const [polls, plan] = await Promise.all([
    supabase.from('plan_polls').select(POLL_FIELDS).eq('plan_id', planId).order('created_at', { ascending: false }),
    supabase.from('plans').select('icebreaker').eq('id', planId).maybeSingle(),
  ]);
  if (polls.error) throw polls.error;
  const list = await Promise.all((polls.data as unknown as PollRow[]).map(toPoll));
  groupStore.set((s) => {
    const icebreakers = { ...s.icebreakers };
    const text = plan.data?.icebreaker;
    if (text) icebreakers[planId] = text;
    else delete icebreakers[planId];
    return { polls: [...list, ...s.polls.filter((p) => p.planId !== planId)], icebreakers };
  });
}

/** Keeps the plan's polls up to date while the screen is open. */
export function usePlanGroup(planId: string) {
  useFocusEffect(
    useCallback(() => {
      if (!planId) return;
      const refresh = () => {
        loadGroup(planId).catch(() => {});
      };
      refresh();
      const channel = supabase
        .channel(`plan-group-${planId}-${Math.random().toString(36).slice(2, 8)}`)
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'plan_polls', filter: `plan_id=eq.${planId}` },
          refresh,
        )
        .on('postgres_changes', { event: '*', schema: 'public', table: 'plan_poll_options' }, refresh)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'plan_poll_votes' }, refresh)
        .subscribe();
      return () => {
        supabase.removeChannel(channel);
      };
    }, [planId]),
  );
}

export async function createPoll(input: {
  planId: string;
  kind: PollKind;
  question: string;
  options: { id: string; label: string }[];
  allowSkip: boolean;
  deadline: string | null;
  maxPicks: number;
}) {
  const { data, error } = await supabase
    .from('plan_polls')
    .insert({
      plan_id: input.planId,
      kind: input.kind,
      question: input.question,
      allow_skip: input.allowSkip,
      deadline: input.deadline,
      max_picks: input.maxPicks,
    })
    .select('id')
    .single();
  if (error) throw error;
  if (input.options.length) {
    const { error: optionsError } = await supabase
      .from('plan_poll_options')
      .insert(input.options.map((o) => ({ id: o.id, poll_id: data.id, label: o.label })));
    if (optionsError) {
      await supabase.from('plan_polls').delete().eq('id', data.id);
      throw optionsError;
    }
  }
  await loadGroup(input.planId);
  return data.id as string;
}

/** My vote: the options I pick, 'skip', or [] to take my vote back. */
export async function saveVote(poll: Poll, vote: string[] | 'skip') {
  const { error } =
    vote !== 'skip' && vote.length === 0
      ? // Row level security only lets me delete my own vote.
        await supabase.from('plan_poll_votes').delete().eq('poll_id', poll.id)
      : await supabase.from('plan_poll_votes').upsert({
          poll_id: poll.id,
          picks: vote === 'skip' ? [] : vote,
          skipped: vote === 'skip',
          updated_at: new Date().toISOString(),
        });
  if (error) throw error;
  await loadGroup(poll.planId);
}

export async function addOption(poll: Poll, id: string, label: string) {
  const { error } = await supabase.from('plan_poll_options').insert({ id, poll_id: poll.id, label });
  if (error) throw error;
  await loadGroup(poll.planId);
}

export async function saveBudget(poll: Poll, cents: number) {
  const { error } = await supabase.rpc('save_budget', { p_poll_id: poll.id, p_amount_cents: cents });
  if (error) throw error;
  await loadGroup(poll.planId);
}

export async function updatePoll(poll: Poll, change: { closed_at?: string; chosen_id?: string; reminded_at?: string }) {
  const { error } = await supabase.from('plan_polls').update(change).eq('id', poll.id);
  if (error) throw error;
  await loadGroup(poll.planId);
}

export async function saveIcebreaker(planId: string, text: string | null) {
  const { error } = await supabase.from('plans').update({ icebreaker: text }).eq('id', planId);
  if (error) throw error;
  await loadGroup(planId);
}
