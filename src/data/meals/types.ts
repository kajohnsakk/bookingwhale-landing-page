import type { Line, SpecialistPhoto } from '../specialist/types';

type Titled = { title: Line; body: Line };
export type MealsCopy = {
  hero: { title: Line; sub: Line; cta: string; call: string; photoAlt: string; srText: string };
  booking: { shop: string; date: string; meals: [string, string, string][]; guests: [string, string]; room: string; confirm: string };
  clients: { title: string; places: Record<string, string> };
  meals: Titled & { items: { name: string; time: string; booked: string; photoAlt: string }[]; channels: string; channelsBody: string; link: string };
  guests: Titled & { check: Line; srText: string; label: string; staying: { name: string; detail: string }; visitor: { name: string; initial: string; detail: string; empty: string } };
  brunch: { title: Line; points: [string, Line][]; photoAlt: string; srText: string; card: { title: string; date: string; rounds: [string, string][] }; link: string };
  note: string;
  faq: { title: Line; items: [string, string][] };
  closing: Titled & { photoAlt: string };
};
export type MealsPageData = {
  photos: { hero: SpecialistPhoto; meals: SpecialistPhoto[]; brunch: SpecialistPhoto; closing: SpecialistPhoto };
  room: string;
  avatar: string;
  copy: { th: MealsCopy; en: MealsCopy; zh: MealsCopy };
};
