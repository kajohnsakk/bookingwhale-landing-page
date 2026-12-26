const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const scenes = [...document.querySelectorAll<HTMLElement>('[data-scene]')];
const button = document.querySelector<HTMLButtonElement>('.hs-pause');
let paused = false;
const players = scenes.map(scene => {
  const steps = scene.dataset.scene!.split(',').map(Number);
  const names = steps.map((_, index) => `is-${index + 1}`);
  const count = scene.querySelector<HTMLElement>('[data-from]');
  let timers: number[] = [];
  let visible = false;
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  const finish = () => { clear(); scene.classList.remove('is-live', 'is-reset'); scene.classList.add(...names); if (count) count.textContent = count.dataset.to!; };
  const play = () => {
    clear();
    if (reduced.matches || paused || !visible) return;
    scene.classList.add('is-live', 'is-reset');
    scene.classList.remove(...names);
    if (count) count.textContent = count.dataset.from!;
    void scene.offsetWidth;
    timers.push(window.setTimeout(() => scene.classList.remove('is-reset'), 60));
    steps.forEach((wait, index) => timers.push(window.setTimeout(() => {
      scene.classList.add(names[index]);
      if (count && index === steps.length - 1) count.textContent = count.dataset.to!;
    }, wait)));
    timers.push(window.setTimeout(play, steps[steps.length - 1] + 4600));
  };
  return { scene, play, finish, see: (value: boolean) => { if (value === visible) return; visible = value; if (value) play(); else finish(); } };
});
const settle = () => players.forEach(player => { if (paused || reduced.matches) player.finish(); else player.play(); });
if ('IntersectionObserver' in window) {
  players.forEach(player => {
    const target = player.scene.querySelector('.hs-stage, .hs-media')!;
    new IntersectionObserver(entries => player.see(entries[entries.length - 1].isIntersecting), { rootMargin: '-18% 0px -18% 0px' }).observe(target);
  });
  if (button) {
    button.hidden = reduced.matches;
    button.addEventListener('click', () => { paused = !paused; button.setAttribute('aria-pressed', String(paused)); settle(); });
  }
  reduced.addEventListener('change', () => { if (button) button.hidden = reduced.matches; settle(); });
}
