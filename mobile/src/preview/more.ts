/**
 * Cache for STU-12 rewards, STU-14 saving plan, STU-21 routes and ORG-17 photos and
 * videos of places. Saved in Supabase: src/lib/extras.ts loads them into this store.
 */
import { createPreviewStore } from '@/preview/store';

export type Habit = { id: string; name: string; monthlyCents: number; done: boolean };
export type Reward = { id: string; text: string; endsAt: string; nextText: string; nextAt: string | null };
export type Route = { id: string; theme: string; stops: string[]; people: Record<string, string>; createdBy: string };
export type Media = { uri: string; kind: 'image' | 'video' };

type State = {
  /** STU-14, per plan. */
  habits: Record<string, Habit[]>;
  /** STU-12, per plan. */
  rewards: Record<string, Reward>;
  /** STU-12 #2: rewards I got. */
  myRewards: { planId: string; planTitle: string; text: string; at: string }[];
  /** STU-21, per plan. */
  routes: Record<string, Route[]>;
  /** STU-21 #3: the stop I am at, per route. */
  progress: Record<string, number>;
  /** ORG-17, per place id. */
  media: Record<string, Media[]>;
};

export const moreStore = createPreviewStore<State>({
  habits: {},
  rewards: {},
  myRewards: [],
  routes: {},
  progress: {},
  media: {},
});

export function setMore(update: (s: State) => State) {
  moreStore.set(update);
}

/** STU-14 #1: weeks from today until the trip, at least 1. */
export function weeksUntil(fromIso: string, toIso: string) {
  const [y1, m1, d1] = fromIso.split('-').map(Number);
  const [y2, m2, d2] = toIso.split('-').map(Number);
  const days = (Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000;
  return Math.max(1, Math.ceil(days / 7));
}

/** STU-14 #2: months until the trip, from 1 to 6, used for "Pause X for N months". */
export function monthsUntil(fromIso: string, toIso: string) {
  return Math.min(6, Math.max(1, Math.floor(weeksUntil(fromIso, toIso) / 4)));
}

/** STU-12: "2 h 14 min left" or "3 days left". */
export function countdown(endsAt: string, now = Date.now()) {
  const ms = new Date(endsAt).getTime() - now;
  if (ms <= 0) return null;
  const min = Math.floor(ms / 60000);
  if (min < 60) return `${min} min left`;
  const h = Math.floor(min / 60);
  if (h < 48) return `${h} h ${min % 60} min left`;
  return `${Math.floor(h / 24)} days left`;
}

/** STU-21 #3: Google Maps walking directions between two stops. */
export function walkUrl(from: string, to: string, city: string) {
  const q = (s: string) => encodeURIComponent(`${s}, ${city}`);
  return `https://www.google.com/maps/dir/?api=1&origin=${q(from)}&destination=${q(to)}&travelmode=walking`;
}
