import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countMotion, freeMotion, limitMotion, roundMotions, seatTimes } from '../src/components/specialist/scene-motion.ts';

test('a count rolls once, or through its middle value in two steps', () => {
  assert.deepEqual(countMotion({ from: 2, to: 6, capacity: 10 }, 1.6).values, [2, 6]);
  assert.deepEqual(countMotion({ from: 0, to: 6, capacity: 10 }, .9, .6).values, [0, 3, 6]);
  assert.deepEqual(countMotion({ from: 0, to: 1, capacity: 10 }, .9, .6).values, [0, 1]);
  assert.deepEqual(countMotion({ from: 6, to: 6, capacity: 10 }, 1.6).values, [6]);
});

test('seats fill with the step that counts them and free seats stay empty', () => {
  const round = { from: 1, to: 4, capacity: 6 };
  const times = seatTimes(round, countMotion(round, 1, .5));
  assert.deepEqual(times.map(time => time === null ? null : Number(time.toFixed(2))), [0, 1, 1.04, 1.5, null, null]);
});

test('the free label rolls as a whole only when its digits change in number', () => {
  const label = round => freeMotion(round, countMotion(round, 1.6), { before: '', after: ' left', available: 'Available', full: 'Fully Booked' });
  assert.deepEqual([label({ from: 2, to: 6, capacity: 10 }).motion.values, label({ from: 2, to: 6, capacity: 10 }).after], [[8, 4], ' left']);
  assert.deepEqual([label({ from: 12, to: 20, capacity: 24 }).motion.values, label({ from: 12, to: 20, capacity: 24 }).after], [['12 left', '4 left'], '']);
});

test('full rounds and one-booking rounds use words like the booking page', () => {
  const free = { before: '', after: ' left', available: 'Available', full: 'Fully Booked' };
  const values = round => {
    const { before, after, motion } = freeMotion(round, countMotion(round, 1.6), free);
    return [before, motion.values, after];
  };
  assert.deepEqual(values({ from: 0, to: 1, capacity: 1 }), ['', ['Available', 'Fully Booked'], '']);
  assert.deepEqual(values({ from: 0, to: 0, capacity: 1 }), ['', ['Available'], '']);
  assert.deepEqual(values({ from: 1, to: 1, capacity: 1 }), ['', ['Fully Booked'], '']);
  assert.deepEqual(values({ from: 6, to: 10, capacity: 10 }), ['', ['4 left', 'Fully Booked'], '']);
});

test('booked and left add up to the capacity at every step of both round scenes', () => {
  const rounds = [{ from: 0, to: 4, capacity: 10 }, { from: 1, to: 6, capacity: 10 }];
  for (const kind of ['rounds', 'groups']) roundMotions({ kind, rounds }).forEach((motion, index) => {
    const { motion: left } = freeMotion(rounds[index], motion, { before: '', after: '', available: 'a', full: 'f' });
    assert.deepEqual([left.at, left.gap], [motion.at, motion.gap]);
    assert.ok(motion.values.every((value, step) => value + Number(left.values[step]) === 10));
  });
});

test('every guest limit finishes inside its five seconds', () => {
  for (const min of [1, 2]) for (let max = min + 1; max <= 12; max += 1) {
    const motion = limitMotion(min, max);
    assert.deepEqual([motion.values[0], motion.values.at(-1), motion.steps], [min, max, max - min]);
    assert.ok(motion.full + .25 + .35 <= 4);
  }
  assert.deepEqual(limitMotion(2, 4).values, [2, 3, 4]);
  assert.deepEqual([limitMotion(1, 4).gap, Number(limitMotion(1, 4).full.toFixed(2))], [.8, 3.15]);
});
