export type Line = string | (string | { nowrap: string })[];
export type SpecialistPhoto = { base: string; widths: number[]; width: number; height: number; position: string; positionPhone?: string };
export type SpecialistCopy = {
  hero: { kicker: string; title: string; accent: Line; sub: string[]; setupLabel: string; setup: string[]; cta: string; secondary: string };
  prep: { title: string; items: [string, Line][] };
  faq: { title: Line; items: [string, string][] };
  closing: { title: string; body: Line; note: Line; photoAlt: string };
  reading: { href: string; label: string }[];
};
export type SpecialistPageData = {
  photos: Record<'hero' | 'proof' | 'closing', SpecialistPhoto> & { examples: [SpecialistPhoto, SpecialistPhoto, SpecialistPhoto] };
  copy: { th: SpecialistCopy; en: SpecialistCopy; zh: SpecialistCopy };
};
