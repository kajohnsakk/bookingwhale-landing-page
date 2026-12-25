import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countMotion, freeMotion, limitMotion, seatTimes } from '../src/components/specialist/scene-motion.ts';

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
  const label = round => freeMotion(round, countMotion(round, 1.6), { before: '', after: ' left' });
  assert.deepEqual([label({ from: 2, to: 6, capacity: 10 }).motion.values, label({ from: 2, to: 6, capacity: 10 }).after], [[8, 4], ' left']);
  assert.deepEqual([label({ from: 12, to: 20, capacity: 24 }).motion.values, label({ from: 12, to: 20, capacity: 24 }).after], [['12 left', '4 left'], '']);
});

test('every guest limit finishes inside its five seconds', () => {
  for (let max = 2; max <= 12; max += 1) {
    const motion = limitMotion(max);
    assert.equal(motion.values.at(-1), max);
    assert.equal(motion.steps, max - 1);
    assert.ok(motion.full + .25 + .35 <= 4);
  }
  assert.deepEqual([limitMotion(4).gap, Number(limitMotion(4).full.toFixed(2))], [.8, 3.15]);
});
