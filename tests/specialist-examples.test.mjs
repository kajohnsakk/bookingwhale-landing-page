import { test } from 'node:test';
import assert from 'node:assert/strict';

const preference = { matches: false, addEventListener: () => {} };
const observers = [];
class Observer {
  constructor(callback) { this.callback = callback; observers.push(this); }
  observe() {}
  disconnect() { this.callback = () => {}; }
}
globalThis.window = { innerHeight: 800, matchMedia: () => preference, IntersectionObserver: Observer };
globalThis.IntersectionObserver = Observer;
const { registerExamples } = await import('../src/scripts/specialist-examples.ts');

const element = () => {
  const names = new Set();
  const attributes = {};
  const listeners = {};
  return {
    attributes,
    dataset: {},
    disabled: true,
    hidden: true,
    classList: { toggle: (name, on) => on ? names.add(name) : names.delete(name), contains: name => names.has(name) },
    setAttribute: (name, value) => { attributes[name] = value; },
    addEventListener: (name, listener) => { listeners[name] = listener; },
    emit: (name, event) => listeners[name](event),
    contains(node) { return node === this; },
    getBoundingClientRect: () => ({ top: 2000, bottom: 2500, height: 500 }),
  };
};

const setup = ({ reduced = false } = {}) => {
  preference.matches = reduced;
  observers.length = 0;
  const root = element();
  const [tiles, scenes, items] = [0, 1, 2].map(() => [element(), element(), element()]);
  const contexts = ['a', 'b', 'c'].map(text => ({ cloneNode: () => ({ childNodes: [text] }) }));
  items.forEach(item => { item.replaceChildren = (...nodes) => { item.nodes = nodes; }; });
  const label = { textContent: '' };
  const button = Object.assign(element(), { querySelector: () => label });
  const about = element();
  const groups = { '.sf-tile': tiles, '.sf-scene': scenes, '.sf-about-item': items, '.sf-context': contexts };
  const single = { '.sf-about': about, '.sf-play': button, '.sf-control': { dataset: { pause: 'Pause', resume: 'Resume', replay: 'Replay' } }, '.sf-frame': element() };
  const progress = { animationName: 'sf-progress', currentTime: 0 };
  Object.assign(root, { querySelectorAll: selector => groups[selector], querySelector: selector => single[selector], getAnimations: () => [progress] });
  const stage = registerExamples(root);
  const shown = () => {
    const pressed = tiles.findIndex(tile => tile.attributes['aria-pressed'] === 'true');
    for (const layer of [scenes, items]) {
      if (pressed < 0) break;
      assert.deepEqual(layer.map(item => item.classList.contains('is-current')), layer.map((_, index) => index === pressed));
      assert.deepEqual(layer.map(item => item.attributes['aria-hidden']), layer.map((_, index) => String(index !== pressed)));
    }
    return pressed + 1;
  };
  const scroll = top => [...observers].forEach(observer => observer.callback([{ boundingClientRect: { top, bottom: top + 500, height: 500 } }]));
  const end = (target = tiles[shown() - 1], animationName = 'sf-progress') => root.emit('animationend', { animationName, target });
  return { tiles, items, button, label, about, progress, stage, shown, scroll, end };
};

test('the examples wait until they are seen, play 1, 2, 3 once and hold the third', () => {
  const { stage, shown, scroll, end, tiles, about } = setup();
  assert.ok(tiles.every(tile => !tile.disabled));
  scroll(601);
  assert.equal(stage.state(), 'wait');
  scroll(600);
  assert.equal(stage.state(), 'run');
  const order = [shown()];
  for (let step = 0; step < 2; step += 1) { end(); order.push(shown()); }
  assert.deepEqual(order, [1, 2, 3]);
  assert.equal(stage.state(), 'run');
  end();
  assert.deepEqual([stage.state(), shown()], ['end', 3]);
  assert.equal(about.attributes['aria-live'], undefined);
});

test('the panel takes its descriptions from the list', () => {
  assert.deepEqual(setup().items.map(item => item.nodes), [['a'], ['b'], ['c']]);
});

test('choosing a tile plays only that scene from any state', () => {
  const states = { wait: () => {}, run: ({ stage }) => stage.play(), paused: ({ stage }) => { stage.play(); stage.pause(); }, end: ({ stage }) => { stage.play(); stage.finish(); } };
  for (const [state, prepare] of Object.entries(states)) {
    for (const index of [0, 1, 2]) {
      const examples = setup();
      prepare(examples);
      assert.equal(examples.stage.state(), state);
      examples.progress.currentTime = 900;
      examples.tiles[index].emit('click');
      assert.deepEqual([examples.stage.state(), examples.shown(), examples.progress.currentTime], ['run', index + 1, 0]);
      assert.equal(examples.about.attributes['aria-live'], 'polite');
      examples.end();
      assert.deepEqual([examples.stage.state(), examples.shown()], ['end', index + 1]);
    }
  }
});

test('the button pauses, resumes the same scene and replays all three from the first', () => {
  const { stage, shown, end, tiles, button, label } = setup();
  stage.play();
  end();
  button.emit('click');
  assert.deepEqual([stage.state(), shown(), label.textContent], ['paused', 2, 'Resume']);
  end();
  assert.equal(shown(), 2);
  button.emit('click');
  assert.deepEqual([stage.state(), shown(), label.textContent], ['run', 2, 'Pause']);
  tiles[2].emit('click');
  end();
  assert.deepEqual([stage.state(), label.textContent], ['end', 'Replay']);
  button.emit('click');
  assert.deepEqual([stage.state(), shown()], ['run', 1]);
  end();
  assert.deepEqual([stage.state(), shown()], ['run', 2]);
});

test('a paused choice still stops after its own scene', () => {
  const { stage, shown, end, tiles, button } = setup();
  tiles[0].emit('click');
  button.emit('click');
  button.emit('click');
  end();
  assert.deepEqual([stage.state(), shown()], ['end', 1]);
});

test('other animations and other tiles do not move the sequence', () => {
  const { stage, shown, end, tiles } = setup();
  stage.play();
  end(tiles[0], 'sf-other');
  end(tiles[1]);
  assert.equal(shown(), 1);
});

test('reduced motion still switches scenes without playing', () => {
  const { stage, shown, tiles, button } = setup({ reduced: true });
  tiles[2].emit('click');
  assert.deepEqual([stage.state(), shown(), button.hidden], ['still', 3, true]);
  tiles[1].emit('click');
  assert.equal(shown(), 2);
});
