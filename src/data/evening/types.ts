import type { Line, SpecialistPhoto } from '../specialist/types';

export type Point = [string, string];
export type Moment = { when: string; title: Line; body: Line; points: Point[]; photoAlt?: string; link?: { href: string; label: string }; srText: string };
export type RoundsCard = { title: string; day: string } & ({ capacity: number; rounds: [string, number][] } | { nights: { day: string; detail: string; status: string; current: boolean }[] });
export type HistoryCard = { name: string; note: string; heading: string; bookings: { when: string; detail: string; status: string; upcoming: boolean }[] };
export type CalendarCard = { month: string; note: string; weekdays: string[]; days: number; open: number[]; legend: string };
export type EveningCopy = {
  hero: { title: Line; accent: Line; sub: Line; cta: string; call: string };
  booking: { srText: string; shop: string; guests: string; day: string; slots: { time: string; seats: string; state?: 'full' | 'selected' }[]; deposit: string; amount: string; confirm: string };
  clients: { title: string; places: Record<string, string> };
  intro: { title: Line; body: Line };
  rounds: Moment & { card: RoundsCard };
  deposit: Moment & { card: { label: string; amount: string; status: string } };
  reminder: Moment & { phone: { day: string; time: string; sender: string; now: string; message: string } };
  prepare: Moment & { card: { name: string; booking: string; rows: [string, string][] } };
  returning: Moment & { card: HistoryCard | CalendarCard };
  special: { title: Line; menu: { title: string; body: string; photoAlt: string }; night: { title: string; body: string; srText: string; day: string; rule: string; slots: [string, string][] } };
  note: string;
  faq: { title: Line; items: [string, string][] };
  closing: { title: Line; body: Line; photoAlt: string; phone: string };
};
export type EveningPageData = {
  photos: Record<'hero' | 'rounds' | 'deposit' | 'prepare' | 'menu' | 'closing', SpecialistPhoto>;
  avatar: string;
  copy: { th: EveningCopy; en: EveningCopy; zh: EveningCopy };
};
