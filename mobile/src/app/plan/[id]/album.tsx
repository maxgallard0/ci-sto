import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { Empty } from '@/components/state';
import { Notice } from '@/components/notice';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { Colors } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { getMyProfile } from '@/lib/profile';
import { useSession } from '@/lib/session';
import { useLoad } from '@/lib/use-load';
import { newId, tripStore, type Photo } from '@/preview/trip';

/** STU-23: one album for the trip photos, newest first. */
export default function AlbumScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const { data: profile } = useLoad(useCallback(() => getMyProfile(me), [me]));
  const photos = tripStore
    .useSnapshot()
    .photos.filter((p) => p.planId === id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const [open, setOpen] = useState<Photo | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function upload() {
    setMessage(null);
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setMessage('Allow Ci sto to use your photos in the phone settings.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      selectionLimit: 20,
      quality: 1,
    });
    if (result.canceled) return;
    const now = Date.now();
    const added: Photo[] = result.assets.map((a, i) => ({
      id: newId(),
      planId: id,
      uri: a.uri,
      byName: profile?.full_name ?? 'You',
      createdAt: new Date(now + i).toISOString(),
    }));
    tripStore.set((s) => ({ ...s, photos: [...added, ...s.photos] }));
    setMessage(`${added.length} ${added.length === 1 ? 'photo' : 'photos'} added.`);
  }

  function download(photo: Photo) {
    if (Platform.OS === 'web') {
      const link = document.createElement('a');
      link.href = photo.uri;
      link.download = `ci-sto-${photo.id}.jpg`;
      link.click();
    } else {
      setMessage('Saving to your phone comes with the real album, in full quality.');
    }
  }

  return (
    <Screen footer={photos.length ? <Button label="Upload photos" onPress={upload} /> : null}>
      <Button label="Close" variant="text" onPress={() => router.back()} />
      <PreviewBanner note="Photos stay on this phone for now. Others do not see them yet." />
      <Text style={Type.title}>Trip album</Text>
      <Text style={Type.body}>Ask people before you share photos of them.</Text>
      {message ? <Notice>{message}</Notice> : null}
      {photos.length === 0 ? (
        <>
          <Empty title="No photos yet" body="Upload the photos of the trip so everyone who joined gets them." />
          <Button label="Upload photos" onPress={upload} />
        </>
      ) : null}
      <View style={styles.grid}>
        {photos.map((p) => (
          <Pressable
            key={p.id}
            accessibilityRole="button"
            accessibilityLabel={`Photo by ${p.byName}`}
            onPress={() => setOpen(p)}
            style={styles.cell}>
            <Image source={{ uri: p.uri }} style={styles.thumb} contentFit="cover" />
          </Pressable>
        ))}
      </View>
      <Modal visible={open !== null} animationType="fade" onRequestClose={() => setOpen(null)}>
        <SafeAreaView style={styles.viewer}>
          {open ? <Image source={{ uri: open.uri }} style={styles.full} contentFit="contain" /> : null}
          <View style={styles.viewerBar}>
            <Text style={styles.by}>By {open?.byName}</Text>
            <View style={styles.row}>
              <Button label="Download" onPress={() => open && download(open)} />
              <Button label="Close" variant="text" onPress={() => setOpen(null)} />
            </View>
          </View>
        </SafeAreaView>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  cell: { width: '32.5%', aspectRatio: 1 },
  thumb: { width: '100%', height: '100%', borderRadius: 6, backgroundColor: Colors.surface2 },
  viewer: { flex: 1, backgroundColor: Colors.ink },
  full: { flex: 1 },
  viewerBar: { padding: 16, gap: 8, backgroundColor: Colors.white },
  by: { color: Colors.muted },
  row: { flexDirection: 'row', gap: 8, alignItems: 'center' },
});
