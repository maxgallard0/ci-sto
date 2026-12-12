import type { ImagePickerAsset } from 'expo-image-picker';

import { supabase } from '@/lib/supabase';

export type MyProfile = {
  full_name: string | null;
  university: string | null;
  avatar_url: string | null;
  interests: string[];
  this_or_that: string[];
};

const FIELDS = 'full_name, university, avatar_url, interests, this_or_that';
const BUCKET = 'avatars';

export async function getMyProfile(userId: string) {
  const { data, error } = await supabase.from('profiles').select(FIELDS).eq('id', userId).single();
  if (error) throw error;
  return data as MyProfile;
}

export async function updateMyName(userId: string, fullName: string) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ full_name: fullName })
    .eq('id', userId)
    .select(FIELDS)
    .single();
  if (error) throw error;
  return data as MyProfile;
}

/** The storage path of a photo URL in our bucket, for example "<user id>/1702.jpg". */
function pathOf(url: string | null) {
  const marker = `/object/public/${BUCKET}/`;
  if (!url || !url.includes(marker)) return null;
  return url.split(marker)[1].split('?')[0];
}

/** Uploads a new profile photo, saves it on the profile and deletes the old file. */
export async function setMyPhoto(userId: string, asset: ImagePickerAsset, oldUrl: string | null) {
  const type = asset.mimeType ?? 'image/jpeg';
  const ext = type === 'image/png' ? 'png' : type === 'image/webp' ? 'webp' : 'jpg';
  const path = `${userId}/${Date.now()}.${ext}`;
  const body = await (await fetch(asset.uri)).arrayBuffer();
  if (body.byteLength > 2 * 1024 * 1024) throw new Error('too-big');
  const upload = await supabase.storage.from(BUCKET).upload(path, body, { contentType: type });
  if (upload.error) throw upload.error;
  const url = supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
  const { data, error } = await supabase
    .from('profiles')
    .update({ avatar_url: url })
    .eq('id', userId)
    .select(FIELDS)
    .single();
  if (error) throw error;
  const old = pathOf(oldUrl);
  if (old) await supabase.storage.from(BUCKET).remove([old]);
  return data as MyProfile;
}

export async function removeMyPhoto(userId: string, oldUrl: string | null) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ avatar_url: null })
    .eq('id', userId)
    .select(FIELDS)
    .single();
  if (error) throw error;
  const old = pathOf(oldUrl);
  if (old) await supabase.storage.from(BUCKET).remove([old]);
  return data as MyProfile;
}
