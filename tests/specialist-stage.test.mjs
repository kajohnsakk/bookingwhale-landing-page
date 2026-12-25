import { test } from 'node:test';
import assert from 'node:assert/strict';

const labels = { pause: 'Pause', resume: 'Resume', replay: 'Replay' };
let copy = 0;

const setup = async ({ reduced = false, observer = true } = {}) => {
  const observers = new Set();
  const preference = { matches: reduced, listeners: [], addEventListener: (...args) => preference.listeners.push(args[1]) };
  class Observer {
    constructor(callback, options) { Object.assign(this, { callback, options, targets: new Set() }); observers.add(this); }
    observe(target) { this.targets.add(target); }
    disconnect() { this.targets.clear(); observers.delete(this); }
  }
  globalThis.window = { innerHeight: 800, matchMedia: () => preference, ...(observer ? { IntersectionObserver: Observer } : {}) };
  globalThis.IntersectionObserver = Observer;
  const { registerStage, registerReveal } = await import(`../src/scripts/specialist-stage.ts?copy=${copy++}`);
  const element = (classes = []) => {
    const names = new Set(classes);
    const animations = [];
    return { animations, getAnimations: () => animations, get classes() { return [...names]; }, classList: { toggle: (name, on) => on ? names.add(name) : names.delete(name) } };
  };
  const animation = root => {
    const item = { animationName: 'sx-test', currentTime: 500 };
    item.finished = new Promise((resolve, reject) => Object.assign(item, { end: resolve, cancel: reject }));
    root.animations.push(item);
    return item;
  };
  const createVisual = () => ({ rect: { top: 2000, height: 300, bottom: 2300 }, getBoundingClientRect() { return this.rect; } });
  const scroll = (visual, top, height) => {
    visual.rect = { top, height, bottom: top + height };
    const entry = { boundingClientRect: visual.rect };
    for (const item of [...observers]) if (item.targets.has(visual)) item.callback([entry]);
  };
  const stage = (onYield = 'finish', classes = []) => {
    const root = element(classes);
    const visual = createVisual();
    const label = { textContent: '' };
    const button = { hidden: true, querySelector: () => label, addEventListener: (...args) => { button.click = args[1]; } };
    const plays = [];
    const control = registerStage(root, { visual, button, labels, onYield, onPlay: () => plays.push(control?.state()) });
    return { root, visual, label, button, plays, control };
  };
  const reveal = () => {
    const root = element();
    const visual = createVisual();
    animation(root);
    registerReveal(root, visual);
    return { root, visual };
  };
  const setReduced = matches => { preference.matches = matches; preference.listeners.forEach(listener => listener()); };
  return { stage, reveal, scroll, animation, setReduced, observers };
};

const settle = () => new Promise(resolve => setImmediate(resolve));

test('a stage waits, plays once, pauses, resumes, ends and replays from the first frame', async () => {
  const { stage, scroll, animation, observers } = await setup();
  const { root, visual, label, button, plays, control } = stage();
  const motion = animation(root);
  const transition = { transitionProperty: 'opacity', currentTime: 70 };
  root.animations.push(transition);
  assert.equal(control.state(), 'wait');
  assert.deepEqual(root.classes, ['is-wait']);
  assert.equal(button.hidden, true);
  scroll(visual, 681, 300);
  assert.equal(control.state(), 'wait');
  scroll(visual, 680, 300);
  assert.equal(control.state(), 'run');
  assert.deepEqual(root.classes, ['is-run']);
  assert.equal(motion.currentTime, 0);
  assert.equal(transition.currentTime, 70);
  assert.equal(button.hidden, false);
  assert.equal(label.textContent, 'Pause');
  assert.equal(observers.size, 0);
  motion.currentTime = 900;
  button.click();
  assert.deepEqual(root.classes, ['is-paused']);
  assert.equal(label.textContent, 'Resume');
  button.click();
  assert.deepEqual(root.classes, ['is-run']);
  assert.equal(motion.currentTime, 900);
  assert.equal(plays.length, 1);
  control.finish();
  assert.deepEqual(root.classes, ['is-end']);
  assert.equal(label.textContent, 'Replay');
  scroll(visual, 100, 300);
  assert.equal(control.state(), 'end');
  button.click();
  assert.deepEqual(root.classes, ['is-run']);
  assert.equal(motion.currentTime, 0);
  assert.equal(plays.length, 2);
});

