import { supabase } from '@/lib/supabase';

/** Interests a Student can pick on their profile. They can also write their own. */
export const INTERESTS = [
  'Hiking',
  'Skiing',
  'Museums',
  'Art',
  'Architecture',
  'Food',
  'Nightlife',
  'Music',
  'Photography',
  'Sport',
  'Nature',
  'History',
  'Cinema',
  'Languages',
  'Beach',
  'Design',
] as const;

export const MAX_INTERESTS = 10;

export async function saveMyInterests(userId: string, interests: string[]) {
  const { error } = await supabase.from('profiles').update({ interests }).eq('id', userId);
  if (error) throw error;
}

export async function getMyInterests(userId: string) {
  const { data, error } = await supabase.from('profiles').select('interests').eq('id', userId).single();
  if (error) throw error;
  return (data?.interests ?? []) as string[];
}

/** Interests two people share, compared without case. */
export function shared(mine: string[], theirs: string[] | null | undefined) {
  const set = new Set(mine.map((i) => i.toLowerCase()));
  return (theirs ?? []).filter((i) => set.has(i.toLowerCase()));
}

/** "Hiking", "Hiking and museums", "Hiking, museums and art". */
export function joinWords(words: string[]) {
  const w = words.map((x, i) => (i === 0 ? x : x.toLowerCase()));
  if (w.length <= 1) return w.join('');
  return `${w.slice(0, -1).join(', ')} and ${w[w.length - 1]}`;
}

/** Most common interests first, with how many people have each one. */
export function countInterests(lists: (string[] | null | undefined)[]) {
  const counts = new Map<string, { label: string; count: number }>();
  for (const list of lists) {
    for (const interest of new Set((list ?? []).map((i) => i.trim()).filter(Boolean))) {
      const key = interest.toLowerCase();
      const prev = counts.get(key);
      counts.set(key, { label: prev?.label ?? interest, count: (prev?.count ?? 0) + 1 });
    }
  }
  return [...counts.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

/**
 * STU-04 #1: for each plan, the interests the people who joined share with me.
 * Returns plan id -> shared interests, most common first.
 */
export async function sharedInterestsByPlan(planIds: string[], mine: string[], me: string) {
  const result = new Map<string, string[]>();
  if (!planIds.length || !mine.length) return result;
  const { data, error } = await supabase
    .from('plan_members')
    .select('plan_id, user_id, profile:profiles(interests)')
    .in('plan_id', planIds)
    .eq('status', 'accepted')
    .neq('user_id', me);
  if (error) throw error;
  const byPlan = new Map<string, string[][]>();
  for (const row of (data ?? []) as unknown as { plan_id: string; profile: { interests: string[] } | null }[]) {
    byPlan.set(row.plan_id, [...(byPlan.get(row.plan_id) ?? []), shared(mine, row.profile?.interests)]);
  }
  for (const [planId, lists] of byPlan) {
    const top = countInterests(lists).map((c) => c.label);
    if (top.length) result.set(planId, top);
  }
  return result;
}
