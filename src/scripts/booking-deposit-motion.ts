const preference = matchMedia('(prefers-reduced-motion: reduce)');
const timers = new Map<Element, number[]>();
const played = new WeakSet<Element>();
const radios = [...document.querySelectorAll<HTMLInputElement>('.dep-methods input')];

function clear(stage: Element) {
  timers.get(stage)?.forEach(window.clearTimeout);
  timers.delete(stage);
}
function finish(stage: HTMLElement) {
  const running = timers.has(stage);
  clear(stage);
  delete stage.dataset.phase;
  if (running && 'depMethods' in stage.dataset) radios[0].checked = true;
}
function play(stage: HTMLElement) {
  played.add(stage);
  if ('depMethods' in stage.dataset) {
    if (!radios[0].checked) return;
    timers.set(stage, [1, 2, 3, 0].map((index, step) => window.setTimeout(() => {
      radios[index].checked = true;
      if (step === 3) timers.delete(stage);
    }, 700 + step * 1400)));
    return;
  }
  const phases = Number(stage.dataset.depStage);
  const delay = Number(stage.dataset.depStep);
  timers.set(stage, Array.from({ length: phases }, (_, index) => window.setTimeout(() => {
    if (index === phases - 1) finish(stage);
    else stage.dataset.phase = String(index + 1);
  }, 300 + index * delay)));
}
const stages = [...document.querySelectorAll<HTMLElement>('[data-dep-stage],[data-dep-methods]')];
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  const stage = entry.target as HTMLElement;
  if (!entry.isIntersecting) {
    finish(stage);
    return;
  }
  if (played.has(stage) || preference.matches || document.hidden) return;
  if ('depStage' in stage.dataset) stage.dataset.phase = '0';
  const height = entry.rootBounds?.height ?? innerHeight;
  if (entry.intersectionRatio >= .4 || entry.intersectionRect.height >= height * .5) play(stage);
}), { threshold: [0, .1, .2, .3, .4] });
stages.forEach(stage => observer.observe(stage));
const settle = () => stages.forEach(finish);
document.querySelector('.dep-methods')?.addEventListener('pointerdown', () => {
  const stage = document.querySelector<HTMLElement>('[data-dep-methods]');
  if (stage) { played.add(stage); clear(stage); }
});
document.querySelector('.dep-methods')?.addEventListener('focusin', () => {
  const stage = document.querySelector<HTMLElement>('[data-dep-methods]');
  if (stage) { played.add(stage); clear(stage); }
});
preference.addEventListener('change', () => { if (preference.matches) settle(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) settle(); });
