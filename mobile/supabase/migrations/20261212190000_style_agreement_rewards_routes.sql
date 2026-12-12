-- Phase 4B, block 4.
-- ORG-01: spending style and options. ORG-05: the group's OK before booking.
-- STU-11 #3: how many people were going when I last opened a plan. STU-12: a reward for joining now.
-- STU-14: my saving plan for a trip. STU-21: themed routes.
-- ORG-04: booking link and opening days of a place. ORG-17: photos and videos of a place.

-- Spending style (ORG-01) -----------------------------------------------------------
-- { "label": text, "options": [{ "id", "name", "label", "priceCents" | null }] }
-- The Organizer already updates the plan, so the style follows the plan's rules.

alter table public.plans
  add column spend_style jsonb check (spend_style is null or jsonb_typeof(spend_style) = 'object');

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
  p.cerchia_only,
  p.spend_style
from public.plans p
left join public.profiles pr on pr.id = p.organizer_id;

grant select on public.plan_cards to authenticated;

-- Group OK (ORG-05) -----------------------------------------------------------------

create table public.plan_agreements (
  plan_id      uuid primary key references public.plans (id) on delete cascade,
  dates        text not null check (char_length(dates) <= 60),
  days         int not null check (days between 1 and 365),
  budget_cents int check (budget_cents >= 0),
  stay         text not null check (char_length(stay) between 1 and 40),
  reminded     uuid[] not null default '{}',
  sent_at      timestamptz not null default now(),
  closed_at    timestamptz
);

alter table public.plan_agreements enable row level security;

create policy "The group reads the request for OK"
  on public.plan_agreements for select to authenticated
  using (public.can_chat(plan_id));

create policy "The Organizer sends the request for OK"
  on public.plan_agreements for insert to authenticated
  with check (public.is_plan_organizer(plan_id));

create policy "The Organizer reminds people and closes the plan"
  on public.plan_agreements for update to authenticated
  using (public.is_plan_organizer(plan_id))
  with check (public.is_plan_organizer(plan_id));

create policy "The Organizer starts again"
  on public.plan_agreements for delete to authenticated
  using (public.is_plan_organizer(plan_id));

create table public.plan_agreement_answers (
  plan_id    uuid not null references public.plan_agreements (plan_id) on delete cascade,
  user_id    uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  kind       text not null check (kind in ('ok', 'change')),
  part       text check (part in ('dates', 'days', 'budget', 'stay')),
  comment    text not null default '' check (char_length(comment) <= 200),
  updated_at timestamptz not null default now(),
  primary key (plan_id, user_id),
  check (kind = 'ok' or (part is not null and char_length(comment) >= 1))
);

alter table public.plan_agreement_answers enable row level security;

create policy "The group reads the answers"
  on public.plan_agreement_answers for select to authenticated
  using (public.can_chat(plan_id));

create policy "I answer for myself"
  on public.plan_agreement_answers for insert to authenticated
  with check (user_id = (select auth.uid()) and public.can_chat(plan_id));

create policy "I change my answer"
  on public.plan_agreement_answers for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and public.can_chat(plan_id));

alter publication supabase_realtime add table public.plan_agreements, public.plan_agreement_answers;

-- Reward for joining now (STU-12) ---------------------------------------------------

create table public.plan_rewards (
  plan_id    uuid primary key references public.plans (id) on delete cascade,
  text       text not null check (char_length(text) between 3 and 80),
  ends_at    timestamptz not null,
  next_text  text not null default '' check (char_length(next_text) <= 80),
  next_at    timestamptz,
  created_at timestamptz not null default now()
);

alter table public.plan_rewards enable row level security;

create policy "Who can see the plan sees its reward"
  on public.plan_rewards for select to authenticated
  using (public.is_plan_visible(plan_id));

create policy "The Organizer starts a reward"
  on public.plan_rewards for insert to authenticated
  with check (public.is_plan_organizer(plan_id));

create policy "The Organizer changes the reward"
  on public.plan_rewards for update to authenticated
  using (public.is_plan_organizer(plan_id))
  with check (public.is_plan_organizer(plan_id));

create policy "The Organizer stops the reward"
  on public.plan_rewards for delete to authenticated
  using (public.is_plan_organizer(plan_id));

-- STU-12 #2: the reward goes to whoever says "Ci sto" before it ends. The database
-- writes it, so nobody can give themselves a reward.
create table public.reward_claims (
  plan_id    uuid not null references public.plans (id) on delete cascade,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  text       text not null,
  created_at timestamptz not null default now(),
  primary key (plan_id, user_id)
);

alter table public.reward_claims enable row level security;

create policy "I see my rewards and the Organizer sees who got one"
  on public.reward_claims for select to authenticated
  using (user_id = (select auth.uid()) or public.is_plan_organizer(plan_id));

create function public.claim_reward_on_join()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.reward_claims (plan_id, user_id, text)
  select r.plan_id, new.user_id, r.text
  from public.plan_rewards r
  where r.plan_id = new.plan_id and r.ends_at > now()
  on conflict do nothing;
  return new;
end;
$$;

create trigger plan_members_claim_reward
  after insert on public.plan_members
  for each row execute function public.claim_reward_on_join();

