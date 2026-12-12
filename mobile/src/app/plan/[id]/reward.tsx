import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { Colors, Fonts } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { startReward, stopReward, usePlanReward } from '@/lib/extras';
import { moreStore } from '@/preview/more';

const DURATIONS = [
  { label: '2 hours', hours: 2 },
  { label: '24 hours', hours: 24 },
  { label: '3 days', hours: 72 },
];

/** STU-12: the Organizer sets a time-bound reward for saying "Ci sto" now, and the next one. */
export default function RewardScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  usePlanReward(id);
  const current = moreStore.useSnapshot().rewards[id];
  const [textInput, setText] = useState<string | null>(null);
  const [hours, setHours] = useState(2);
  const [nextInput, setNextText] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const text = textInput ?? current?.text ?? '';
  const nextText = nextInput ?? current?.nextText ?? '';

  async function act(action: () => Promise<void>) {
    setBusy(true);
    setMessage(null);
    try {
      await action();
      router.back();
    } catch (e) {
      setMessage((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  function save() {
    if (text.trim().length < 3) return setMessage('Write the reward, for example "a free beer crawl".');
    const endsAt = new Date(Date.now() + hours * 3600000).toISOString();
    act(() => startReward(id, text.trim(), endsAt, nextText.trim()));
  }

  const stop = () => act(() => stopReward(id));

  return (
    <Screen footer={<Button label="Start the reward" onPress={save} loading={busy} />}>
      <Button label="Cancel" variant="text" onPress={() => router.back()} />
      <Notice>Who pays for the reward is an open question.</Notice>
      <Text style={Type.title}>Reward for joining now</Text>
      <Text style={Type.body}>Students who say &quot;Ci sto&quot; before the time ends get it.</Text>
      <TextField label="REWARD" value={text} onChangeText={setText} placeholder="A free beer crawl" maxLength={80} />
      <Text style={styles.label}>HOW LONG</Text>
      <View style={styles.chips}>
        {DURATIONS.map((d) => (
          <Chip key={d.label} label={d.label} selected={hours === d.hours} onPress={() => setHours(d.hours)} />
        ))}
      </View>
      <TextField
        label="NEXT REWARD (OPTIONAL)"
        value={nextText}
        onChangeText={setNextText}
        placeholder="20% off your next trip"
        maxLength={80}
      />
      {message ? <Notice>{message}</Notice> : null}
      {current ? <Button label="Stop the reward" variant="text" onPress={stop} /> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: { fontFamily: Fonts.bodyExtraBold, fontSize: 13, color: Colors.muted, letterSpacing: 0.3 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
