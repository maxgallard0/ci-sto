-- Phase 4B, block 3.
-- STU-23: one album for the trip photos. Only the group sees them.
-- ORG-23: rate how a place treated the group, and report a problem privately.

-- Album ---------------------------------------------------------------------------
-- Files live in the private "plan-photos" bucket, at <plan id>/<user id>/<file>.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('plan-photos', 'plan-photos', false, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/heic'])
on conflict (id) do nothing;

-- The plan of a file path, or null when the path is not <uuid>/...
create function public.photo_plan(p_name text)
returns uuid
language plpgsql
immutable
set search_path = ''
as $$
begin
  return split_part(p_name, '/', 1)::uuid;
exception when others then
  return null;
end;
$$;

create policy "The group sees the trip photos"
  on storage.objects for select to authenticated
  using (bucket_id = 'plan-photos' and public.can_chat(public.photo_plan(name)));

create policy "The group uploads trip photos in their own folder"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'plan-photos'
    and public.can_chat(public.photo_plan(name))
    and split_part(name, '/', 2) = (select auth.uid())::text
  );

create policy "I delete my own trip photos"
  on storage.objects for delete to authenticated
  using (bucket_id = 'plan-photos' and split_part(name, '/', 2) = (select auth.uid())::text);

create table public.plan_photos (
  id         uuid primary key default gen_random_uuid(),
  plan_id    uuid not null references public.plans (id) on delete cascade,
  path       text not null unique check (public.photo_plan(path) = plan_id),
  author_id  uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  check (split_part(path, '/', 2) = author_id::text)
);

create index plan_photos_plan_idx on public.plan_photos (plan_id, created_at desc);

alter table public.plan_photos enable row level security;

create policy "The group sees the album"
  on public.plan_photos for select to authenticated
  using (public.can_chat(plan_id));

create policy "The group adds photos"
  on public.plan_photos for insert to authenticated
  with check (author_id = (select auth.uid()) and public.can_chat(plan_id));

create policy "I remove my own photos"
  on public.plan_photos for delete to authenticated
  using (author_id = (select auth.uid()));

alter publication supabase_realtime add table public.plan_photos;

-- Ratings (ORG-23 #1, #2) -----------------------------------------------------------

create table public.place_ratings (
  plan_id    uuid not null references public.plans (id) on delete cascade,
  author_id  uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  place      text not null check (char_length(place) between 1 and 60),
  score      int not null check (score between 1 and 5),
  review     text not null default '' check (char_length(review) <= 300),
  rated_at   timestamptz not null default now(),
  primary key (plan_id, author_id)
);

alter table public.place_ratings enable row level security;

-- For now only I read my rating. Partners read them when Partner accounts exist.
create policy "I read my ratings"
  on public.place_ratings for select to authenticated
  using (author_id = (select auth.uid()));

create policy "I rate a place after a trip I was on"
  on public.place_ratings for insert to authenticated
  with check (
    author_id = (select auth.uid())
    and public.can_chat(plan_id)
    and exists (select 1 from public.plans where id = plan_id and ends_on < current_date)
  );

create policy "I change my rating"
  on public.place_ratings for update to authenticated
  using (author_id = (select auth.uid()))
  with check (author_id = (select auth.uid()));

-- Private reports (ORG-23 #3) -------------------------------------------------------
-- Only the Ci sto team reads them, in the Supabase dashboard. The place never sees who sent one.

create table public.place_reports (
  id         uuid primary key default gen_random_uuid(),
  plan_id    uuid not null references public.plans (id) on delete cascade,
  author_id  uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  place      text not null check (char_length(place) between 1 and 60),
  text       text not null check (char_length(text) between 1 and 1000),
  created_at timestamptz not null default now()
);

alter table public.place_reports enable row level security;

create policy "I read my own reports"
  on public.place_reports for select to authenticated
  using (author_id = (select auth.uid()));

create policy "I report a place of a plan I was on"
  on public.place_reports for insert to authenticated
  with check (author_id = (select auth.uid()) and public.can_chat(plan_id));
