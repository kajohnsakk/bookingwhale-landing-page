const root = document.querySelector<HTMLElement>('[data-hb]');
const rail = root?.querySelector<HTMLElement>('.hb-rail');
if (root && rail) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-step]')];
  const slides = [...rail.children] as HTMLElement[];
  let taken = still;
  let visible = false;
  let resting = false;
  const end = () => rail.scrollWidth - rail.clientWidth;
  const sync = () => { buttons[0].disabled = rail.scrollLeft < 8; buttons[1].disabled = rail.scrollLeft > end() - 8; };
  const move = (step: number) => rail.scrollBy({ left: step * (slides[1].offsetLeft - slides[0].offsetLeft), behavior: still ? 'auto' : 'smooth' });
  buttons.forEach(button => button.addEventListener('click', () => { taken = true; move(Number(button.dataset.step)); }));
  ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach(type => rail.addEventListener(type, () => { taken = true; }, { passive: true }));
  rail.addEventListener('scroll', sync, { passive: true });
  addEventListener('resize', sync);
  root.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') resting = true; });
  root.addEventListener('pointerleave', () => { resting = false; });
  new IntersectionObserver(entries => { visible = entries[entries.length - 1].isIntersecting; }, { threshold: .6 }).observe(rail);
  if (!still) setInterval(() => {
    if (taken || !visible || resting || document.hidden || root.contains(document.activeElement)) return;
    if (rail.scrollLeft > end() - 8) taken = true;
    else move(1);
  }, 5000);
  sync();
}

export {};