test('finish then play restarts a running or paused stage', async () => {
  const { stage, animation } = await setup();
  const { root, plays, control } = stage('pause');
  const motion = animation(root);
  control.play();
  motion.currentTime = 700;
  control.pause();
  control.finish();
  control.play();
  assert.equal(control.state(), 'run');
  assert.equal(motion.currentTime, 0);
  assert.equal(plays.length, 2);
});

test('only one stage runs and the others yield their own way', async () => {
  const { stage, scroll } = await setup();
  const hero = stage('finish');
  const examples = stage('pause');
  hero.control.play();
  assert.deepEqual([hero.control.state(), examples.control.state()], ['run', 'wait']);
  scroll(examples.visual, 100, 300);
  assert.deepEqual([hero.control.state(), examples.control.state()], ['end', 'run']);
  hero.button.click();
  assert.deepEqual([hero.control.state(), examples.control.state()], ['run', 'paused']);
  hero.button.click();
  examples.button.click();
  assert.deepEqual([hero.control.state(), examples.control.state()], ['end', 'run']);
});

test('a stage that waits finishes when another stage plays first', async () => {
  const { stage } = await setup();
  const hero = stage('finish');
  const examples = stage('pause');
  examples.control.play();
  assert.equal(hero.control.state(), 'end');
  assert.equal(hero.button.hidden, false);
});

test('a reveal plays at 30 percent, finishes the hero and leaves the examples alone', async () => {
  for (const outcome of ['end', 'cancel']) {
    const { stage, reveal, scroll } = await setup();
    const hero = stage('finish');
    const examples = stage('pause');
    const proof = reveal();
    hero.control.play();
    assert.deepEqual(proof.root.classes, ['is-wait']);
    scroll(proof.visual, 711, 300);
    assert.deepEqual(proof.root.classes, ['is-wait']);
    scroll(proof.visual, 710, 300);
    assert.deepEqual(proof.root.classes, ['is-run']);
    assert.equal(hero.control.state(), 'end');
    assert.equal(examples.control.state(), 'wait');
    proof.root.animations[0][outcome]();
    await settle();
    assert.deepEqual(proof.root.classes, ['is-end']);
  }
});

test('a reveal goes straight to its final frame while a hero is still on screen', async () => {
  const positions = [[-180, 300], [680, 300], [-3600, 4000]];
  for (const state of ['wait', 'run', 'paused']) {
    for (const [top, height] of positions) {
      const { stage, reveal, scroll } = await setup();
      const hero = stage('finish');
      hero.visual.rect = { top, height, bottom: top + height };
      if (state !== 'wait') hero.control.play();
      if (state === 'paused') hero.control.pause();
      const proof = reveal();
      scroll(proof.visual, 500, 300);
      assert.deepEqual(proof.root.classes, ['is-end']);
      assert.equal(proof.root.animations[0].currentTime, 500);
      assert.equal(hero.control.state(), state);
    }
  }
});

test('a reveal plays and finishes a hero that is mostly off screen', async () => {
  for (const state of ['wait', 'run', 'paused']) {
    const { stage, reveal, scroll } = await setup();
    const hero = stage('finish');
    hero.visual.rect = { top: -181, height: 300, bottom: 119 };
    if (state !== 'wait') hero.control.play();
    if (state === 'paused') hero.control.pause();
    const proof = reveal();
    scroll(proof.visual, 500, 300);
    assert.deepEqual(proof.root.classes, ['is-run']);
    assert.equal(hero.control.state(), 'end');
  }
});

test('a reveal plays next to a hero that has ended', async () => {
  const { stage, reveal, scroll } = await setup();
  const hero = stage('finish');
  hero.control.play();
  hero.control.finish();
  hero.visual.rect = { top: 0, height: 300, bottom: 300 };
  const proof = reveal();
  scroll(proof.visual, 500, 300);
  assert.deepEqual(proof.root.classes, ['is-run']);
});

