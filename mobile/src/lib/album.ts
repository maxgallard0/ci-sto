import { useFocusEffect } from 'expo-router';
import type { ImagePickerAsset } from 'expo-image-picker';
import { useCallback } from 'react';

import { supabase } from '@/lib/supabase';
import { tripStore, type Photo } from '@/preview/trip';

/**
 * STU-23: the trip album. Files live in the private "plan-photos" bucket and
 * only the group can open them, with links that stop working after an hour.
 */

const BUCKET = 'plan-photos';
const LINK_SECONDS = 60 * 60;

type PhotoRow = {
  id: string;
  plan_id: string;
  path: string;
  created_at: string;
  author: { full_name: string | null } | null;
};

export type AlbumPhoto = Photo & { path: string };

export async function loadAlbum(planId: string) {
  const { data, error } = await supabase
    .from('plan_photos')
    .select('id, plan_id, path, created_at, author:profiles (full_name)')
    .eq('plan_id', planId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  const rows = data as unknown as PhotoRow[];
  const links = rows.length
    ? await supabase.storage.from(BUCKET).createSignedUrls(
        rows.map((r) => r.path),
        LINK_SECONDS,
      )
    : { data: [], error: null };
  if (links.error) throw links.error;
  const urlOf = new Map((links.data ?? []).map((l) => [l.path, l.signedUrl]));
  const photos: AlbumPhoto[] = rows
    .filter((r) => urlOf.get(r.path))
    .map((r) => ({
      id: r.id,
      planId: r.plan_id,
      path: r.path,
      uri: urlOf.get(r.path)!,
      byName: r.author?.full_name ?? 'Someone',
      createdAt: r.created_at,
    }));
  tripStore.set((s) => ({ ...s, photos: [...photos, ...s.photos.filter((p) => p.planId !== planId)] }));
}

/** Uploads the photos one by one. Returns how many were added. */
export async function uploadPhotos(planId: string, me: string, assets: ImagePickerAsset[]) {
  let added = 0;
  for (const asset of assets) {
    const type = asset.mimeType ?? 'image/jpeg';
    const ext = type === 'image/png' ? 'png' : type === 'image/webp' ? 'webp' : type === 'image/heic' ? 'heic' : 'jpg';
    const path = `${planId}/${me}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const body = await (await fetch(asset.uri)).arrayBuffer();
    if (body.byteLength > 10 * 1024 * 1024) continue;
    const upload = await supabase.storage.from(BUCKET).upload(path, body, { contentType: type });
    if (upload.error) continue;
    const { error } = await supabase.from('plan_photos').insert({ plan_id: planId, path });
    if (error) {
      await supabase.storage.from(BUCKET).remove([path]);
      continue;
    }
    added++;
  }
  await loadAlbum(planId);
  return added;
}

/** A link that downloads the photo in full quality. */
export async function downloadLink(path: string) {
  const { data, error } = await supabase.storage
    .from(BUCKET)
    .createSignedUrl(path, LINK_SECONDS, { download: path.split('/').pop() });
  if (error) throw error;
  return data.signedUrl;
}

export function usePlanAlbum(planId: string) {
  useFocusEffect(
    useCallback(() => {
      if (!planId) return;
      const refresh = () => {
        loadAlbum(planId).catch(() => {});
      };
      refresh();
      const channel = supabase
        .channel(`plan-album-${planId}-${Math.random().toString(36).slice(2, 8)}`)
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'plan_photos', filter: `plan_id=eq.${planId}` },
          refresh,
        )
        .subscribe();
      return () => {
        supabase.removeChannel(channel);
      };
    }, [planId]),
  );
}
