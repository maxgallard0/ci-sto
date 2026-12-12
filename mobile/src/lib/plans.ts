import { supabase } from '@/lib/supabase';
import type { SpendStyle } from '@/preview/plan-extras';

export type PlanStatus = 'draft' | 'published' | 'cancelled';
export type MemberStatus = 'requested' | 'accepted' | 'declined';

export type PlanCard = {
  id: string;
  kind: 'trip' | 'event';
  title: string;
  city: string;
  starts_on: string;
  ends_on: string;
  price_cents: number | null;
  currency: string;
  capacity: number | null;
  status: PlanStatus;
  organizer_id: string;
  organizer_name: string | null;
  going_count: number;
  /** STU-05 */
  languages: string[];
  /** ORG-21 */
  cerchia_only: boolean;
  /** ORG-01 */
  spend_style: SpendStyle | null;
};

export type Plan = Omit<PlanCard, 'organizer_name' | 'going_count'> & {
  description: string | null;
  price_includes: string[];
  price_excludes: string[];
};

export type Activity = {
  id: string;
  plan_id: string;
  day: string;
  starts_at: string | null;
  title: string;
  place: string | null;
};

export type Invite = {
  user_id: string;
  response: 'pending' | 'declined';
  reminded_at: string | null;
  profile: { full_name: string | null; university: string | null; avatar_url: string | null } | null;
};

export type Member = {
  user_id: string;
  status: MemberStatus;
  created_at: string;
  profile: {
    full_name: string | null;
    university: string | null;
    avatar_url: string | null;
    interests: string[] | null;
    this_or_that?: string[] | null;
  } | null;
};

const CARD_FIELDS =
  'id, kind, title, city, starts_on, ends_on, price_cents, currency, capacity, status, organizer_id, organizer_name, going_count, languages, cerchia_only, spend_style';

export async function listPublishedPlans(city?: string) {
  let query = supabase
    .from('plan_cards')
    .select(CARD_FIELDS)
    .eq('status', 'published')
    .gte('ends_on', today())
    .order('starts_on');
  if (city) query = query.eq('city', city);
  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as PlanCard[];
}

export async function listMyOrganizedPlans(userId: string) {
  const { data, error } = await supabase
    .from('plan_cards')
    .select(CARD_FIELDS)
    .eq('organizer_id', userId)
    .order('starts_on');
  if (error) throw error;
  return (data ?? []) as PlanCard[];
}

export async function listMyJoinedPlans(userId: string) {
  const { data: rows, error } = await supabase.from('plan_members').select('plan_id, status').eq('user_id', userId);
  if (error) throw error;
  if (!rows?.length) return [];

  const { data: cards, error: cardsError } = await supabase
    .from('plan_cards')
    .select(CARD_FIELDS)
    .in(
      'id',
      rows.map((row) => row.plan_id),
    )
    .order('starts_on');
  if (cardsError) throw cardsError;

  const statusById = new Map(rows.map((row) => [row.plan_id as string, row.status as MemberStatus]));
  return ((cards ?? []) as PlanCard[]).map((plan) => ({
    plan,
    status: statusById.get(plan.id) ?? 'requested',
  }));
}

