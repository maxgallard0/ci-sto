import { supabase } from '@/lib/supabase';

export type Person = {
  id: string;
  full_name: string | null;
  university: string | null;
  avatar_url: string | null;
};

export type CerchiaState = {
  members: Person[];
  incoming: Person[];
  outgoing: Person[];
};

/** Relation of the signed-in user to another person. */
export type Relation = 'none' | 'sent' | 'received' | 'cerchia';

const PERSON = 'id, full_name, university, avatar_url';

export async function loadCerchia(me: string): Promise<CerchiaState> {
  const { data: links, error } = await supabase.from('cerchia_links').select('requester_id, addressee_id, status');
  if (error) throw error;

  const ids = [...new Set((links ?? []).map((l) => (l.requester_id === me ? l.addressee_id : l.requester_id)))];
  const people = new Map<string, Person>();
  if (ids.length) {
    const { data, error: peopleError } = await supabase.from('profiles').select(PERSON).in('id', ids);
    if (peopleError) throw peopleError;
    for (const p of data ?? []) people.set(p.id, p);
  }

  const state: CerchiaState = { members: [], incoming: [], outgoing: [] };
  for (const link of links ?? []) {
    const otherId = link.requester_id === me ? link.addressee_id : link.requester_id;
    const person = people.get(otherId) ?? {
      id: otherId,
      full_name: null,
      university: null,
      avatar_url: null,
    };
    if (link.status === 'accepted') state.members.push(person);
    else if (link.addressee_id === me) state.incoming.push(person);
    else state.outgoing.push(person);
  }
  const byName = (a: Person, b: Person) => (a.full_name ?? '').localeCompare(b.full_name ?? '');
  state.members.sort(byName);
  return state;
}

export function relationTo(state: CerchiaState | null, id: string): Relation {
  if (!state) return 'none';
  if (state.members.some((p) => p.id === id)) return 'cerchia';
  if (state.incoming.some((p) => p.id === id)) return 'received';
  if (state.outgoing.some((p) => p.id === id)) return 'sent';
  return 'none';
}

export async function searchStudents(query: string, me: string) {
  const text = query.trim().replace(/[%_,()]/g, ' ');
  if (text.length < 2) return [];
  const { data, error } = await supabase
    .from('profiles')
    .select(PERSON)
    .ilike('full_name', `%${text}%`)
    .neq('id', me)
    .order('full_name')
    .limit(20);
  if (error) throw error;
  return (data ?? []) as Person[];
}

/** Sends a request. If the other person already asked me, this accepts it. */
export async function requestCerchia(other: string) {
  const { data, error } = await supabase.rpc('cerchia_request', { other });
  if (error) throw error;
  return data as 'pending' | 'accepted';
}

export async function acceptCerchia(other: string, me: string) {
  const { error } = await supabase
    .from('cerchia_links')
    .update({ status: 'accepted' })
    .eq('requester_id', other)
    .eq('addressee_id', me);
  if (error) throw error;
}

/** Declines, cancels or removes, whoever asked first. */
export async function removeCerchia(other: string, me: string) {
  const { error } = await supabase
    .from('cerchia_links')
    .delete()
    .or(`and(requester_id.eq.${me},addressee_id.eq.${other}),and(requester_id.eq.${other},addressee_id.eq.${me})`);
  if (error) throw error;
}

export async function myInviteCode() {
  const { data, error } = await supabase.rpc('my_invite_code');
  if (error) throw error;
  return data as string;
}

export async function addByCode(code: string) {
  const { data, error } = await supabase.rpc('cerchia_add_by_code', { code });
  if (error) throw error;
  return data as string;
}

export type TripPeople = {
  planId: string;
  title: string;
  city: string;
  endsOn: string;
  /** STU-24: people not in my Cerchia yet. */
  people: Person[];
  /** STU-25: everyone I was on the trip with. */
  everyone: Person[];
};

/**
 * STU-24: people I was on an ended plan with, who are not in my Cerchia
 * and have no open request with me. Newest plans first.
 */
export async function peopleFromEndedPlans(me: string, state: CerchiaState): Promise<TripPeople[]> {
  const todayIso = new Date().toISOString().slice(0, 10);
  const [joined, organized] = await Promise.all([
    supabase.from('plan_members').select('plan_id').eq('user_id', me).eq('status', 'accepted'),
    supabase.from('plans').select('id').eq('organizer_id', me).eq('status', 'published'),
  ]);
  if (joined.error) throw joined.error;
  if (organized.error) throw organized.error;
  const ids = [
    ...new Set([
      ...(joined.data ?? []).map((r) => r.plan_id as string),
      ...(organized.data ?? []).map((r) => r.id as string),
    ]),
  ];
  if (!ids.length) return [];

  const { data: plans, error } = await supabase
    .from('plans')
    .select('id, title, city, ends_on, organizer_id')
    .in('id', ids)
    .lt('ends_on', todayIso)
    .order('ends_on', { ascending: false })
    .limit(5);
  if (error) throw error;
  if (!plans?.length) return [];

  const { data: members, error: membersError } = await supabase
    .from('plan_members')
    .select('plan_id, user_id')
    .in(
      'plan_id',
      plans.map((p) => p.id),
    )
    .eq('status', 'accepted');
  if (membersError) throw membersError;

  const known = new Set([me, ...[...state.members, ...state.incoming, ...state.outgoing].map((p) => p.id)]);
  const byPlan = new Map<string, string[]>();
  for (const plan of plans) byPlan.set(plan.id, [plan.organizer_id]);
  for (const m of members ?? []) byPlan.get(m.plan_id)?.push(m.user_id);

  const allIds = [...new Set([...byPlan.values()].flat())].filter((id) => id !== me);
  if (!allIds.length) return [];
  const { data: profiles, error: profilesError } = await supabase.from('profiles').select(PERSON).in('id', allIds);
  if (profilesError) throw profilesError;
  const people = new Map((profiles ?? []).map((p) => [p.id as string, p as Person]));

  const seen = new Set<string>();
  const result: TripPeople[] = [];
  for (const plan of plans) {
    const everyone = [...new Set(byPlan.get(plan.id) ?? [])]
      .filter((id) => id !== me && people.has(id))
      .map((id) => people.get(id)!);
    const list = everyone.filter((p) => !known.has(p.id) && !seen.has(p.id));
    list.forEach((p) => seen.add(p.id));
    if (everyone.length) {
      result.push({
        planId: plan.id,
        title: plan.title,
        city: plan.city,
        endsOn: plan.ends_on,
        people: list,
        everyone,
      });
    }
  }
  return result;
}
