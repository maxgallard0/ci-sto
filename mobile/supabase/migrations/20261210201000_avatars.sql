-- Ci sto: profile photos.
-- Photos live in the public "avatars" bucket, in a folder named after the user.
-- Only the owner can add, change or delete files in their folder.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "Users upload their own photo"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "Users change their own photo"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "Users delete their own photo"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- A profile photo must come from this bucket, so a profile cannot load
-- images from other sites.
alter table public.profiles
  add constraint profiles_avatar_url_from_bucket
  check (avatar_url is null or avatar_url ~ '^https://tlycvwnustjbrrajoxfo\.supabase\.co/storage/v1/object/public/avatars/[0-9a-f-]{36}/[^/]+$');

-- Storage needs read access to replace or delete a file.
create policy "Users see their own photo files"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
