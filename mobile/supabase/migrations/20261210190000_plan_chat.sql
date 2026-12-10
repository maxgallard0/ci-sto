-- Ci sto: the plan chat.
--
-- Stories (deliverables/synthesis/synthesis.md):
-- ORG-18 #1 an accepted person is in the plan chat,
-- ORG-18 #2 everyone who joined sees each message,
-- ORG-18 #3 a person who leaves no longer sees the chat.
-- Part of STU-19 #1 and ORG-20 #1: a welcome message with the new person's name.
--
-- Who is in the chat: the Organizer and everyone whose request is accepted.

create table public.plan_messages (
  id          bigint generated always as identity primary key,
  plan_id     uuid not null references public.plans (id) on delete cascade,
  user_id     uuid default auth.uid() references public.profiles (id) on delete set null,
  kind        text not null default 'text' check (kind in ('text', 'system')),
  body        text not null check (char_length(body) between 1 and 2000),
  created_at  timestamptz not null default now()
);

create index plan_messages_plan_idx on public.plan_messages (plan_id, created_at desc);

create function public.can_chat(p_plan_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.plans where id = p_plan_id and organizer_id = (select auth.uid())
  ) or exists (
    select 1 from public.plan_members
    where plan_id = p_plan_id and user_id = (select auth.uid()) and status = 'accepted'
  );
$$;

revoke execute on function public.can_chat(uuid) from public, anon;
grant execute on function public.can_chat(uuid) to authenticated;

alter table public.plan_messages enable row level security;

create policy "Chat members read messages"
  on public.plan_messages for select to authenticated
  using (public.can_chat(plan_id));

create policy "Chat members write messages"
  on public.plan_messages for insert to authenticated
  with check (
    public.can_chat(plan_id)
    and user_id = (select auth.uid())
    and kind = 'text'
  );

create policy "Delete my own messages"
  on public.plan_messages for delete to authenticated
  using (user_id = (select auth.uid()) and kind = 'text');

-- Welcome message when someone is accepted.
create function public.welcome_member()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  name text;
begin
  if new.status = 'accepted' and (tg_op = 'INSERT' or old.status is distinct from 'accepted') then
    select coalesce(nullif(trim(full_name), ''), 'Someone new') into name
    from public.profiles where id = new.user_id;
    insert into public.plan_messages (plan_id, user_id, kind, body)
    values (new.plan_id, null, 'system', name || ' joined the plan. Welcome!');
  end if;
  return new;
end;
$$;

create trigger plan_members_welcome
  after insert or update of status on public.plan_members
  for each row execute function public.welcome_member();

-- My chats with the last message, newest first. Uses the caller's access rules.
create function public.my_chats()
returns table (
  plan_id uuid,
  title text,
  city text,
  starts_on date,
  last_body text,
  last_kind text,
  last_author text,
  last_at timestamptz
)
language sql
stable
security invoker
set search_path = ''
as $$
  select p.id, p.title, p.city, p.starts_on, m.body, m.kind, pr.full_name, m.created_at
  from public.plans p
  left join lateral (
    select body, kind, user_id, created_at
    from public.plan_messages
    where plan_id = p.id
    order by created_at desc
    limit 1
  ) m on true
  left join public.profiles pr on pr.id = m.user_id
  where public.can_chat(p.id)
  order by coalesce(m.created_at, p.created_at) desc;
$$;

revoke execute on function public.my_chats() from public, anon;
grant execute on function public.my_chats() to authenticated;

-- Live updates in the app.
alter publication supabase_realtime add table public.plan_messages;
