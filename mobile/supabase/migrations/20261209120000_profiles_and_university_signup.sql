-- Ci sto: student profiles and sign-up with a university email.
--
-- Rules:
-- * A Student signs up with an email whose domain is in allowed_email_domains.
-- * Every new user gets a row in profiles.
-- * Signed-in users can read profiles. Each user can change only their own.
-- Partners sign up in a different way later. This migration does not cover them.

-- 1. Allowed university email domains ---------------------------------------

create table public.allowed_email_domains (
  domain      text primary key check (domain = lower(domain)),
  university  text not null,
  created_at  timestamptz not null default now()
);

comment on table public.allowed_email_domains is
  'Email domains that can sign up as a Student. Managed by the Ci sto team.';

-- Open question: confirm the list of domains with Max before launch.
insert into public.allowed_email_domains (domain, university) values
  ('mail.polimi.it', 'Politecnico di Milano'),
  ('polimi.it',      'Politecnico di Milano');

alter table public.allowed_email_domains enable row level security;

-- The app reads the list to check the email before it sends a code.
create policy "Anyone can read allowed domains"
  on public.allowed_email_domains for select
  to anon, authenticated
  using (true);

-- 2. Profiles -----------------------------------------------------------------

create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text check (char_length(full_name) <= 80),
  university  text,
  interests   text[] not null default '{}',
  avatar_url  text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Signed-in users can read profiles"
  on public.profiles for select
  to authenticated
  using (true);

create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- No insert or delete policy: the trigger below creates the row, and the row
-- is deleted with the auth user.

create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- 3. Sign-up check and profile creation -----------------------------------------

create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  email_domain text := lower(split_part(new.email, '@', 2));
  uni text;
begin
  select d.university into uni
  from public.allowed_email_domains d
  where d.domain = email_domain;

  if uni is null then
    raise exception 'Use your university email to sign up.'
      using errcode = 'P0001';
  end if;

  insert into public.profiles (id, university)
  values (new.id, uni);

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
