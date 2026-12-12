/**
 * Preview data for phase 3: the Partner side of Ci sto.
 *
 * Nothing here is saved in Supabase yet. Partner accounts do not exist:
 * a Partner joins through an invitation from Max (decision for the preview).
 * The data lives in memory on this phone.
 *
 * Example bookings come from invented groups, so a Partner can see the
 * screens with requests. A real booking appears when an Organizer books an
 * offer on this phone (plan page, "Book a Partner").
 *
 * Open conflicts (synthesis section 5), with the choice made for the preview:
 * - C-07: the Partner sees verification, the members with their university and
 *   ratings from other Partners. No points or strikes.
 * - C-08: the Organizer accepts the house rules for the group when they send the
 *   request, and each member also taps "I accept".
 * - C-09: the Partner rates the group with stars, a comment and broken rules.
 * - C-10: the Partner can confirm only when every place is paid.
 * - C-12: Partner tabs are Bookings, Calendar, Offers and Profile.
 */
import { createPreviewStore } from '@/preview/store';
import { extrasStore, newId } from '@/preview/plan-extras';

export const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
export type Weekday = (typeof WEEKDAYS)[number];

export const RULE_KEYS = ['curfew', 'alcohol', 'smoking', 'occupancy', 'safety'] as const;
export type RuleKey = (typeof RULE_KEYS)[number];
export const RULE_LABELS: Record<RuleKey, string> = {
  curfew: 'Quiet hours',
  alcohol: 'Alcohol',
  smoking: 'Smoking',
  occupancy: 'Occupancy',
  safety: 'Safety',
};
export type HouseRules = Record<RuleKey, string>;

export type PartnerProfile = {
  name: string;
  city: string;
  description: string;
  groupMin: number | null;
  groupMax: number | null;
  photos: string[];
  rules: HouseRules;
  /** PAR-07: how many groups the Partner can host on one evening. */
  groupsPerEvening: number;
  /** PAR-07 #3: no new requests this week. */
  paused: boolean;
  /** PAR-19 */
  convent: boolean;
};

export type GroupOffer = {
  id: string;
  title: string;
  details: string;
  days: Weekday[];
  priceCents: number | null;
  discountPct: number | null;
  minGroup: number;
  maxGroup: number | null;
  createdAt: string;
};

export type BookingMember = {
  id: string;
  name: string;
  university: string | null;
  verified: boolean;
  rulesAccepted: boolean;
  paid: boolean;
};

export type PartnerRating = { partner: string; score: number; comment: string };

export type BookingStatus = 'requested' | 'waiting' | 'confirmed' | 'declined' | 'noshow';

export type Booking = {
  id: string;
  offerId: string;
  offerTitle: string;
  planId: string | null;
  planTitle: string;
  organizerName: string;
  date: string;
  time: string;
  people: number;
  /** PAR-05 #2, PAR-06 #3: earlier group sizes, newest last. */
  peopleBefore: number[];
  cancelBy: string;
  status: BookingStatus;
  members: BookingMember[];
  /** PAR-11 #2, PAR-12 #2: what other Partners said about this Organizer and group. */
  pastRatings: PartnerRating[];
  rating: { score: number; comment: string; broken: RuleKey[] } | null;
  example: boolean;
  createdAt: string;
};

type State = {
  profile: PartnerProfile;
  offers: GroupOffer[];
  bookings: Booking[];
};

const EMPTY_RULES: HouseRules = { curfew: '', alcohol: '', smoking: '', occupancy: '', safety: '' };

export const partnerStore = createPreviewStore<State>({
  profile: {
    name: 'Hostel Alpina',
    city: '',
    description: '',
    groupMin: null,
    groupMax: null,
    photos: [],
    rules: EMPTY_RULES,
    groupsPerEvening: 1,
    paused: false,
    convent: false,
  },
  offers: [],
  bookings: [],
});

export function updateProfile(patch: Partial<PartnerProfile>) {
  partnerStore.set((s) => ({ ...s, profile: { ...s.profile, ...patch } }));
}

export function updateBooking(id: string, update: (b: Booking) => Booking) {
  partnerStore.set((s) => ({ ...s, bookings: s.bookings.map((b) => (b.id === id ? update(b) : b)) }));
}

export function hasRules(rules: HouseRules) {
  return RULE_KEYS.some((k) => rules[k].trim());
}

export function paidCount(b: Booking) {
  return b.members.filter((m) => m.paid).length;
}

export function allPaid(b: Booking) {
  return b.members.length > 0 && b.members.every((m) => m.paid);
}

export function rulesMissing(b: Booking) {
  return b.members.filter((m) => !m.rulesAccepted);
}

export function weekdayOf(iso: string): Weekday {
  const [y, m, d] = iso.split('-').map(Number);
  return WEEKDAYS[(new Date(y, m - 1, d).getDay() + 6) % 7];
}

