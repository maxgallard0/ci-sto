import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { useSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';

type Profile = { full_name: string | null; university: string | null };

/** Placeholder home: shows the profile and lets the Student set their name. */
export default function HomeScreen() {
  const { session } = useSession();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const userId = session?.user.id;

  useEffect(() => {
    if (!userId) return;
    supabase
      .from('profiles')
      .select('full_name, university')
      .eq('id', userId)
      .single()
      .then(({ data }) => {
        setProfile(data);
        setName(data?.full_name ?? '');
      });
  }, [userId]);

  async function saveName() {
    if (!userId) return;
    setSaving(true);
    setError(null);
    const { data, error: updateError } = await supabase
      .from('profiles')
      .update({ full_name: name.trim() })
      .eq('id', userId)
      .select('full_name, university')
      .single();
    setSaving(false);
    if (updateError) setError('Could not save your name. Try again.');
    else setProfile(data);
  }

  return (
    <Screen footer={<Button label="Sign out" variant="text" onPress={() => supabase.auth.signOut()} />}>
      <Text style={Type.eyebrow}>You&apos;re in</Text>
      <Text style={Type.title}>
        {profile?.full_name ? `Ciao, ${profile.full_name}` : 'Welcome to Ci sto'}
      </Text>
      <View style={styles.card}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{session?.user.email}</Text>
        <Text style={styles.label}>University</Text>
        <Text style={styles.value}>{profile?.university ?? '…'}</Text>
      </View>
      <TextField
        label="YOUR NAME"
        value={name}
        onChangeText={setName}
        placeholder="First and last name"
        autoComplete="name"
        textContentType="name"
        maxLength={80}
        error={error}
      />
      <Button
        label="Save"
        onPress={saveName}
        loading={saving}
        disabled={name.trim().length === 0 || name.trim() === profile?.full_name}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 4,
  },
  label: { fontFamily: Fonts.body, fontSize: 12, color: Colors.muted, marginTop: 6 },
  value: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
});
