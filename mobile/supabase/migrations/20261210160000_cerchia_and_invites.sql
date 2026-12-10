-- Ci sto: the Cerchia and plan invitations.
--
-- Decisions (Max, 10 December 2026):
-- * The Cerchia is mutual. One person sends a request, the other accepts.
--   Then each is in the other's Cerchia.
-- * People join a Cerchia from a plan, by searching a name, or with a personal code.
--   Opening someone's code means they shared it, so it connects at once.
--
-- Stories (deliverables/synthesis/synthesis.md):
-- STU-02 #2 and STU-07 #1, #3: people from my Cerchia first on a plan.
-- ORG-14: invite friends from my Cerchia, see "In", "Not going" and
-- "No answer yet", and remind.

-- 1. Cerchia ------------------------------------------------------------------------

create table public.cerchia_links (
  requester_id  uuid not null references public.profiles (id) on delete cascade,
  addressee_id  uuid not null references public.profiles (id) on delete cascade,
  status        text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at    timestamptz not null default now(),
  accepted_at   timestamptz,
  primary key (requester_id, addressee_id),
  check (requester_id <> addressee_id)
);

-- One link per pair, whoever asked first.
create unique index cerchia_links_pair_idx
  on public.cerchia_links (least(requester_id, addressee_id), greatest(requester_id, addressee_id));
create index cerchia_links_addressee_idx on public.cerchia_links (addressee_id);

create function public.set_cerchia_accepted_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.status = 'accepted' and old.status is distinct from 'accepted' then
    new.accepted_at := now();
  end if;
  return new;
end;
$$;

create trigger cerchia_links_set_accepted_at
  before update of status on public.cerchia_links
  for each row execute function public.set_cerchia_accepted_at();

create function public.in_cerchia(a uuid, b uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.cerchia_links
    where status = 'accepted'
      and ((requester_id = a and addressee_id = b) or (requester_id = b and addressee_id = a))
  );
$$;

revoke execute on function public.in_cerchia(uuid, uuid) from public, anon;
grant execute on function public.in_cerchia(uuid, uuid) to authenticated;

alter table public.cerchia_links enable row level security;

create policy "See links I am part of"
  on public.cerchia_links for select to authenticated
  using ((select auth.uid()) in (requester_id, addressee_id));

create policy "Send a Cerchia request"
  on public.cerchia_links for insert to authenticated
  with check (requester_id = (select auth.uid()) and status = 'pending');

create policy "Accept a request sent to me"
  on public.cerchia_links for update to authenticated
  using (addressee_id = (select auth.uid()))
  with check (addressee_id = (select auth.uid()) and status = 'accepted');

create policy "Decline, cancel or remove"
  on public.cerchia_links for delete to authenticated
  using ((select auth.uid()) in (requester_id, addressee_id));

-- If the other person already sent me a request, sending one back accepts it.
create function public.cerchia_request(other uuid)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := auth.uid();
  existing public.cerchia_links;
begin
  if me is null or other is null or other = me then
    raise exception 'Not allowed.' using errcode = 'P0001';
  end if;

  select * into existing from public.cerchia_links
  where (requester_id = me and addressee_id = other)
     or (requester_id = other and addressee_id = me);

  if found then
    if existing.status = 'pending' and existing.addressee_id = me then
      update public.cerchia_links set status = 'accepted'
      where requester_id = other and addressee_id = me;
      return 'accepted';
    end if;
    return existing.status;
  end if;

  insert into public.cerchia_links (requester_id, addressee_id) values (me, other);
  return 'pending';
end;
$$;

revoke execute on function public.cerchia_request(uuid) from public, anon;
grant execute on function public.cerchia_request(uuid) to authenticated;

-- 2. Personal codes ---------------------------------------------------------------------

create function public.new_invite_code()
returns text
language sql
volatile
set search_path = ''
as $$
  -- 8 characters without 0, O, 1, I or L, so they are easy to read aloud.
  select string_agg(substr('23456789ABCDEFGHJKMNPQRSTUVWXYZ', 1 + floor(random() * 31)::int, 1), '')
  from generate_series(1, 8);
$$;

alter table public.profiles
  add column invite_code text unique default public.new_invite_code();

update public.profiles set invite_code = public.new_invite_code() where invite_code is null;
alter table public.profiles alter column invite_code set not null;

-- Profiles stay readable by signed-in users, but the code is private to its owner.
revoke select on public.profiles from authenticated;
grant select (id, full_name, university, interests, avatar_url, created_at, updated_at)
  on public.profiles to authenticated;

