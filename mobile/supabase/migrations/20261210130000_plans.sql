-- Ci sto: plans, their program and who joins.
--
-- Stories (deliverables/synthesis/synthesis.md):
-- STU-02 #1 filter plans by city, STU-07 who is going, STU-08 program,
-- STU-09 dates, price and "Request sent", STU-10 full price,
-- ORG-02 #1 and #3 program with a day, and the Defined Organizer flow:
-- create a plan, publish it and manage it.
--
-- "Ci sto" sends a request. The Organizer accepts or declines it.
-- Only accepted people show as going.

-- 1. Plans ---------------------------------------------------------------------

create table public.plans (
  id              uuid primary key default gen_random_uuid(),
  organizer_id    uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  kind            text not null default 'trip' check (kind in ('trip', 'event')),
  title           text not null check (char_length(title) between 3 and 80),
  city            text not null check (char_length(city) between 2 and 60),
  description     text check (char_length(description) <= 2000),
  starts_on       date not null,
  ends_on         date not null,
  -- Null means "Price to be confirmed" (STU-10 #3).
  price_cents     integer check (price_cents >= 0),
  currency        text not null default 'EUR' check (currency = 'EUR'),
  price_includes  text[] not null default '{}',
  price_excludes  text[] not null default '{}',
  capacity        integer check (capacity > 0),
  status          text not null default 'draft' check (status in ('draft', 'published', 'cancelled')),
  published_at    timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  check (ends_on >= starts_on)
);

create index plans_published_idx on public.plans (starts_on) where status = 'published';
create index plans_organizer_idx on public.plans (organizer_id);

create trigger plans_set_updated_at
  before update on public.plans
  for each row execute function public.set_updated_at();

create function public.set_published_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.status = 'published' and old.status is distinct from 'published' then
    new.published_at := now();
  end if;
  return new;
end;
$$;

create trigger plans_set_published_at
  before insert or update of status on public.plans
  for each row execute function public.set_published_at();

-- 2. Program ---------------------------------------------------------------------

create table public.plan_activities (
  id          uuid primary key default gen_random_uuid(),
  plan_id     uuid not null references public.plans (id) on delete cascade,
  day         date not null,          -- ORG-02 #3: the day is required.
  starts_at   time,
  title       text not null check (char_length(title) between 2 and 80),
  place       text check (char_length(place) <= 120),
  created_at  timestamptz not null default now()
);

create index plan_activities_plan_idx on public.plan_activities (plan_id, day, starts_at);

-- 3. Members -------------------------------------------------------------------------

create table public.plan_members (
  plan_id     uuid not null references public.plans (id) on delete cascade,
  user_id     uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  status      text not null default 'requested' check (status in ('requested', 'accepted', 'declined')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  primary key (plan_id, user_id)
);

create index plan_members_user_idx on public.plan_members (user_id);

create trigger plan_members_set_updated_at
  before update on public.plan_members
  for each row execute function public.set_updated_at();

-- Helpers for policies. Security definer avoids policy recursion between tables.

create function public.is_plan_organizer(p_plan_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.plans
    where id = p_plan_id and organizer_id = (select auth.uid())
  );
$$;

create function public.is_plan_visible(p_plan_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.plans
    where id = p_plan_id
      and (status = 'published' or organizer_id = (select auth.uid()))
  );
$$;

create function public.is_plan_open(p_plan_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.plans
    where id = p_plan_id and status = 'published'
  );
$$;

revoke execute on function public.is_plan_organizer(uuid) from public, anon;
revoke execute on function public.is_plan_visible(uuid) from public, anon;
revoke execute on function public.is_plan_open(uuid) from public, anon;
grant execute on function public.is_plan_organizer(uuid) to authenticated;
grant execute on function public.is_plan_visible(uuid) to authenticated;
grant execute on function public.is_plan_open(uuid) to authenticated;

-- Capacity: the Organizer cannot accept more people than the plan has places.
create function public.check_plan_capacity()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  cap integer;
  going integer;
begin
  if new.status <> 'accepted' or (tg_op = 'UPDATE' and old.status = 'accepted') then
    return new;
  end if;

  select capacity into cap from public.plans where id = new.plan_id for update;
  if cap is null then
    return new;
  end if;

  select count(*) into going
  from public.plan_members
  where plan_id = new.plan_id and status = 'accepted';

  if going >= cap then
    raise exception 'This plan is full.' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create trigger plan_members_check_capacity
  before insert or update of status on public.plan_members
  for each row execute function public.check_plan_capacity();

-- 4. Row Level Security ---------------------------------------------------------------

alter table public.plans enable row level security;
alter table public.plan_activities enable row level security;
alter table public.plan_members enable row level security;

-- Plans
create policy "Read published plans and my own"
  on public.plans for select to authenticated
  using (status = 'published' or organizer_id = (select auth.uid()));

create policy "Create my own plans"
  on public.plans for insert to authenticated
  with check (organizer_id = (select auth.uid()));

create policy "Change my own plans"
  on public.plans for update to authenticated
  using (organizer_id = (select auth.uid()))
  with check (organizer_id = (select auth.uid()));

create policy "Delete my own drafts"
  on public.plans for delete to authenticated
  using (organizer_id = (select auth.uid()) and status = 'draft');

-- Program
create policy "Read the program of plans I can see"
  on public.plan_activities for select to authenticated
  using (public.is_plan_visible(plan_id));

create policy "Organizer adds activities"
  on public.plan_activities for insert to authenticated
  with check (public.is_plan_organizer(plan_id));

create policy "Organizer changes activities"
  on public.plan_activities for update to authenticated
  using (public.is_plan_organizer(plan_id))
  with check (public.is_plan_organizer(plan_id));

create policy "Organizer deletes activities"
  on public.plan_activities for delete to authenticated
  using (public.is_plan_organizer(plan_id));

-- Members
create policy "Read my requests, my plans' requests and who is going"
  on public.plan_members for select to authenticated
  using (
    user_id = (select auth.uid())
    or public.is_plan_organizer(plan_id)
    or (status = 'accepted' and public.is_plan_open(plan_id))
  );

create policy "Say Ci sto to a published plan"
  on public.plan_members for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and status = 'requested'
    and public.is_plan_open(plan_id)
    and not public.is_plan_organizer(plan_id)
  );

create policy "Organizer accepts or declines"
  on public.plan_members for update to authenticated
  using (public.is_plan_organizer(plan_id))
  with check (public.is_plan_organizer(plan_id) and status in ('accepted', 'declined'));

create policy "Cancel my request or leave"
  on public.plan_members for delete to authenticated
  using (user_id = (select auth.uid()));

-- 5. Feed view -------------------------------------------------------------------------

create view public.plan_cards
with (security_invoker = true)
as
select
  p.id,
  p.kind,
  p.title,
  p.city,
  p.starts_on,
  p.ends_on,
  p.price_cents,
  p.currency,
  p.capacity,
  p.status,
  p.organizer_id,
  pr.full_name as organizer_name,
  (select count(*) from public.plan_members m
    where m.plan_id = p.id and m.status = 'accepted')::int as going_count
from public.plans p
left join public.profiles pr on pr.id = p.organizer_id;

grant select on public.plan_cards to authenticated;
