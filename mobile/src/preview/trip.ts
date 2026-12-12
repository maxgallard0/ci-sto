/**
 * Preview data for the trip itself: tips and places (STU-15, STU-16, STU-17,
 * ORG-15, ORG-16), shared costs (STU-22, ORG-22), the photo album (STU-23)
 * and the rating of a place (ORG-23). Not saved in Supabase yet.
 */
import { createPreviewStore } from '@/preview/store';
import { newId } from '@/preview/plan-extras';
import type { Weekday } from '@/preview/partner';

export const TIP_KINDS = ['Eat', 'Go out', 'See', 'Do'] as const;
export type TipKind = (typeof TIP_KINDS)[number];

export type Tip = {
  id: string;
  city: string;
  name: string;
  comment: string;
  where: string;
  kind: TipKind;
  byId: string;
  byName: string;
  createdAt: string;
};

export type Place = {
  id: string;
  planId: string;
  name: string;
  where: string;
  note: string;
  byName: string;
  tipId: string | null;
  /** ORG-04 */
  bookingUrl: string;
  closed: Weekday[];
  free: Weekday[];
};

export type Cost = {
  id: string;
  planId: string;
  paidBy: string;
  amountCents: number;
  description: string;
  sharedWith: string[];
  /** People who paid back their share. */
  settled: string[];
  createdAt: string;
};

export type Photo = { id: string; planId: string; uri: string; byName: string; createdAt: string };

export type Rating = { score: 1 | 2 | 3 | 4 | 5; place: string; review: string; at: string };
export type Report = { place: string; text: string; at: string };

type State = {
  tips: Tip[];
  places: Place[];
  asked: Record<string, string>;
  recommendations: Record<string, { byId: string; text: string; at: string }[]>;
  costs: Cost[];
  photos: Photo[];
  ratings: Record<string, Rating>;
  reports: Record<string, Report[]>;
};

export const tripStore = createPreviewStore<State>({
  tips: [],
  places: [],
  asked: {},
  recommendations: {},
  costs: [],
  photos: [],
  ratings: {},
  reports: {},
});

export { newId };

/** https link that opens the phone's map app on iPhone, Android and web. */
export function mapsUrl(name: string, where: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([name, where].filter(Boolean).join(', '))}`;
}

/** Equal split of every cost. Returns how much each person is owed (+) or owes (-), in cents. */
export function balances(costs: Cost[]) {
  const net = new Map<string, number>();
  const add = (id: string, cents: number) => net.set(id, (net.get(id) ?? 0) + cents);
  for (const c of costs) {
    if (!c.sharedWith.length) continue;
    const share = Math.floor(c.amountCents / c.sharedWith.length);
    const rest = c.amountCents - share * c.sharedWith.length;
    c.sharedWith.forEach((id, i) => {
      if (id === c.paidBy || c.settled.includes(id)) return;
      const owed = share + (i === 0 ? rest : 0);
      add(id, -owed);
      add(c.paidBy, owed);
    });
  }
  return net;
}

/** Who pays whom, with as few payments as possible. */
export function settle(net: Map<string, number>) {
  const debtors = [...net].filter(([, v]) => v < 0).map(([id, v]) => ({ id, v: -v }));
  const creditors = [...net].filter(([, v]) => v > 0).map(([id, v]) => ({ id, v }));
  const payments: { from: string; to: string; cents: number }[] = [];
  debtors.sort((a, b) => b.v - a.v);
  creditors.sort((a, b) => b.v - a.v);
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const cents = Math.min(debtors[i].v, creditors[j].v);
    if (cents > 0) payments.push({ from: debtors[i].id, to: creditors[j].id, cents });
    debtors[i].v -= cents;
    creditors[j].v -= cents;
    if (debtors[i].v === 0) i++;
    if (creditors[j].v === 0) j++;
  }
  return payments;
}