-- Seen (STU-11 #3) ------------------------------------------------------------------

create table public.plan_seen (
  plan_id uuid not null references public.plans (id) on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  going   int not null check (going >= 0),
  seen_at timestamptz not null default now(),
  primary key (plan_id, user_id)
);

alter table public.plan_seen enable row level security;

create policy "I read what I saw"
  on public.plan_seen for select to authenticated
  using (user_id = (select auth.uid()));

create policy "I save what I saw"
  on public.plan_seen for insert to authenticated
  with check (user_id = (select auth.uid()) and public.is_plan_visible(plan_id));

create policy "I update what I saw"
  on public.plan_seen for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- Saving plan (STU-14) --------------------------------------------------------------
-- Only I see my habits.

create table public.saving_habits (
  id            uuid primary key default gen_random_uuid(),
  plan_id       uuid not null references public.plans (id) on delete cascade,
  user_id       uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  name          text not null check (char_length(name) between 2 and 40),
  monthly_cents int not null check (monthly_cents > 0),
  done          boolean not null default false,
  created_at    timestamptz not null default now()
);

create index saving_habits_mine_idx on public.saving_habits (user_id, plan_id, created_at);

alter table public.saving_habits enable row level security;

create policy "I read my habits"
  on public.saving_habits for select to authenticated
  using (user_id = (select auth.uid()));

create policy "I add a habit"
  on public.saving_habits for insert to authenticated
  with check (user_id = (select auth.uid()) and public.is_plan_visible(plan_id));

create policy "I tick a habit"
  on public.saving_habits for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "I remove a habit"
  on public.saving_habits for delete to authenticated
  using (user_id = (select auth.uid()));

-- Routes (STU-21) -------------------------------------------------------------------

create table public.plan_routes (
  id         uuid primary key default gen_random_uuid(),
  plan_id    uuid not null references public.plans (id) on delete cascade,
  theme      text not null check (char_length(theme) between 3 and 60),
  stops      text[] not null default '{}' check (cardinality(stops) <= 20),
  created_by uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now()
);

create index plan_routes_plan_idx on public.plan_routes (plan_id, created_at);

alter table public.plan_routes enable row level security;

create policy "The group reads the routes"
  on public.plan_routes for select to authenticated
  using (public.can_chat(plan_id));

create policy "The group adds routes"
  on public.plan_routes for insert to authenticated
  with check (created_by = (select auth.uid()) and public.can_chat(plan_id));

create policy "Who made it or the Organizer removes a route"
  on public.plan_routes for delete to authenticated
  using (created_by = (select auth.uid()) or public.is_plan_organizer(plan_id));

create function public.route_plan(p_route uuid)
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select plan_id from public.plan_routes where id = p_route;
$$;

-- Who chose a theme, and the stop each person is at (STU-21 #2, #3).
create table public.route_walkers (
  route_id uuid not null references public.plan_routes (id) on delete cascade,
  user_id  uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  at_stop  int not null default 0 check (at_stop >= 0),
  joined_at timestamptz not null default now(),
  primary key (route_id, user_id)
);

alter table public.route_walkers enable row level security;

create policy "The group sees who chose a theme"
  on public.route_walkers for select to authenticated
  using (public.can_chat(public.route_plan(route_id)));

create policy "I choose a theme"
  on public.route_walkers for insert to authenticated
  with check (user_id = (select auth.uid()) and public.can_chat(public.route_plan(route_id)));

create policy "I move to the next stop"
  on public.route_walkers for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "I leave a theme"
  on public.route_walkers for delete to authenticated
  using (user_id = (select auth.uid()));

alter publication supabase_realtime add table public.plan_routes, public.route_walkers;

-- Place extras (ORG-04, ORG-17) -----------------------------------------------------

alter table public.plan_places
  add column booking_url text not null default ''
    check (booking_url = '' or (booking_url ~ '^https?://\S+\.\S+' and char_length(booking_url) <= 300)),
  add column closed text[] not null default '{}',
  add column free text[] not null default '{}';

create policy "The Organizer sets booking and opening days"
  on public.plan_places for update to authenticated
  using (public.is_plan_organizer(plan_id))
  with check (public.is_plan_organizer(plan_id));

-- Photos and short videos of a place live in the trip's private bucket, in the
-- Organizer's own folder. They are not part of the trip album.
update storage.buckets
set file_size_limit = 52428800,
    allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'video/mp4', 'video/quicktime']
where id = 'plan-photos';

create table public.place_media (
  id         uuid primary key default gen_random_uuid(),
  place_id   uuid not null references public.plan_places (id) on delete cascade,
  plan_id    uuid not null references public.plans (id) on delete cascade,
  path       text not null unique check (public.photo_plan(path) = plan_id),
  kind       text not null check (kind in ('image', 'video')),
  added_by   uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  check (split_part(path, '/', 2) = added_by::text)
);

create index place_media_place_idx on public.place_media (place_id, created_at);

alter table public.place_media enable row level security;

create policy "The group sees a place's photos and videos"
  on public.place_media for select to authenticated
  using (public.can_chat(plan_id));

create policy "The Organizer adds photos and videos of a place"
  on public.place_media for insert to authenticated
  with check (
    added_by = (select auth.uid())
    and public.is_plan_organizer(plan_id)
    and exists (select 1 from public.plan_places p where p.id = place_id and p.plan_id = place_media.plan_id)
  );

create policy "I remove what I added"
  on public.place_media for delete to authenticated
  using (added_by = (select auth.uid()));

alter publication supabase_realtime add table public.place_media;