export async function getPlan(id: string, me?: string) {
  const [plan, activities, members] = await Promise.all([
    supabase
      .from('plans')
      .select(
        'id, kind, title, city, description, starts_on, ends_on, price_cents, currency, price_includes, price_excludes, capacity, status, organizer_id, languages, cerchia_only, spend_style',
      )
      .eq('id', id)
      .single(),
    supabase
      .from('plan_activities')
      .select('id, plan_id, day, starts_at, title, place')
      .eq('plan_id', id)
      .order('day')
      .order('starts_at', { nullsFirst: true }),
    supabase
      .from('plan_members')
      .select(
        'user_id, status, created_at, profile:profiles(full_name, university, avatar_url, interests, this_or_that)',
      )
      .eq('plan_id', id)
      .order('created_at'),
  ]);
  if (plan.error) throw plan.error;
  if (activities.error) throw activities.error;
  if (members.error) throw members.error;

  const [organizer, invites, links, myProfile] = await Promise.all([
    supabase
      .from('profiles')
      .select('full_name, university, avatar_url, interests, this_or_that')
      .eq('id', plan.data.organizer_id)
      .single(),
    supabase
      .from('plan_invites')
      .select(
        'user_id, response, reminded_at, profile:profiles!plan_invites_user_id_fkey(full_name, university, avatar_url)',
      )
      .eq('plan_id', id)
      .order('created_at'),
    supabase.from('cerchia_links').select('requester_id, addressee_id').eq('status', 'accepted'),
    me
      ? supabase.from('profiles').select('interests, this_or_that').eq('id', me).single()
      : Promise.resolve({ data: null }),
  ]);
  if (invites.error) throw invites.error;
  if (links.error) throw links.error;

  const cerchia = new Set<string>();
  for (const link of links.data ?? []) {
    cerchia.add(link.requester_id);
    cerchia.add(link.addressee_id);
  }

  return {
    plan: plan.data as Plan,
    activities: (activities.data ?? []) as Activity[],
    members: (members.data ?? []) as unknown as Member[],
    organizer: organizer.data,
    invites: (invites.data ?? []) as unknown as Invite[],
    /** Ids of people in my Cerchia (may include my own id). */
    cerchia,
    myInterests: ((myProfile.data as { interests: string[] } | null)?.interests ?? []) as string[],
    /** STU-01 */
    myAnswers: ((myProfile.data as { this_or_that?: string[] } | null)?.this_or_that ?? []) as string[],
  };
}

/** Plans I am invited to and have not joined yet. */
export async function listMyInvites(userId: string) {
  const [{ data: invites, error }, { data: memberships, error: memberError }] = await Promise.all([
    supabase.from('plan_invites').select('plan_id, response, reminded_at').eq('user_id', userId),
    supabase.from('plan_members').select('plan_id').eq('user_id', userId),
  ]);
  if (error) throw error;
  if (memberError) throw memberError;
  const joined = new Set((memberships ?? []).map((m) => m.plan_id));
  const open = (invites ?? []).filter((i) => !joined.has(i.plan_id));
  if (!open.length) return [];

  const { data: cards, error: cardsError } = await supabase
    .from('plan_cards')
    .select(CARD_FIELDS)
    .in(
      'id',
      open.map((i) => i.plan_id),
    )
    .order('starts_on');
  if (cardsError) throw cardsError;
  const byId = new Map(open.map((i) => [i.plan_id as string, i]));
  return ((cards ?? []) as PlanCard[]).map((plan) => ({
    plan,
    response: byId.get(plan.id)!.response as 'pending' | 'declined',
    reminded: Boolean(byId.get(plan.id)!.reminded_at),
  }));
}

// Formatting --------------------------------------------------------------------

export function today() {
  return toIsoDate(new Date());
}

export function toIsoDate(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Parses YYYY-MM-DD as a local date. Returns null if it is not a real date. */
export function parseIsoDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d ? date : null;
}

const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });
const longDayFormat = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

export function formatDateRange(start: string, end: string) {
  const a = parseIsoDate(start);
  const b = parseIsoDate(end);
  if (!a || !b) return '';
  if (start === end) return dayFormat.format(a);
  return `${dayFormat.format(a)} – ${dayFormat.format(b)}`;
}

export function formatDay(value: string) {
  const date = parseIsoDate(value);
  return date ? longDayFormat.format(date) : value;
}

export function formatTime(value: string | null) {
  return value ? value.slice(0, 5) : null;
}

export function formatPrice(cents: number | null) {
  if (cents === null) return 'Price to be confirmed';
  const euros = cents / 100;
  return `€${Number.isInteger(euros) ? euros : euros.toFixed(2)}`;
}

/** Splits a text field into a list: one item per line. */
export function toList(value: string) {
  return value
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);
}
