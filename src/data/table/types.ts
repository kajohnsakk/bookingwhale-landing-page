import type { Line, SpecialistPhoto } from '../specialist/types';

export type TableNight = { day: string; date: string; status: string; state?: 'full' | 'selected' };
type Tile<Card> = { title: string; body: Line; photoAlt: string; srText: string; card: Card };
export type TableCopy = {
  hero: { title: Line; sub: Line; cta: string; call: string; photoAlt: string; srText: string };
  booking: { shop: string; table: string; choose: string; month: string; nights: TableNight[]; guests: string; menu: string; sum: string; confirm: string };
  notice: { date: string; message: string };
  paid: { status: string; booking: string };
  clients: { title: string; places: Record<string, string> };
  kitchen: { title: Line; dietary: Tile<{ occasion: string; need: string }>; month: Tile<{ status: string; month: string; until: string }> };
  payment: { title: Line; body: Line; points: [string, string][]; link: string; srText: string; phone: { label: string; booking: string; scan: string; attach: string } };
  menus: { title: Line; items: [string, string, string][]; photoAlt: string; link: string };
  note: string;
  faq: { title: Line; items: [string, string][] };
  closing: { title: Line; body: Line; photoAlt: string };
};
export type TablePageData = {
  photos: Record<'counter' | 'menu' | 'chef' | 'plate' | 'team' | 'hall', SpecialistPhoto>;
  amount: string;
  guest: { name: string; avatar: string };
  copy: { th: TableCopy; en: TableCopy; zh: TableCopy };
};
