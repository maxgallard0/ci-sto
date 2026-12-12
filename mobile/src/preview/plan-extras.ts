/**
 * Types and cache for the plan's extras.
 * Saved in Supabase: spending style (ORG-01, on the plan), group OK (ORG-05, src/lib/extras.ts)
 * and shared changes (ORG-19, src/lib/plan-data.ts).
 * Still a preview, in memory on this phone: the deposit (ORG-12, ORG-13; no real payments
 * while conflict C-02 is open) and Partner offers (PAR-02).
 */
import { createPreviewStore } from '@/preview/store';

// ORG-01 ---------------------------------------------------------------------

export const SPEND_LABELS = [
  'Spend on food, save on sights',
  'Save on transport, sleep in luxury',
  'Spend on nights out, save on sleep',
  'Spend on culture, save on food',
] as const;

export type SpendOption = { id: string; name: string; label: string; priceCents: number | null };
export type SpendStyle = { label: string; options: SpendOption[] };

// ORG-05 ---------------------------------------------------------------------

export type AgreementPart = 'dates' | 'days' | 'budget' | 'stay';
export const AGREEMENT_PARTS: { key: AgreementPart; label: string }[] = [
  { key: 'dates', label: 'Dates' },
  { key: 'days', label: 'Number of days' },
  { key: 'budget', label: 'Budget per person' },
  { key: 'stay', label: 'Type of stay' },
];
export type AgreementAnswer = { kind: 'ok' } | { kind: 'change'; part: AgreementPart; comment: string };
export type Agreement = {
  sentAt: string;
  dates: string;
  days: number;
  budgetCents: number | null;
  stay: string;
  answers: Record<string, AgreementAnswer>;
  reminded: Record<string, string>;
  closedAt: string | null;
};

// ORG-12, ORG-13 -------------------------------------------------------------

export type Deposit = {
  amountCents: number;
  deadline: string;
  paid: Record<string, string>;
  reminded: Record<string, string>;
};

// ORG-19 ---------------------------------------------------------------------

export type ChangeKind = 'dates' | 'place' | 'time' | 'other';
export const CHANGE_KINDS: { key: ChangeKind; label: string; big: boolean }[] = [
  { key: 'dates', label: 'Dates', big: true },
  { key: 'place', label: 'Place', big: true },
  { key: 'time', label: 'Time', big: false },
  { key: 'other', label: 'Something else', big: false },
];
export type PlanChange = {
  id: string;
  kind: ChangeKind;
  before: string;
  after: string;
  note: string;
  big: boolean;
  at: string;
  answers: Record<string, 'in' | 'out'>;
};

// PAR-02 ---------------------------------------------------------------------

export type PartnerOffer = {
  id: string;
  planId: string;
  planTitle: string;
  partnerName: string;
  title: string;
  details: string;
  priceCents: number | null;
  minPeople: number | null;
  createdAt: string;
};

// Store ----------------------------------------------------------------------

export type PlanExtras = {
  style?: SpendStyle;
  agreement?: Agreement;
  deposit?: Deposit;
  changes?: PlanChange[];
};

type State = {
  plans: Record<string, PlanExtras>;
  offers: PartnerOffer[];
  partnerName: string;
};

export const extrasStore = createPreviewStore<State>({ plans: {}, offers: [], partnerName: 'Hostel Alpina' });

export function useExtras(planId: string): PlanExtras {
  return extrasStore.useSnapshot().plans[planId] ?? EMPTY;
}
const EMPTY: PlanExtras = {};

export function updateExtras(planId: string, update: (prev: PlanExtras) => PlanExtras) {
  extrasStore.set((s) => ({ ...s, plans: { ...s.plans, [planId]: update(s.plans[planId] ?? {}) } }));
}

export function newId() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

// Example answers ------------------------------------------------------------
// The same pattern every time: the 1st and 2nd people paid, the 3rd has not.

export function examplePaid(others: string[]): Record<string, string> {
  const paid: Record<string, string> = {};
  const now = new Date().toISOString();
  others.forEach((id, i) => {
    if (i % 3 !== 2) paid[id] = now;
  });
  return paid;
}

// Helpers --------------------------------------------------------------------

export function daysBetween(start: string, end: string) {
  const a = new Date(`${start}T00:00:00`);
  const b = new Date(`${end}T00:00:00`);
  return Math.round((b.getTime() - a.getTime()) / 86_400_000) + 1;
}

/** "180" or "180,50" to cents. Returns undefined when the text is not a price. */
export function parsePrice(text: string) {
  const t = text.trim();
  if (!t) return null;
  if (!/^\d+([.,]\d{1,2})?$/.test(t)) return undefined;
  return Math.round(Number(t.replace(',', '.')) * 100);
}
