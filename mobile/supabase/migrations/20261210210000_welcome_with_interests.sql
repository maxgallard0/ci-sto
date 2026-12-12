-- Ci sto: the welcome message in the plan chat also says what the new person
-- likes (STU-19 #1, ORG-20 #1), so the group has something to talk about.

create or replace function public.welcome_member()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  name text;
  likes text[];
  body text;
begin
  if new.status = 'accepted' and (tg_op = 'INSERT' or old.status is distinct from 'accepted') then
    select coalesce(nullif(trim(full_name), ''), 'Someone new'), interests[1:3]
      into name, likes
    from public.profiles where id = new.user_id;
    body := name || ' joined the plan. Welcome!';
    if coalesce(array_length(likes, 1), 0) > 0 then
      body := body || ' ' || split_part(name, ' ', 1) || ' likes '
        || case array_length(likes, 1)
             when 1 then lower(likes[1])
             when 2 then lower(likes[1]) || ' and ' || lower(likes[2])
             else lower(likes[1]) || ', ' || lower(likes[2]) || ' and ' || lower(likes[3])
           end
        || '.';
    end if;
    insert into public.plan_messages (plan_id, user_id, kind, body)
    values (new.plan_id, null, 'system', left(body, 500));
  end if;
  return new;
end;
$$;
