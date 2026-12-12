import { supabase } from '@/lib/supabase';

/** STU-01: five "this or that" questions. An answer is 'a', 'b' or '' (skipped). */
export const QUESTIONS = [
  { q: 'Beach or mountain?', a: 'Beach', b: 'Mountain' },
  { q: 'Skiing or a book by the fireplace?', a: 'Skiing', b: 'A book by the fireplace' },
  { q: 'Early bird or night owl?', a: 'Early bird', b: 'Night owl' },
  { q: 'Museum or street food tour?', a: 'Museum', b: 'Street food tour' },
  { q: 'Plan every hour or see what happens?', a: 'Plan every hour', b: 'See what happens' },
] as const;

export type Answer = 'a' | 'b' | '';

/** People with at least this many equal answers are a match. */
export const MATCH_AT = 3;

export async function saveAnswers(userId: string, answers: Answer[]) {
  const { error } = await supabase.from('profiles').update({ this_or_that: answers }).eq('id', userId);
  if (error) throw error;
}

export function answered(answers: string[] | null | undefined) {
  return (answers ?? []).some((a) => a === 'a' || a === 'b');
}

/** Labels of the answers two people share. */
export function sharedAnswers(mine: string[] | null | undefined, theirs: string[] | null | undefined) {
  const out: string[] = [];
  QUESTIONS.forEach((question, i) => {
    const a = mine?.[i];
    if ((a === 'a' || a === 'b') && theirs?.[i] === a) out.push(question[a]);
  });
  return out;
}

/** STU-01 #3: how many people I match with, and the answers I share with the most people. */
export function groupMatch(mine: string[], others: (string[] | null | undefined)[]) {
  const counts = new Map<string, number>();
  let matches = 0;
  for (const theirs of others) {
    const shared = sharedAnswers(mine, theirs);
    if (shared.length >= MATCH_AT) matches += 1;
    for (const label of shared) counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  const top = [...counts.entries()].sort((x, y) => y[1] - x[1]).slice(0, 3);
  return { matches, top };
}
