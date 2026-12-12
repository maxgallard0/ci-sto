import { router } from 'expo-router';
import { useState } from 'react';
import { Text } from 'react-native';

import { BackButton } from '@/components/back-button';
import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { Type } from '@/constants/typography';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { isEmail, isUniversityEmail, normalizeEmail } from '@/lib/university-email';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  async function sendCode() {
    const value = normalizeEmail(email);
    if (!isEmail(value)) {
      setError('Enter a valid email.');
      return;
    }
    setError(null);
    setSending(true);
    try {
      if (!(await isUniversityEmail(value))) {
        setError('Use your university email, for example name@mail.polimi.it.');
        return;
      }
      const { error: otpError } = await supabase.auth.signInWithOtp({
        email: value,
        options: { shouldCreateUser: true },
      });
      if (otpError) {
        setError(otpError.message);
        return;
      }
      router.push({ pathname: '/verify', params: { email: value } });
    } catch {
      setError('Something went wrong. Check your connection and try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <Screen
      footer={
        <Button
          label="Send code"
          onPress={sendCode}
          loading={sending}
          disabled={!isSupabaseConfigured || email.trim().length === 0}
        />
      }>
      <BackButton onPress={() => router.back()} />
      <Text style={Type.title}>Sign in with your university email</Text>
      <Text style={Type.body}>We send you a code. No password needed.</Text>
      {!isSupabaseConfigured ? (
        <Notice>The app is not connected to Supabase yet. Add mobile/.env first.</Notice>
      ) : null}
      <TextField
        label="UNIVERSITY EMAIL"
        value={email}
        onChangeText={setEmail}
        placeholder="name@mail.polimi.it"
        autoCapitalize="none"
        autoComplete="email"
        autoCorrect={false}
        keyboardType="email-address"
        textContentType="emailAddress"
        returnKeyType="send"
        onSubmitEditing={sendCode}
        error={error}
      />
    </Screen>
  );
}
