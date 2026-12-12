/**
 * Group decisions: quick polls (STU-20), questions with a decision (ORG-10),
 * activity votes (ORG-06, ORG-08, ORG-11), the group budget (ORG-03) and the
 * pinned ice-breaker (STU-19 #3, ORG-20 #4). Saved in Supabase: src/lib/group.ts
 * loads them into this store.
 */
import { createPreviewStore } from '@/preview/store';

export type PollKind = 'choice' | 'activities' | 'budget';
export type PollOption = { id: string; label: string; by: string | null };

export type Poll = {
  id: string;
  planId: string;
  kind: PollKind;
  question: string;
  options: PollOption[];
  /** "I'll skip this one" (STU-20 #3). */
  allowSkip: boolean;
  /** ISO date and time, or null for no deadline. */
  deadline: string | null;
  /** How many options one person can pick. */
  maxPicks: number;
  votes: Record<string, string[] | 'skip'>;
  /** ORG-03: maximum budget per person in cents. Shown without names. */
  budgets: Record<string, number>;
  /** ORG-03: my own answer. Only I see it. */
  myBudget: number | null;
  reminded: string | null;
  closedAt: string | null;
  chosenId: string | null;
  createdBy: string;
  createdAt: string;
};

type State = { polls: Poll[]; icebreakers: Record<string, string> };

export const groupStore = createPreviewStore<State>({ polls: [], icebreakers: {} });

export function usePolls(planId: string) {
  return groupStore.useSnapshot().polls.filter((p) => p.planId === planId);
}

export function isClosed(poll: Poll, now = Date.now()) {
  return Boolean(poll.closedAt) || (poll.deadline !== null && new Date(poll.deadline).getTime() <= now);
}

/** Options with their votes, most votes first. */
export function results(poll: Poll) {
  const counts = new Map(poll.options.map((o) => [o.id, 0]));
  let skipped = 0;
  for (const v of Object.values(poll.votes)) {
    if (v === 'skip') skipped++;
    else v.forEach((id) => counts.set(id, (counts.get(id) ?? 0) + 1));
  }
  const ranked = poll.options.map((o) => ({ ...o, votes: counts.get(o.id) ?? 0 })).sort((a, b) => b.votes - a.votes);
  return { ranked, skipped, voters: Object.keys(poll.votes).length };
}

export function winner(poll: Poll) {
  if (poll.chosenId) return poll.options.find((o) => o.id === poll.chosenId) ?? null;
  const top = results(poll).ranked[0];
  return top && top.votes > 0 ? top : null;
}

export const DEADLINES = [
  { label: 'No deadline', hours: null },
  { label: 'In 1 hour', hours: 1 },
  { label: 'In 3 hours', hours: 3 },
  { label: 'In 1 day', hours: 24 },
] as const;

export function timeLeft(deadline: string, now = Date.now()) {
  const ms = new Date(deadline).getTime() - now;
  if (ms <= 0) return 'Closed';
  const minutes = Math.round(ms / 60000);
  if (minutes < 60) return `${minutes} min left`;
  const hours = Math.round(minutes / 60);
  return hours < 24 ? `${hours} h left` : `${Math.round(hours / 24)} days left`;
}
