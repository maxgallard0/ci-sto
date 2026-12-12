-- Phase 4B, block 2.
-- STU-22, ORG-22: shared costs and who owes whom. No money moves in the app.
-- ORG-07: food needs on my profile, and the days I am there for each trip.
-- ORG-19: changes the Organizer shares, and "Still in?".

-- Costs ---------------------------------------------------------------------------

create table public.plan_costs (
  id           uuid primary key default gen_random_uuid(),
  plan_id      uuid not null references public.plans (id) on delete cascade,
  paid_by      uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  amount_cents int not null check (amount_cents > 0 and amount_cents <= 10000000),
  description  text not null check (char_length(description) between 1 and 80),
  shared_with  uuid[] not null check (cardinality(shared_with) between 1 and 100),
  -- People who paid back their share.
  settled      uuid[] not null default '{}',
  created_at   timestamptz not null default now()
);

create index plan_costs_plan_idx on public.plan_costs (plan_id, created_at desc);

alter table public.plan_costs enable row level security;

create policy "The group reads its costs"
  on public.plan_costs for select to authenticated
  using (public.can_chat(plan_id));

create policy "The group adds costs it paid"
  on public.plan_costs for insert to authenticated
  with check (paid_by = (select auth.uid()) and public.can_chat(plan_id) and settled = '{}');

create policy "Who paid deletes a cost"
  on public.plan_costs for delete to authenticated
  using (paid_by = (select auth.uid()));

-- I mark my own share as paid back. Only that, so nobody changes the amounts of others.
create function public.settle_my_share(p_cost_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_me uuid := (select auth.uid());
begin
  update public.plan_costs
  set settled = array_append(settled, v_me)
  where id = p_cost_id
    and v_me = any (shared_with)
    and not (v_me = any (settled))
    and public.can_chat(plan_id);
  if not found then
    raise exception 'You have no share to pay back on this cost.' using errcode = '42501';
  end if;
end;
$$;

revoke execute on function public.settle_my_share(uuid) from public, anon;
grant execute on function public.settle_my_share(uuid) to authenticated;

-- Food needs (ORG-07 #1) ------------------------------------------------------------

create table public.food_needs (
  user_id    uuid primary key default auth.uid() references public.profiles (id) on delete cascade,
  diets      text[] not null default '{}' check (cardinality(diets) <= 6),
  allergies  text not null default '' check (char_length(allergies) <= 120),
  updated_at timestamptz not null default now()
);

-- True when I organize a plan this person joined.
create function public.organizes(p_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.plan_members m
    join public.plans p on p.id = m.plan_id
    where m.user_id = p_user_id and m.status = 'accepted' and p.organizer_id = (select auth.uid())
  );
$$;

revoke execute on function public.organizes(uuid) from public, anon;
grant execute on function public.organizes(uuid) to authenticated;

alter table public.food_needs enable row level security;

create policy "I and the Organizers of my trips read my food needs"
  on public.food_needs for select to authenticated
  using (user_id = (select auth.uid()) or public.organizes(user_id));

create policy "I write my food needs"
  on public.food_needs for insert to authenticated
  with check (user_id = (select auth.uid()));

create policy "I change my food needs"
  on public.food_needs for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- Days I am there (ORG-07 #2) -------------------------------------------------------

create table public.plan_days (
  plan_id    uuid not null references public.plans (id) on delete cascade,
  user_id    uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  arrive_on  date not null,
  leave_on   date not null,
  primary key (plan_id, user_id),
  check (leave_on >= arrive_on)
);

alter table public.plan_days enable row level security;

create policy "The group reads who is there when"
  on public.plan_days for select to authenticated
  using (public.can_chat(plan_id));

create policy "I set my days"
  on public.plan_days for insert to authenticated
  with check (user_id = (select auth.uid()) and public.can_chat(plan_id));

create policy "I change my days"
  on public.plan_days for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and public.can_chat(plan_id));

-- Shared changes and "Still in?" (ORG-19) --------------------------------------------

create table public.plan_changes (
  id          uuid primary key default gen_random_uuid(),
  plan_id     uuid not null references public.plans (id) on delete cascade,
  kind        text not null check (kind in ('dates', 'place', 'time', 'other')),
  before_text text not null default '' check (char_length(before_text) <= 120),
  after_text  text not null check (char_length(after_text) between 1 and 120),
  note        text not null default '' check (char_length(note) <= 300),
  big         boolean not null,
  created_at  timestamptz not null default now()
);

create index plan_changes_plan_idx on public.plan_changes (plan_id, created_at desc);

create table public.plan_change_answers (
  change_id  uuid not null references public.plan_changes (id) on delete cascade,
  user_id    uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  answer     text not null check (answer in ('in', 'out')),
  answered_at timestamptz not null default now(),
  primary key (change_id, user_id)
);

create function public.change_plan(p_change_id uuid)
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select plan_id from public.plan_changes where id = p_change_id;
$$;

revoke execute on function public.change_plan(uuid) from public, anon;
grant execute on function public.change_plan(uuid) to authenticated;

alter table public.plan_changes enable row level security;
alter table public.plan_change_answers enable row level security;

create policy "The group reads the changes"
  on public.plan_changes for select to authenticated
  using (public.can_chat(plan_id));

create policy "The Organizer shares a change"
  on public.plan_changes for insert to authenticated
  with check (public.is_plan_organizer(plan_id));

create policy "The Organizer deletes a change"
  on public.plan_changes for delete to authenticated
  using (public.is_plan_organizer(plan_id));

create policy "The group reads the answers"
  on public.plan_change_answers for select to authenticated
  using (public.can_chat(public.change_plan(change_id)));

create policy "I answer Still in? on a big change"
  on public.plan_change_answers for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and public.can_chat(public.change_plan(change_id))
    and exists (select 1 from public.plan_changes where id = change_id and big)
  );

create policy "I change my answer"
  on public.plan_change_answers for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

alter publication supabase_realtime add table public.plan_costs, public.plan_changes, public.plan_change_answers;
