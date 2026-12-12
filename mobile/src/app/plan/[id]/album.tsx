import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Linking, Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { Empty } from '@/components/state';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { Colors } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { useSession } from '@/lib/session';
import { downloadLink, uploadPhotos, usePlanAlbum, type AlbumPhoto } from '@/lib/album';
import { tripStore, type Photo } from '@/preview/trip';

/** STU-23: one album for the trip photos, newest first. */
export default function AlbumScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useSession();
  const me = session?.user.id ?? '';
  usePlanAlbum(id);
  const photos = tripStore
    .useSnapshot()
    .photos.filter((p) => p.planId === id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const [open, setOpen] = useState<Photo | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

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
    setUploading(true);
    try {
      const added = await uploadPhotos(id, me, result.assets);
      const skipped = result.assets.length - added;
      setMessage(
        `${added} ${added === 1 ? 'photo' : 'photos'} added.` +
          (skipped ? ` ${skipped} could not be uploaded: each photo can be up to 10 MB.` : ''),
      );
    } catch {
      setMessage('Could not upload the photos. Check your connection and try again.');
    } finally {
      setUploading(false);
    }
  }

  async function download(photo: Photo) {
    const path = (photo as AlbumPhoto).path;
    try {
      const url = await downloadLink(path);
      if (Platform.OS === 'web') {
        const link = document.createElement('a');
        link.href = url;
        link.click();
      } else {
        await Linking.openURL(url);
      }
    } catch {
      setMessage('Could not download the photo. Try again.');
    }
  }

  return (
    <Screen footer={photos.length ? <Button label="Upload photos" onPress={upload} loading={uploading} /> : null}>
      <Button label="Close" variant="text" onPress={() => router.back()} />
      <Text style={Type.title}>Trip album</Text>
      <Text style={Type.body}>Ask people before you share photos of them.</Text>
      {message ? <Notice>{message}</Notice> : null}
      {photos.length === 0 ? (
        <>
          <Empty title="No photos yet" body="Upload the photos of the trip so everyone who joined gets them." />
          <Button label="Upload photos" onPress={upload} loading={uploading} />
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
