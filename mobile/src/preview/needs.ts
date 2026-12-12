/**
 * Preview data for ORG-07: food needs and allergies on my profile, and the
 * days I arrive and leave for each trip. Not saved in Supabase yet.
 */
import { createPreviewStore } from '@/preview/store';

export const DIETS = ['Vegetarian', 'Vegan', 'Gluten free', 'Lactose free', 'Halal', 'Kosher'] as const;

export type Needs = { diets: string[]; allergies: string };
export type TripDates = { arrive: string; leave: string };

type State = { mine: Needs; dates: Record<string, TripDates> };

export const needsStore = createPreviewStore<State>({ mine: { diets: [], allergies: '' }, dates: {} });

/** Example needs for other people, so the Organizer's summary looks like a real group. */
export function exampleNeeds(index: number): Needs {
  if (index % 4 === 0) return { diets: ['Vegetarian'], allergies: '' };
  if (index % 4 === 2) return { diets: [], allergies: 'Nuts' };
  return { diets: [], allergies: '' };
}

/** "1 vegetarian · 1 nut allergy" */
export function summarizeNeeds(all: Needs[]) {
  const counts = new Map<string, number>();
  for (const n of all) {
    for (const d of n.diets) counts.set(d.toLowerCase(), (counts.get(d.toLowerCase()) ?? 0) + 1);
    for (const a of n.allergies.split(',').map((x) => x.trim()).filter(Boolean)) {
      const key = `${a.toLowerCase()} allergy`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }
  return [...counts.entries()].map(([k, n]) => `${n} ${k}`);
}
