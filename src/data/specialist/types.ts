export type Line = string | (string | { nowrap: string })[];
export type SpecialistPhoto = { base: string; widths: number[]; width: number; height: number; position: string; positionPhone?: string };
export type FloatRow = { avatar?: string; name: string; detail: string; status: string };
export type Float = { title: string; aside: string; total?: string; rows: FloatRow[] };
export type Round = { time: string; group?: string; from: number; to: number; capacity: number };
type Rounds = { screenTitle: string; day: string; count: string; rounds: [Round, Round]; unit: string; free: { before: string; after: string }; button: string; float: Float };
type LimitSettings = { heading: string; day: string; time: string; toggle: string; minLabel: string; min: number; maxLabel: string; messageLabel: string; optional: string };
export type Scene =
  | ({ kind: 'rounds' } & Rounds)
  | ({ kind: 'groups'; selected: 0 | 1 } & Rounds)
  | { kind: 'limit'; screenTitle: string; max: number; message: string; button: string; settings: LimitSettings; float: Float };
export type ExampleItem = { tile: [string, string]; tileJoin: string; srText: string; title: string; context: Line; summary: string; setup: Line; outcome: string; scene: Scene };
export type ExampleStage = Pick<ExampleItem, 'tile' | 'tileJoin' | 'srText'> & { scene: Pick<Scene, 'kind' | 'screenTitle'> };
export type SpecialistCopy = {
  hero: { kicker: string; title: Line; accent: Line; sub: string[]; setupLabel: string; setup: string[]; cta: string; secondary: string };
  examples: { title: string; body: Line; items: [ExampleStage, ExampleStage, ExampleStage] };
  prep: { title: string; items: [string, Line][] };
  faq: { title: Line; items: [string, string][] };
  closing: { title: string; body: Line; note: Line; photoAlt: string };
  reading: { href: string; label: string }[];
};
export type SpecialistPageData = {
  photos: Record<'hero' | 'proof' | 'closing', SpecialistPhoto> & { examples: [SpecialistPhoto, SpecialistPhoto, SpecialistPhoto] };
  copy: { th: SpecialistCopy; en: SpecialistCopy; zh: SpecialistCopy };
};