export function addDays(iso: string, days: number) {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d + days);
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${mm}-${dd}`;
}

export function offerPriceLabel(o: Pick<GroupOffer, 'priceCents' | 'discountPct'>) {
  if (o.discountPct !== null) return `${o.discountPct}% off for the group`;
  if (o.priceCents !== null)
    return `€${(o.priceCents / 100).toFixed(2).replace('.', ',').replace(',00', '')} per person`;
  return 'Price to be confirmed';
}

/** PAR-10 #5, PAR-17: the Partner's score from student ratings of this place. */
export function partnerScore(ratings: { score: number }[]) {
  if (!ratings.length) return null;
  return Math.round((ratings.reduce((n, r) => n + r.score, 0) / ratings.length) * 10) / 10;
}

// Example bookings -----------------------------------------------------------
// Invented groups, so the Partner screens are not empty. Same pattern every time.

const FIRST = ['Giulia', 'Marco', 'Sofia', 'Luca', 'Anna', 'Tom', 'Lena', 'Pablo', 'Chiara', 'Noor'];
const UNIS = ['Politecnico di Milano', 'Università Bocconi', 'Università Statale di Milano'];

function exampleMembers(count: number, seed: number, paidUpTo: number, rulesUpTo: number): BookingMember[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `ex-${seed}-${i}`,
    name: `${FIRST[(seed * 3 + i) % FIRST.length]} ${String.fromCharCode(65 + ((seed + i) % 26))}.`,
    university: UNIS[(seed + i) % UNIS.length],
    verified: true,
    rulesAccepted: i < rulesUpTo,
    paid: i < paidUpTo,
  }));
}

/** Adds example requests for an offer: one ready to confirm, one waiting for payments, one new group. */
export function addExampleBookings(offer: GroupOffer, from: string) {
  const day = (n: number) => {
    let d = addDays(from, n);
    for (let i = 0; i < 7 && offer.days.length && !offer.days.includes(weekdayOf(d)); i++) d = addDays(d, 1);
    return d;
  };
  const size = Math.max(offer.minGroup, 4);
  const first = day(3);
  const examples: Omit<Booking, 'id' | 'createdAt'>[] = [
    {
      offerId: offer.id,
      offerTitle: offer.title,
      planId: null,
      planTitle: 'Birthday dinner',
      organizerName: 'Giulia R.',
      date: first,
      time: '20:00',
      people: size,
      peopleBefore: [],
      cancelBy: addDays(first, -2),
      status: 'requested',
      members: exampleMembers(size, 1, size, size),
      pastRatings: [{ partner: 'Trattoria Navigli', score: 5, comment: 'On time and friendly.' }],
      rating: null,
      example: true,
    },
    {
      offerId: offer.id,
      offerTitle: offer.title,
      planId: null,
      planTitle: 'Erasmus welcome night',
      organizerName: 'Pablo M.',
      date: first,
      time: '21:00',
      people: size + 2,
      peopleBefore: [size + 3],
      cancelBy: addDays(first, -2),
      status: 'requested',
      members: exampleMembers(size + 2, 2, size - 1, size),
      pastRatings: [],
      rating: null,
      example: true,
    },
    {
      offerId: offer.id,
      offerTitle: offer.title,
      planId: null,
      planTitle: 'End of exams',
      organizerName: 'Lena K.',
      date: day(10),
      time: '19:30',
      people: size,
      peopleBefore: [],
      cancelBy: addDays(day(10), -2),
      status: 'requested',
      members: exampleMembers(size, 3, 0, 1),
      pastRatings: [],
      rating: null,
      example: true,
    },
  ];
  const now = new Date().toISOString();
  partnerStore.set((s) => ({
    ...s,
    bookings: [...s.bookings, ...examples.map((b) => ({ ...b, id: newId(), createdAt: now }))],
  }));
}

/** A past example booking, so the Partner can try rating a group. */
export function addPastExample(offer: GroupOffer, from: string) {
  const date = addDays(from, -5);
  partnerStore.set((s) => ({
    ...s,
    bookings: [
      ...s.bookings,
      {
        id: newId(),
        offerId: offer.id,
        offerTitle: offer.title,
        planId: null,
        planTitle: 'Study group dinner',
        organizerName: 'Tom B.',
        date,
        time: '20:00',
        people: 5,
        peopleBefore: [],
        cancelBy: addDays(date, -2),
        status: 'confirmed',
        members: exampleMembers(5, 4, 5, 5),
        pastRatings: [],
        rating: null,
        example: true,
        createdAt: new Date().toISOString(),
      },
    ],
  }));
}

/**
 * Bookings with live payments: for a booking made from a plan on this phone,
 * a member counts as paid when they paid the plan's deposit (ORG-12, ORG-13).
 */
export function useBookings(): Booking[] {
  const { bookings } = partnerStore.useSnapshot();
  const { plans } = extrasStore.useSnapshot();
  return bookings.map((b) => {
    const paid = b.planId ? plans[b.planId]?.deposit?.paid : undefined;
    if (!b.planId) return b;
    return { ...b, members: b.members.map((m) => ({ ...m, paid: m.paid || Boolean(paid?.[m.id]) })) };
  });
}

// Phase 4A ---------------------------------------------------------------------

/** STU-06: a local experience run by a Partner. */
export type Experience = {
  id: string;
  title: string;
  priceCents: number;
  duration: string;
  included: string;
  /** Students who said "Ci sto", by id. */
  requests: Record<string, string>;
  reviews: { byId: string; byName: string; score: number; text: string }[];
  createdAt: string;
};

/** PAR-04: a kit for plans at home. */
export type HomeKit = { id: string; title: string; included: string; priceCents: number; returnDays: number };
export type PlanKit = {
  id: string;
  kitId: string;
  kitTitle: string;
  planId: string;
  planTitle: string;
  area: string;
  date: string;
  people: number;
  returnBy: string;
  returned: boolean;
};

/** PAR-16: a "Come back" offer to students who came. */
export type Comeback = {
  id: string;
  bookingId: string;
  text: string;
  validUntil: string;
  to: { id: string; name: string }[];
  createdAt: string;
};

type MoreState = {
  experiences: Experience[];
  kits: HomeKit[];
  planKits: PlanKit[];
  comebacks: Comeback[];
  /** PAR-16 #3: Students who turned offers off. */
  noOffers: Record<string, true>;
};

export const partnerMore = createPreviewStore<MoreState>({
  experiences: [],
  kits: [],
  planKits: [],
  comebacks: [],
  noOffers: {},
});
