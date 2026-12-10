-- Phase 4A.
-- STU-05: the languages a plan's group speaks.
-- STU-01: five "this or that" answers on the profile.
-- STU-25: an Organizer can invite people they were on an ended plan with, not only their Cerchia.

-- STU-05 -----------------------------------------------------------------------

alter table public.plans
  add column languages text[] not null default '{}'
  check (cardinality(languages) <= 6);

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
  p.languages
from public.plans p
left join public.profiles pr on pr.id = p.organizer_id;

grant select on public.plan_cards to authenticated;

-- STU-01 -----------------------------------------------------------------------
-- One letter per question: 'a', 'b' or '' (skipped). Five questions.

alter table public.profiles
  add column this_or_that text[] not null default '{}'
  check (cardinality(this_or_that) <= 5 and this_or_that <@ array['a', 'b', '']::text[]);

grant select (this_or_that) on public.profiles to authenticated;

-- STU-25 -----------------------------------------------------------------------

-- True when both people were accepted on the same plan that has ended
-- (the Organizer of that plan counts as on it).
create function public.travelled_together(a uuid, b uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  with on_plan as (
    select p.id as plan_id, p.organizer_id as user_id
    from public.plans p
    where p.status = 'published' and p.ends_on < current_date
    union
    select m.plan_id, m.user_id
    from public.plan_members m
    join public.plans p on p.id = m.plan_id
    where m.status = 'accepted' and p.status = 'published' and p.ends_on < current_date
  )
  select a <> b and exists (
    select 1 from on_plan x join on_plan y on x.plan_id = y.plan_id
    where x.user_id = a and y.user_id = b
  );
$$;

revoke execute on function public.travelled_together(uuid, uuid) from public, anon;
grant execute on function public.travelled_together(uuid, uuid) to authenticated;

drop policy "Organizer invites people from their Cerchia to a published plan" on public.plan_invites;

create policy "Organizer invites their Cerchia or people from an ended trip"
  on public.plan_invites for insert to authenticated
  with check (
    invited_by = (select auth.uid())
    and public.is_plan_organizer(plan_id)
    and public.is_plan_open(plan_id)
    and (
      public.in_cerchia((select auth.uid()), user_id)
      or public.travelled_together((select auth.uid()), user_id)
    )
    and response = 'pending'
  );
