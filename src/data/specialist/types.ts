export type Line = string | (string | { nowrap: string })[];
export type SpecialistPhoto = { base: string; widths: number[]; width: number; height: number; position: string; positionPhone?: string };
export type SpecialistCopy = {
  hero: { kicker: string; title: Line; accent: Line; sub: string[]; setupLabel: string; setup: string[]; cta: string; secondary: string };
  heroStage: {
    srText: string;
    steps: [string, string, string];
    customer: { shop: string; time: string; date: string; guestsLabel: string; guests: number; extraLabel: string; extraValue: string; confirm: string; payTitle: string; payLine: string; amount: string; payButton: string; paid: string; confirmed: string };
    shop: { title: string; day: string; round: string; capacity: number; before: number; after: number; unit: string; free: { before: string; after: string }; guests: { initial: string; name: string; phone: string; count: string }[] };
    slip: { title: string; detail: string };
    line: { app: string; now: string; sender: string; message: string };
  };
  proof: {
    title: Line; body: string; srText: string;
    card: { heading: string; name: string; rows: [string, string][]; extraHeading: string; extraLabel: string; extraValue: string };
  };
  timeline: {
    title: string; body: string; listLabel: string; active: 0 | 1 | 2 | 3;
    stops: { when: string; step: string; title: string; line: Line; more?: { intro: string; heading: string; body: string } }[];
    phone: { date: string; time: string; app: string; now: string; sender: string; message: string; srText: string };
    planNote: string; mockNote: string;
  };
  cost: { title: Line; body: Line; unit: string };
  prep: { title: string; items: [string, Line][] };
  faq: { title: Line; items: [string, string][] };
  closing: { title: string; body: Line; note: Line; photoAlt: string };
  reading: { href: string; label: string }[];
};
export type SpecialistPageData = {
  photos: Record<'hero' | 'proof' | 'closing', SpecialistPhoto> & { examples: [SpecialistPhoto, SpecialistPhoto, SpecialistPhoto] };
  avatar: string;
  cost: { bookings: number; minutes: number; hourlyCost: number; missed: number; value: number };
  copy: { th: SpecialistCopy; en: SpecialistCopy; zh: SpecialistCopy };
};
