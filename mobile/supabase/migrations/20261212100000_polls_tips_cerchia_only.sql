-- Phase 4B, block 1. Data that was a preview on one phone is now saved and shared.
-- STU-20, ORG-03, ORG-06, ORG-08, ORG-10, ORG-11: polls, activity votes and the anonymous budget.
-- STU-19 #3, ORG-20 #4: the pinned ice-breaker.
-- STU-15, ORG-15, ORG-16: tips for a city and the plan's places.
-- STU-17: recommendations of a plan by people in my Cerchia.
-- ORG-21: "Cerchia only" plans.

-- ORG-21, ORG-20 ---------------------------------------------------------------

alter table public.plans
  add column cerchia_only boolean not null default false,
  add column icebreaker text check (char_length(icebreaker) <= 200),
  add column tips_asked_at timestamptz;

create or replace view public.plan_cards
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
    where m.plan_id = p.id and m.status = 'accepted')::int as going_count,
  p.languages,
  p.cerchia_only
from public.plans p
left join public.profiles pr on pr.id = p.organizer_id;

grant select on public.plan_cards to authenticated;

-- A "Cerchia only" plan takes requests only from the Organizer's Cerchia and from invited people.
create function public.guard_cerchia_only()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_organizer uuid;
  v_only boolean;
begin
  select organizer_id, cerchia_only into v_organizer, v_only from public.plans where id = new.plan_id;
  if v_only
    and not public.in_cerchia(v_organizer, new.user_id)
    and not public.is_invited(new.plan_id, new.user_id) then
    raise exception 'This plan is only for the Organizer''s Cerchia.' using errcode = '42501';
  end if;
  return new;
end;
$$;

create trigger plan_members_guard_cerchia_only
  before insert on public.plan_members
  for each row execute function public.guard_cerchia_only();

-- Polls --------------------------------------------------------------------------

create table public.plan_polls (
  id          uuid primary key default gen_random_uuid(),
  plan_id     uuid not null references public.plans (id) on delete cascade,
  kind        text not null check (kind in ('choice', 'activities', 'budget')),
  question    text not null check (char_length(question) between 3 and 140),
  allow_skip  boolean not null default false,
  deadline    timestamptz,
  max_picks   int not null default 1 check (max_picks between 1 and 5),
  reminded_at timestamptz,
  closed_at   timestamptz,
  chosen_id   text,
  created_by  uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  created_at  timestamptz not null default now()
);

create index plan_polls_plan_idx on public.plan_polls (plan_id, created_at desc);

create table public.plan_poll_options (
  id         text not null check (char_length(id) between 1 and 40),
  poll_id    uuid not null references public.plan_polls (id) on delete cascade,
  label      text not null check (char_length(label) between 1 and 80),
  added_by   uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (poll_id, id)
);

create table public.plan_poll_votes (
  poll_id    uuid not null references public.plan_polls (id) on delete cascade,
  user_id    uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  picks      text[] not null default '{}',
  skipped    boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (poll_id, user_id),
  check (skipped or cardinality(picks) between 1 and 5)
);

-- ORG-03: budgets are never shown with names. Nobody reads this table directly.
create table public.plan_poll_budgets (
  poll_id      uuid not null references public.plan_polls (id) on delete cascade,
  user_id      uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  amount_cents int not null check (amount_cents > 0 and amount_cents <= 10000000),
  primary key (poll_id, user_id)
);

create function public.poll_plan(p_poll_id uuid)
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select plan_id from public.plan_polls where id = p_poll_id;
$$;

create function public.poll_is_open(p_poll_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.plan_polls
    where id = p_poll_id and closed_at is null and (deadline is null or deadline > now())
  );
$$;

revoke execute on function public.poll_plan(uuid), public.poll_is_open(uuid) from public, anon;
grant execute on function public.poll_plan(uuid), public.poll_is_open(uuid) to authenticated;

alter table public.plan_polls enable row level security;
alter table public.plan_poll_options enable row level security;
alter table public.plan_poll_votes enable row level security;
alter table public.plan_poll_budgets enable row level security;

create policy "The group reads its polls"
  on public.plan_polls for select to authenticated
  using (public.can_chat(plan_id));

create policy "The group posts polls, only the Organizer asks the budget"
  on public.plan_polls for insert to authenticated
  with check (
    created_by = (select auth.uid())
    and public.can_chat(plan_id)
    and (kind <> 'budget' or public.is_plan_organizer(plan_id))
  );

create policy "Who posted it or the Organizer closes, chooses and reminds"
  on public.plan_polls for update to authenticated
  using (created_by = (select auth.uid()) or public.is_plan_organizer(plan_id))
  with check (created_by = (select auth.uid()) or public.is_plan_organizer(plan_id));

create policy "Who posted it or the Organizer deletes it"
  on public.plan_polls for delete to authenticated
  using (created_by = (select auth.uid()) or public.is_plan_organizer(plan_id));

create policy "The group reads the options"
  on public.plan_poll_options for select to authenticated
  using (public.can_chat(public.poll_plan(poll_id)));

create policy "The group adds options while the poll is open"
  on public.plan_poll_options for insert to authenticated
  with check (
    added_by = (select auth.uid())
    and public.can_chat(public.poll_plan(poll_id))
    and public.poll_is_open(poll_id)
  );

