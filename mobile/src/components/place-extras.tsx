import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';
import * as Linking from 'expo-linking';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Notice } from '@/components/notice';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { moreStore, setMore, type PlaceInfo } from '@/preview/more';
import { WEEKDAYS, type Weekday } from '@/preview/partner';

const EMPTY: PlaceInfo = { bookingUrl: '', closed: [], free: [] };

/**
 * ORG-04: "Book ahead" with a link, and the days a place is closed or free.
 * ORG-17: photos and short videos of the place, with a reminder to ask people in them first.
 */
export function PlaceExtras({ placeId, isOrganizer }: { placeId: string; isOrganizer: boolean }) {
  const { placeInfo, media } = moreStore.useSnapshot();
  const info = placeInfo[placeId] ?? EMPTY;
  const items = media[placeId] ?? [];
  const [editing, setEditing] = useState(false);
  const [url, setUrl] = useState(info.bookingUrl);
  const [message, setMessage] = useState<string | null>(null);

  const setInfo = (patch: Partial<PlaceInfo>) =>
    setMore((s) => ({
      ...s,
      placeInfo: { ...s.placeInfo, [placeId]: { ...(s.placeInfo[placeId] ?? EMPTY), ...patch } },
    }));
  const toggle = (key: 'closed' | 'free', day: Weekday) =>
    setInfo({ [key]: info[key].includes(day) ? info[key].filter((d) => d !== day) : [...info[key], day] });

  async function addMedia() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return setMessage('Allow Ci sto to use your photos in the phone settings.');
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'],
      allowsMultipleSelection: true,
      selectionLimit: 6,
      videoMaxDuration: 30,
      quality: 0.8,
    });
    if (result.canceled) return;
    const added = result.assets.map((a) => ({
      uri: a.uri,
      kind: a.type === 'video' ? ('video' as const) : ('image' as const),
    }));
    setMore((s) => ({ ...s, media: { ...s.media, [placeId]: [...(s.media[placeId] ?? []), ...added] } }));
    // ORG-17 #3
    setMessage('Added. If other people are in it, ask them before you share it with the group.');
  }

  function saveUrl() {
    const value = url.trim();
    if (value && !/^https?:\/\/\S+\.\S+/.test(value)) return setMessage('Write the full link, starting with https://');
    setInfo({ bookingUrl: value });
    setEditing(false);
    setMessage(null);
  }

  return (
    <View style={styles.wrap}>
      {info.bookingUrl ? (
        <View style={styles.row}>
          <Badge label="Book ahead" tone="ink" />
          <Button label="Open the booking page" variant="text" onPress={() => Linking.openURL(info.bookingUrl)} />
        </View>
      ) : null}
      {info.closed.length ? <Text style={styles.meta}>Closed on {info.closed.join(', ')}</Text> : null}
      {info.free.length ? <Text style={styles.meta}>Free on {info.free.join(', ')}</Text> : null}

      {items.length ? (
        <View style={styles.media}>
          {items.map((m) =>
            m.kind === 'image' ? (
              <Image key={m.uri} source={{ uri: m.uri }} style={styles.thumb} contentFit="cover" />
            ) : (
              <View key={m.uri} style={[styles.thumb, styles.video]}>
                <Text style={styles.videoText}>Video</Text>
              </View>
            ),
          )}
        </View>
      ) : null}

      {isOrganizer ? (
        <>
          <Button label="Add photo or video" variant="text" onPress={addMedia} />
          <Button
            label={editing ? 'Done' : 'Booking and opening days'}
            variant="text"
            onPress={() => (editing ? saveUrl() : setEditing(true))}
          />
          {editing ? (
            <View style={styles.form}>
              <TextField
                label="BOOKING LINK (IF IT NEEDS ONE)"
                value={url}
                onChangeText={setUrl}
                placeholder="https://"
                autoCapitalize="none"
                keyboardType="url"
              />
              <Text style={styles.label}>CLOSED ON</Text>
              <View style={styles.row}>
                {WEEKDAYS.map((d) => (
                  <Chip key={d} label={d} selected={info.closed.includes(d)} onPress={() => toggle('closed', d)} />
                ))}
              </View>
              <Text style={styles.label}>FREE ENTRY ON</Text>
              <View style={styles.row}>
                {WEEKDAYS.map((d) => (
                  <Chip key={d} label={d} selected={info.free.includes(d)} onPress={() => toggle('free', d)} />
                ))}
              </View>
            </View>
          ) : null}
        </>
      ) : null}
      {message ? <Notice>{message}</Notice> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 6 },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  form: { gap: 10 },
  label: { fontFamily: Fonts.bodyExtraBold, fontSize: 13, color: Colors.muted, letterSpacing: 0.3 },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
  media: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  thumb: { width: 88, height: 88, borderRadius: Radius.sm },
  video: { backgroundColor: Colors.ink, alignItems: 'center', justifyContent: 'center' },
  videoText: { fontFamily: Fonts.bodyBold, fontSize: 13, color: Colors.white },
});
