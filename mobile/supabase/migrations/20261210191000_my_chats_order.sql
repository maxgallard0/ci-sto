-- Ci sto: newest message first in my_chats, also when two messages have the same time.

create or replace function public.my_chats()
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
    order by created_at desc, id desc
    limit 1
  ) m on true
  left join public.profiles pr on pr.id = m.user_id
  where public.can_chat(p.id)
  order by coalesce(m.created_at, p.created_at) desc;
$$;

