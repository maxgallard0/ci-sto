-- Ci sto: the list of chats also says who wrote the last message, so the app
-- can show "You:" for your own messages.

drop function public.my_chats();

create function public.my_chats()
returns table (
  plan_id uuid,
  title text,
  city text,
  starts_on date,
  last_body text,
  last_kind text,
  last_author text,
  last_user_id uuid,
  last_at timestamptz
)
language sql
stable
security invoker
set search_path = ''
as $$
  select p.id, p.title, p.city, p.starts_on, m.body, m.kind, pr.full_name, m.user_id, m.created_at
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

revoke execute on function public.my_chats() from public, anon;
grant execute on function public.my_chats() to authenticated;
