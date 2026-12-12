import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Text } from 'react-native';

import { BackButton } from '@/components/back-button';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { Type } from '@/constants/typography';
import { supabase } from '@/lib/supabase';

export default function VerifyScreen() {
  const { email } = useLocalSearchParams<{ email: string }>();
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [resent, setResent] = useState(false);

  async function verify() {
    setError(null);
    setVerifying(true);
    // On success, the session changes and the layout opens the home screen.
    const { error: verifyError } = await supabase.auth.verifyOtp({
      email,
      token: code.trim(),
      type: 'email',
    });
    setVerifying(false);
    if (verifyError) setError('This code is wrong or expired. Try again or ask for a new one.');
  }

  async function resend() {
    setError(null);
    const { error: otpError } = await supabase.auth.signInWithOtp({ email });
    if (otpError) setError(otpError.message);
    else setResent(true);
  }

  return (
    <Screen
      footer={
        <Button
          label="Verify"
          onPress={verify}
          loading={verifying}
          disabled={code.trim().length < 6}
        />
      }>
      <BackButton onPress={() => router.back()} />
      <Text style={Type.title}>Check your email</Text>
      <Text style={Type.body}>We sent a code to {email}.</Text>
      <TextField
        label="CODE"
        value={code}
        onChangeText={(value) => setCode(value.replace(/\D/g, ''))}
        placeholder="123456"
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="one-time-code"
        maxLength={10}
        returnKeyType="done"
        onSubmitEditing={verify}
        error={error}
      />
      <Button
        label={resent ? 'Code sent again' : 'Send a new code'}
        variant="text"
        onPress={resend}
        disabled={resent}
      />
    </Screen>
  );
}
