import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/avatar';
import { InterestsEditor } from '@/components/interests-editor';
import { NeedsEditor } from '@/components/needs-editor';
import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { ErrorState, Loading } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { ComebackOffers } from '@/components/comeback';
import { MyRewards } from '@/components/my-rewards';
import { answered, QUESTIONS } from '@/lib/quiz';
import { getMyProfile, removeMyPhoto, setMyPhoto, updateMyName, type MyProfile } from '@/lib/profile';
import { useSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';
import { useLoad } from '@/lib/use-load';

/** Profile: the Student's photo, name, email and university. */
export default function ProfileScreen() {
  const { session } = useSession();
  const userId = session?.user.id ?? '';
  const { data, error, loading, reload } = useLoad(useCallback(() => getMyProfile(userId), [userId]));
  // The latest saved profile, after an edit on this screen.
  const [saved, setSaved] = useState<MyProfile | null>(null);
  const profile = saved ?? data;
  // null means "not edited yet": the field shows the saved name.
  const [draftName, setDraftName] = useState<string | null>(null);
  const name = draftName ?? profile?.full_name ?? '';
  const [busy, setBusy] = useState<'name' | 'photo' | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [nameError, setNameError] = useState<string | null>(null);

  async function saveName() {
    setBusy('name');
    setNameError(null);
    setMessage(null);
    try {
      setSaved(await updateMyName(userId, name.trim()));
      setDraftName(null);
      setMessage('Name saved.');
    } catch {
      setNameError('Could not save your name. Try again.');
    } finally {
      setBusy(null);
    }
  }

  async function pickPhoto() {
    setMessage(null);
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setMessage('Allow Ci sto to use your photos in the phone settings to add a profile photo.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.6,
    });
    if (result.canceled || !result.assets[0]) return;
    setBusy('photo');
    try {
      setSaved(await setMyPhoto(userId, result.assets[0], profile?.avatar_url ?? null));
      setMessage('Photo saved.');
    } catch (e) {
      setMessage(
        e instanceof Error && e.message === 'too-big'
          ? 'This photo is too big. Choose one under 2 MB.'
          : 'Could not save the photo. Try again.',
      );
    } finally {
      setBusy(null);
    }
  }

  async function deletePhoto() {
    setBusy('photo');
    setMessage(null);
    try {
      setSaved(await removeMyPhoto(userId, profile?.avatar_url ?? null));
      setMessage('Photo removed.');
    } catch {
      setMessage('Could not remove the photo. Try again.');
    } finally {
      setBusy(null);
    }
  }

  if (loading && !profile)
    return (
      <Screen>
        <Loading />
      </Screen>
    );
  if (error || !profile)
    return (
      <Screen>
        <ErrorState message={error ?? 'Could not load your profile.'} onRetry={reload} />
      </Screen>
    );

  return (
    <Screen footer={<Button label="Sign out" variant="text" onPress={() => supabase.auth.signOut()} />}>
      <Text style={Type.title}>Profile</Text>
      <View style={styles.photoRow}>
        <Avatar id={userId} name={profile.full_name} photo={profile.avatar_url} size={96} />
        <View style={styles.photoActions}>
          <Button
            label={profile.avatar_url ? 'Change photo' : 'Add a photo'}
            variant="secondary"
            onPress={pickPhoto}
            loading={busy === 'photo'}
            disabled={busy !== null}
          />
          {profile.avatar_url ? (
            <Button label="Remove photo" variant="text" onPress={deletePhoto} disabled={busy !== null} />
          ) : (
            <Text style={styles.hint}>A real photo helps people in a plan recognise you.</Text>
          )}
        </View>
      </View>
      {message ? <Notice>{message}</Notice> : null}
      <TextField
        label="YOUR NAME"
        value={name}
        onChangeText={setDraftName}
        placeholder="First and last name"
        autoComplete="name"
        textContentType="name"
        maxLength={80}
        error={nameError}
      />
      <Button
        label="Save name"
        variant="secondary"
        onPress={saveName}
        loading={busy === 'name'}
        disabled={busy !== null || name.trim().length === 0 || name.trim() === profile.full_name}
      />
      <View style={styles.card}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{session?.user.email}</Text>
        <View style={styles.divider} />
        <Text style={styles.label}>University</Text>
        <Text style={styles.value}>{profile.university ?? 'Not set'}</Text>
        <Text style={styles.hint}>It comes from your university email.</Text>
      </View>
      <InterestsEditor
        userId={userId}
        saved={profile.interests ?? []}
        onSaved={(interests) => setSaved({ ...profile, interests })}
      />
      {/* STU-01 */}
      <View style={styles.card}>
        <Text style={styles.label}>This or that</Text>
        <Text style={styles.value}>
          {answered(profile.this_or_that)
            ? QUESTIONS.map((q, i) =>
                profile.this_or_that[i] === 'a' || profile.this_or_that[i] === 'b'
                  ? q[profile.this_or_that[i] as 'a' | 'b']
                  : null,
              )
                .filter(Boolean)
                .join(' · ')
            : 'Answer 5 quick questions to see who on a trip is like you.'}
        </Text>
        <Button
          label={answered(profile.this_or_that) ? 'Answer again' : 'Answer 5 quick questions'}
          variant="text"
          onPress={() => router.push('/quiz')}
        />
      </View>
      <NeedsEditor />
      <MyRewards />
      <ComebackOffers me={userId} />
      <Button label="See the app as a Partner (preview)" variant="text" onPress={() => router.push('/partner')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  photoRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  photoActions: { flex: 1, gap: 6, alignItems: 'flex-start' },
  hint: { fontFamily: Fonts.body, fontSize: 13, color: Colors.muted },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 4,
  },
  divider: { height: 1, backgroundColor: Colors.line, marginVertical: 8 },
  label: { fontFamily: Fonts.body, fontSize: 12, color: Colors.muted },
  value: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
});