create policy "The group reads the votes"
  on public.plan_poll_votes for select to authenticated
  using (public.can_chat(public.poll_plan(poll_id)));

create policy "I vote while the poll is open"
  on public.plan_poll_votes for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and public.can_chat(public.poll_plan(poll_id))
    and public.poll_is_open(poll_id)
  );

create policy "I change my vote while the poll is open"
  on public.plan_poll_votes for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and public.poll_is_open(poll_id));

create policy "I take back my vote while the poll is open"
  on public.plan_poll_votes for delete to authenticated
  using (user_id = (select auth.uid()) and public.poll_is_open(poll_id));

-- Budgets: write my own through save_budget(); read only the amounts through poll_budgets().

create function public.save_budget(p_poll_id uuid, p_amount_cents int)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.can_chat(public.poll_plan(p_poll_id)) or not public.poll_is_open(p_poll_id) then
    raise exception 'This question is closed.' using errcode = '42501';
  end if;
  if not exists (select 1 from public.plan_polls where id = p_poll_id and kind = 'budget') then
    raise exception 'This is not a budget question.' using errcode = '22023';
  end if;
  insert into public.plan_poll_budgets (poll_id, user_id, amount_cents)
  values (p_poll_id, (select auth.uid()), p_amount_cents)
  on conflict (poll_id, user_id) do update set amount_cents = excluded.amount_cents;
end;
$$;

-- Each answer once, without names. mine is true for my own answer.
create function public.poll_budgets(p_poll_id uuid)
returns table (amount_cents int, mine boolean)
language sql
stable
security definer
set search_path = ''
as $$
  select b.amount_cents, b.user_id = (select auth.uid())
  from public.plan_poll_budgets b
  where b.poll_id = p_poll_id and public.can_chat(public.poll_plan(p_poll_id))
  order by b.amount_cents;
$$;

revoke execute on function public.save_budget(uuid, int), public.poll_budgets(uuid) from public, anon;
grant execute on function public.save_budget(uuid, int), public.poll_budgets(uuid) to authenticated;

-- Tips for a city (STU-15, ORG-15) -------------------------------------------------

create table public.city_tips (
  id         uuid primary key default gen_random_uuid(),
  city       text not null check (char_length(city) between 1 and 60),
  name       text not null check (char_length(name) between 2 and 80),
  comment    text not null check (char_length(comment) between 1 and 300),
  location   text not null default '' check (char_length(location) <= 120),
  kind       text not null check (kind in ('Eat', 'Go out', 'See', 'Do')),
  author_id  uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now()
);

create index city_tips_city_idx on public.city_tips (lower(city), created_at desc);

alter table public.city_tips enable row level security;

create policy "Read my tips and tips from my Cerchia"
  on public.city_tips for select to authenticated
  using (author_id = (select auth.uid()) or public.in_cerchia(author_id, (select auth.uid())));

create policy "Write my own tips"
  on public.city_tips for insert to authenticated
  with check (author_id = (select auth.uid()));

create policy "Delete my own tips"
  on public.city_tips for delete to authenticated
  using (author_id = (select auth.uid()));

-- The plan's places (ORG-16) ------------------------------------------------------

create table public.plan_places (
  id         uuid primary key default gen_random_uuid(),
  plan_id    uuid not null references public.plans (id) on delete cascade,
  name       text not null check (char_length(name) between 2 and 80),
  location   text not null default '' check (char_length(location) <= 120),
  note       text not null default '' check (char_length(note) <= 300),
  tip_id     uuid references public.city_tips (id) on delete set null,
  added_by   uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now()
);

create index plan_places_plan_idx on public.plan_places (plan_id, created_at);

alter table public.plan_places enable row level security;

create policy "The group reads the places"
  on public.plan_places for select to authenticated
  using (public.can_chat(plan_id));

create policy "The group adds places"
  on public.plan_places for insert to authenticated
  with check (added_by = (select auth.uid()) and public.can_chat(plan_id));

create policy "Who added it or the Organizer removes a place"
  on public.plan_places for delete to authenticated
  using (added_by = (select auth.uid()) or public.is_plan_organizer(plan_id));

-- Recommendations (STU-17) --------------------------------------------------------

create table public.plan_recommendations (
  plan_id    uuid not null references public.plans (id) on delete cascade,
  author_id  uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  text       text not null check (char_length(text) between 1 and 200),
  updated_at timestamptz not null default now(),
  primary key (plan_id, author_id)
);

alter table public.plan_recommendations enable row level security;

create policy "Read my recommendations and my Cerchia's"
  on public.plan_recommendations for select to authenticated
  using (
    public.is_plan_visible(plan_id)
    and (author_id = (select auth.uid()) or public.in_cerchia(author_id, (select auth.uid())))
  );

create policy "Recommend a plan I can see"
  on public.plan_recommendations for insert to authenticated
  with check (author_id = (select auth.uid()) and public.is_plan_visible(plan_id));

create policy "Change my recommendation"
  on public.plan_recommendations for update to authenticated
  using (author_id = (select auth.uid()))
  with check (author_id = (select auth.uid()));

create policy "Delete my recommendation"
  on public.plan_recommendations for delete to authenticated
  using (author_id = (select auth.uid()));

-- Live updates for the group screens.
alter publication supabase_realtime add table public.plan_polls, public.plan_poll_options, public.plan_poll_votes, public.plan_places;