test('a reveal and the examples never move together', async () => {
  const { stage, reveal, scroll } = await setup();
  const examples = stage('pause');
  const [running, waiting, late] = [reveal(), reveal(), reveal()];
  scroll(running.visual, 500, 300);
  assert.deepEqual(running.root.classes, ['is-run']);
  scroll(examples.visual, 100, 300);
  assert.equal(examples.control.state(), 'run');
  assert.deepEqual(running.root.classes, ['is-end']);
  assert.deepEqual(waiting.root.classes, ['is-wait']);
  scroll(waiting.visual, 500, 300);
  assert.deepEqual(waiting.root.classes, ['is-end']);
  assert.equal(examples.control.state(), 'run');
  examples.control.pause();
  scroll(late.visual, 500, 300);
  assert.deepEqual(late.root.classes, ['is-run']);
  assert.equal(examples.control.state(), 'paused');
});

test('a new reveal ends the one before it', async () => {
  const { reveal, scroll } = await setup();
  const [first, second] = [reveal(), reveal()];
  scroll(first.visual, 100, 300);
  scroll(second.visual, 500, 300);
  assert.deepEqual([first.root.classes, second.root.classes], [['is-end'], ['is-run']]);
});

test('the observer reports at 30 and 40 percent and at least every 2.5 percent', async () => {
  const { stage, reveal, observers } = await setup();
  for (const register of [stage, reveal]) {
    observers.clear();
    register();
    const steps = [...observers].map(item => item.options.threshold).find(Array.isArray);
    assert.ok(steps.includes(.3) && steps.includes(.4));
    assert.equal(steps[0], 0);
    assert.equal(steps.at(-1), 1);
    assert.ok(steps.slice(1).every((step, index) => step > steps[index] && step - steps[index] <= .025 + Number.EPSILON));
  }
});

test('a visual taller than the screen starts once it fills half of the screen', async () => {
  const { stage, reveal, scroll } = await setup();
  const hero = stage();
  scroll(hero.visual, 401, 4000);
  assert.equal(hero.control.state(), 'wait');
  scroll(hero.visual, 400, 4000);
  assert.equal(hero.control.state(), 'run');
  hero.control.finish();
  const proof = reveal();
  scroll(proof.visual, -3600, 4000);
  assert.deepEqual(proof.root.classes, ['is-run']);
});

test('a visual already above the screen goes straight to the final frame', async () => {
  const { stage, reveal, scroll, observers } = await setup();
  const hero = stage();
  assert.ok([...observers].some(item => item.options.rootMargin === '99999px 0px 0px 0px'));
  scroll(hero.visual, -300, 300);
  assert.equal(hero.control.state(), 'end');
  assert.equal(hero.plays.length, 0);
  const proof = reveal();
  scroll(proof.visual, -900, 300);
  assert.deepEqual(proof.root.classes, ['is-end']);
  assert.equal(observers.size, 0);
});

test('reduced motion or a missing IntersectionObserver keeps the final frame without a button', async () => {
  for (const options of [{ reduced: true }, { observer: false }]) {
    const { stage, reveal } = await setup(options);
    const { root, button, plays, control } = stage('finish', ['is-wait']);
    control.play();
    control.pause();
    control.finish();
    assert.equal(control.state(), 'still');
    assert.deepEqual(root.classes, []);
    assert.equal(button.hidden, true);
    assert.equal(plays.length, 0);
    assert.deepEqual(reveal().root.classes, []);
  }
});

test('reduced motion turned on later ends every state and hides the button', async () => {
  const { stage, reveal, setReduced } = await setup();
  const waiting = stage('pause');
  const running = stage('pause');
  const proof = reveal();
  running.control.play();
  setReduced(true);
  for (const { root, button, control } of [waiting, running]) {
    assert.deepEqual(root.classes, ['is-end']);
    assert.equal(button.hidden, true);
    control.play();
    assert.equal(control.state(), 'end');
  }
  assert.deepEqual(proof.root.classes, ['is-end']);
  setReduced(false);
  assert.equal(running.button.hidden, false);
  assert.equal(running.label.textContent, 'Replay');
});
