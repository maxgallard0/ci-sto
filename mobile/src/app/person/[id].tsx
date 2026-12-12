import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/avatar';
import { Badge } from '@/components/badge';
import { BackButton } from '@/components/back-button';
import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { ErrorState, Loading } from '@/components/state';
import { Colors, Fonts } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { acceptCerchia, loadCerchia, relationTo, removeCerchia, requestCerchia } from '@/lib/cerchia';
import { useSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';
import { useLoad } from '@/lib/use-load';

function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/cerchia');
}

/** Another person's profile, with the Cerchia action. */
export default function PersonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const { data, error, loading, reload } = useLoad(
    useCallback(async () => {
      const [profile, cerchia] = await Promise.all([
        supabase.from('profiles').select('id, full_name, university, interests, avatar_url').eq('id', id).single(),
        loadCerchia(me),
      ]);
      if (profile.error) throw profile.error;
      return { profile: profile.data, relation: relationTo(cerchia, id) };
    }, [id, me]),
  );
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function act(action: () => Promise<unknown>) {
    setBusy(true);
    setMessage(null);
    try {
      await action();
    } catch {
      setMessage('Something went wrong. Try again.');
    }
    setBusy(false);
    await reload();
  }

  if (loading && !data) {
    return (
      <Screen>
        <Loading />
      </Screen>
    );
  }
  if (error || !data) {
    return (
      <Screen>
        <BackButton onPress={goBack} />
        <ErrorState message={error ?? 'This profile is not available.'} onRetry={reload} />
      </Screen>
    );
  }

  const { profile, relation } = data;
  const isMe = id === me;

  let footer: React.ReactNode = null;
  if (!isMe) {
    if (relation === 'none') footer = <Button label="Add to Cerchia" onPress={() => act(() => requestCerchia(id))} loading={busy} />;
    if (relation === 'received') footer = <Button label="Accept Cerchia request" onPress={() => act(() => acceptCerchia(id, me))} loading={busy} />;
    if (relation === 'sent') footer = <Button label="Cancel request" variant="text" onPress={() => act(() => removeCerchia(id, me))} />;
    if (relation === 'cerchia') footer = <Button label="Remove from Cerchia" variant="text" onPress={() => act(() => removeCerchia(id, me))} />;
  }

  return (
    <Screen footer={footer}>
      <BackButton onPress={goBack} />
      <View style={styles.head}>
        <Avatar id={id} name={profile.full_name} photo={profile.avatar_url} size={72} />
        <Text style={Type.title}>{profile.full_name ?? 'New member'}</Text>
        {profile.university ? <Text style={styles.meta}>{profile.university}</Text> : null}
        {relation === 'cerchia' ? <Badge label="In your Cerchia" tone="lime" /> : null}
        {relation === 'sent' ? <Badge label="Request sent" /> : null}
        {relation === 'received' ? <Badge label="Wants to join your Cerchia" /> : null}
        {isMe ? <Badge label="This is you" tone="soft" /> : null}
      </View>
      {message ? <Notice>{message}</Notice> : null}
      {profile.interests?.length ? (
        <View style={styles.interests}>
          <Text style={Type.eyebrow}>Interests</Text>
          <View style={styles.row}>
            {profile.interests.map((interest: string) => (
              <Badge key={interest} label={interest} tone="soft" />
            ))}
          </View>
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  head: { gap: 8, alignItems: 'flex-start' },
  meta: { fontFamily: Fonts.body, fontSize: 15, color: Colors.muted },
  interests: { gap: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
});
