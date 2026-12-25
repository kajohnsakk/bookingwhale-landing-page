import type { Round, Scene } from '../../data/specialist/types';

export type CountMotion = { values: number[]; at: number; gap: number };
export type RollMotion = Omit<CountMotion, 'values'> & { values: (number | string)[] };
type FreeText = Extract<Scene, { kind: 'rounds' }>['free'];

export const countMotion = ({ from, to }: Round, at: number, gap = 0): CountMotion => {
  const values = gap ? [from, Math.round((from + to) / 2), to] : [from, to];
  return { values: values.filter((value, index) => value !== values[index - 1]), at, gap };
};

export const freeMotion = ({ capacity }: Round, motion: CountMotion, free: FreeText) => {
  const left = motion.values.map(value => capacity - value);
  const whole = new Set(left.map(value => `${value}`.length)).size > 1;
  return whole
    ? { before: '', after: '', motion: { ...motion, values: left.map(value => `${free.before}${value}${free.after}`) } }
    : { ...free, motion: { ...motion, values: left } };
};

export const seatTimes = ({ from, to, capacity }: Round, { values, at, gap }: CountMotion) => Array.from({ length: capacity }, (_, seat) => {
  if (seat >= to) return null;
  if (seat < from) return 0;
  const step = values.findIndex(value => seat < value);
  return at + (step - 1) * gap + (seat - values[step - 1]) * .04;
});

export const limitMotion = (max: number) => {
  const steps = max - 1;
  const gap = steps > 1 ? Math.min(.8, 1.6 / (steps - 1)) : .8;
  const at = 1.2;
  return { steps, values: Array.from({ length: max }, (_, index) => index + 1), at, gap, full: at + (steps - 1) * gap + .35 };
};

export const seconds = (value: number) => `${Number(value.toFixed(3))}s`;
