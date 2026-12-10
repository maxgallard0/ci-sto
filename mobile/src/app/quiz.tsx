import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { QUESTIONS, saveAnswers, type Answer } from '@/lib/quiz';
import { useSession } from '@/lib/session';

/** STU-01 #1 and #2: one question at a time, two options, how many are left, and skip. */
export default function QuizScreen() {
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const index = answers.length;
  const done = index >= QUESTIONS.length;

  async function answer(value: Answer) {
    const next = [...answers, value];
    setAnswers(next);
    if (next.length < QUESTIONS.length) return;
    setSaving(true);
    try {
      await saveAnswers(me, next);
      router.back();
    } catch {
      setError('Could not save your answers. Try again.');
      setAnswers(next.slice(0, -1));
    } finally {
      setSaving(false);
    }
  }

  const question = QUESTIONS[Math.min(index, QUESTIONS.length - 1)];
  const left = QUESTIONS.length - index;

  return (
    <Screen>
      <Button label="Close" variant="text" onPress={() => router.back()} />
      <Text style={Type.eyebrow}>{done ? 'Saving' : `${left} of ${QUESTIONS.length} left`}</Text>
      <Text style={Type.title}>{question.q}</Text>
      <View style={styles.options}>
        {(['a', 'b'] as const).map((key) => (
          <Pressable
            key={key}
            accessibilityRole="button"
            disabled={saving || done}
            onPress={() => answer(key)}
            style={({ pressed }) => [styles.option, pressed && styles.pressed]}>
            <Text style={styles.optionText}>{question[key]}</Text>
          </Pressable>
        ))}
      </View>
      <Button label="Skip" variant="text" onPress={() => answer('')} disabled={saving || done} />
      <Text style={styles.meta}>On a trip, you see how many people answered like you.</Text>
      {error ? <Notice>{error}</Notice> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  options: { gap: 12 },
  option: {
    minHeight: 96,
    borderRadius: Radius.lg,
    borderWidth: 2,
    borderColor: Colors.ink,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  pressed: { backgroundColor: Colors.limeTint },
  optionText: { fontFamily: Fonts.display, fontSize: 24, color: Colors.ink, textAlign: 'center' },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
});