create function public.my_invite_code()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select invite_code from public.profiles where id = auth.uid();
$$;

create function public.cerchia_add_by_code(code text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := auth.uid();
  other uuid;
begin
  select id into other from public.profiles where invite_code = upper(trim(code));
  if other is null then
    raise exception 'This code does not exist.' using errcode = 'P0001';
  end if;
  if other = me then
    raise exception 'This is your own code.' using errcode = 'P0001';
  end if;

  insert into public.cerchia_links (requester_id, addressee_id, status)
  values (me, other, 'accepted')
  on conflict do nothing;

  update public.cerchia_links set status = 'accepted'
  where status = 'pending'
    and ((requester_id = me and addressee_id = other) or (requester_id = other and addressee_id = me));

  return other;
end;
$$;

revoke execute on function public.my_invite_code() from public, anon;
revoke execute on function public.cerchia_add_by_code(text) from public, anon;
grant execute on function public.my_invite_code() to authenticated;
grant execute on function public.cerchia_add_by_code(text) to authenticated;

-- 3. Plan invitations ------------------------------------------------------------------------

create table public.plan_invites (
  plan_id      uuid not null references public.plans (id) on delete cascade,
  user_id      uuid not null references public.profiles (id) on delete cascade,
  invited_by   uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  response     text not null default 'pending' check (response in ('pending', 'declined')),
  reminded_at  timestamptz,
  created_at   timestamptz not null default now(),
  primary key (plan_id, user_id)
);

create index plan_invites_user_idx on public.plan_invites (user_id);

alter table public.plan_invites enable row level security;

create policy "See invitations to me or for my plans"
  on public.plan_invites for select to authenticated
  using (user_id = (select auth.uid()) or public.is_plan_organizer(plan_id));

create policy "Organizer invites people from their Cerchia to a published plan"
  on public.plan_invites for insert to authenticated
  with check (
    invited_by = (select auth.uid())
    and public.is_plan_organizer(plan_id)
    and public.is_plan_open(plan_id)
    and public.in_cerchia((select auth.uid()), user_id)
    and response = 'pending'
  );

create policy "Organizer reminds, invitee answers"
  on public.plan_invites for update to authenticated
  using (public.is_plan_organizer(plan_id) or user_id = (select auth.uid()))
  with check (public.is_plan_organizer(plan_id) or user_id = (select auth.uid()));

create policy "Organizer cancels an invitation"
  on public.plan_invites for delete to authenticated
  using (public.is_plan_organizer(plan_id));

-- Only the Organizer sets reminded_at. Only the invitee sets the response.
create function public.guard_plan_invite_update()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.plan_id <> old.plan_id or new.user_id <> old.user_id or new.invited_by <> old.invited_by then
    raise exception 'Not allowed.' using errcode = 'P0001';
  end if;
  if new.response is distinct from old.response and new.user_id <> auth.uid() then
    raise exception 'Only the invited person can answer.' using errcode = 'P0001';
  end if;
  if new.reminded_at is distinct from old.reminded_at and not public.is_plan_organizer(new.plan_id) then
    raise exception 'Only the Organizer can send a reminder.' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create trigger plan_invites_guard_update
  before update on public.plan_invites
  for each row execute function public.guard_plan_invite_update();

-- 4. Invited people are in at once when they say "Ci sto" ---------------------------------

create function public.is_invited(p_plan_id uuid, p_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.plan_invites where plan_id = p_plan_id and user_id = p_user_id
  );
$$;

revoke execute on function public.is_invited(uuid, uuid) from public, anon;
grant execute on function public.is_invited(uuid, uuid) to authenticated;

create function public.accept_invited_member()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.status = 'requested' and public.is_invited(new.plan_id, new.user_id) then
    new.status := 'accepted';
    update public.plan_invites set response = 'pending'
    where plan_id = new.plan_id and user_id = new.user_id;
  end if;
  return new;
end;
$$;

-- Runs before plan_members_check_capacity (triggers run in name order).
create trigger plan_members_accept_invited
  before insert on public.plan_members
  for each row execute function public.accept_invited_member();

drop policy "Say Ci sto to a published plan" on public.plan_members;

create policy "Say Ci sto to a published plan"
  on public.plan_members for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and public.is_plan_open(plan_id)
    and not public.is_plan_organizer(plan_id)
    and (
      status = 'requested'
      or (status = 'accepted' and public.is_invited(plan_id, user_id))
    )
  );
