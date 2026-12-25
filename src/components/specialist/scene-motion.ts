import type { Round, Scene } from '../../data/specialist/types';

export type CountMotion = { values: number[]; at: number; gap: number };
export type RollMotion = Omit<CountMotion, 'values'> & { values: (number | string)[] };
type RoundScene = Extract<Scene, { rounds: unknown }>;
type FreeText = RoundScene['free'];

export const countMotion = ({ from, to }: Round, at: number, gap = 0): CountMotion => {
  const values = gap ? [from, Math.round((from + to) / 2), to] : [from, to];
  return { values: values.filter((value, index) => value !== values[index - 1]), at, gap };
};

export const roundMotions = ({ kind, rounds }: RoundScene) => rounds.map((round, index) => kind === 'rounds' ? countMotion(round, 1.6) : countMotion(round, index ? 1.6 : .9, .6));

export const freeMotion = ({ capacity }: Round, motion: CountMotion, free: FreeText) => {
  const left = motion.values.map(value => capacity - value);
  const label = (value: number) => value <= 0 ? free.full : capacity === 1 ? free.available : `${free.before}${value}${free.after}`;
  const whole = capacity === 1 || left.some(value => value <= 0) || new Set(left.map(value => `${value}`.length)).size > 1;
  return whole
    ? { before: '', after: '', motion: { ...motion, values: left.map(label) } }
    : { before: free.before, after: free.after, motion: { ...motion, values: left } };
};

export const seatTimes = ({ from, to, capacity }: Round, { values, at, gap }: CountMotion) => Array.from({ length: capacity }, (_, seat) => {
  if (seat >= to) return null;
  if (seat < from) return 0;
  const step = values.findIndex(value => seat < value);
  return at + (step - 1) * gap + (seat - values[step - 1]) * .04;
});

export const limitMotion = (min: number, max: number) => {
  const steps = max - min;
  const gap = steps > 1 ? Math.min(.8, 1.6 / (steps - 1)) : .8;
  const at = 1.2;
  return { steps, values: Array.from({ length: steps + 1 }, (_, index) => min + index), at, gap, full: at + (steps - 1) * gap + .35 };
};

export const seconds = (value: number) => `${Number(value.toFixed(3))}s`;
