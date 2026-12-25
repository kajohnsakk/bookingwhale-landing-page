export type StageState = 'still' | 'wait' | 'run' | 'paused' | 'end';
export type Stage = { play(): void; pause(): void; finish(): void; state(): StageState };
type StageOptions = {
  visual: HTMLElement;
  button: HTMLButtonElement;
  labels: { pause: string; resume: string; replay: string };
  onYield: 'finish' | 'pause';
  onPlay(): void;
};

const stateClasses = { wait: 'is-wait', run: 'is-run', paused: 'is-paused', end: 'is-end' };
const thresholds = Array.from({ length: 41 }, (_, index) => index / 40);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const stages: { stage: Stage; visual: HTMLElement; onYield: StageOptions['onYield'] }[] = [];
const reveals: { state(): StageState; finish(): void }[] = [];

const finishReveals = () => {
  for (const reveal of reveals) if (reveal.state() === 'run') reveal.finish();
};

const canMove = () => 'IntersectionObserver' in window && !reducedMotion.matches;

const cssAnimations = (root: HTMLElement) => root.getAnimations({ subtree: true }).filter(animation => 'animationName' in animation);

const isSeen = ({ top, bottom, height }: DOMRectReadOnly, ratio: number) => {
  const visible = Math.min(bottom, window.innerHeight) - Math.max(top, 0);
  return visible > 0 && (visible >= height * ratio || visible >= window.innerHeight / 2);
};

const watchVisual = (visual: HTMLElement, ratio: number, onSeen: () => void, onPassed: () => void) => {
  const check = (entries: IntersectionObserverEntry[]) => {
    const rect = entries[entries.length - 1].boundingClientRect;
    if (rect.bottom <= 0) onPassed();
    else if (isSeen(rect, ratio)) onSeen();
  };
  const observers = [
    new IntersectionObserver(check, { threshold: thresholds }),
    new IntersectionObserver(check, { rootMargin: '99999px 0px 0px 0px' }),
  ];
  observers.forEach(observer => observer.observe(visual));
  return () => observers.forEach(observer => observer.disconnect());
};

const createPlayback = (root: HTMLElement, visual: HTMLElement, ratio: number, onSeen: () => void, onChange: () => void) => {
  let state: StageState = 'still';
  let unwatch = () => {};
  const set = (next: StageState) => {
    unwatch();
    state = next;
    for (const [name, className] of Object.entries(stateClasses)) root.classList.toggle(className, name === next);
    onChange();
  };
  const finish = () => {
    if (state !== 'still' && state !== 'end') set('end');
  };
  const wait = () => {
    set(canMove() ? 'wait' : 'still');
    if (state === 'wait') unwatch = watchVisual(visual, ratio, onSeen, finish);
  };
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) finish();
    onChange();
  });
  return { set, finish, wait, state: () => state };
};

export function registerStage(root: HTMLElement, { visual, button, labels, onYield, onPlay }: StageOptions): Stage {
  const label = button.querySelector('span') ?? button;
  const showButton = () => {
    const state = playback.state();
    button.hidden = state === 'still' || state === 'wait' || !canMove();
    label.textContent = state === 'paused' ? labels.resume : state === 'end' ? labels.replay : labels.pause;
  };
  const play = () => {
    const previous = playback.state();
    if (previous === 'run' || !canMove()) return;
    for (const other of stages) if (other.stage !== stage) other.stage[other.onYield]();
    finishReveals();
    playback.set('run');
    if (previous === 'paused') return;
    onPlay();
    for (const animation of cssAnimations(root)) animation.currentTime = 0;
  };
  const pause = () => {
    if (playback.state() === 'run') playback.set('paused');
  };
  const playback = createPlayback(root, visual, .4, play, showButton);
  const stage: Stage = { play, pause, finish: playback.finish, state: playback.state };
  stages.push({ stage, visual, onYield });
  button.addEventListener('click', () => {
    if (playback.state() === 'run') pause();
    else play();
  });
  playback.wait();
  return stage;
}

export function registerReveal(root: HTMLElement, visual: HTMLElement): void {
  const start = () => {
    const heroes = stages.filter(({ stage, onYield }) => onYield === 'finish' && !['still', 'end'].includes(stage.state()));
    const examplesRun = stages.some(({ stage, onYield }) => onYield === 'pause' && stage.state() === 'run');
    if (examplesRun || heroes.some(({ visual }) => isSeen(visual.getBoundingClientRect(), .4))) {
      playback.finish();
      return;
    }
    heroes.forEach(({ stage }) => stage.finish());
    finishReveals();
    playback.set('run');
    void Promise.allSettled(cssAnimations(root).map(animation => animation.finished)).then(playback.finish);
  };
  const playback = createPlayback(root, visual, .3, start, () => {});
  reveals.push(playback);
  playback.wait();
}
