type Locale = 'th' | 'en' | 'zh';

type Countdown = {
  season: string;
  at: number;
  summary: (days: number) => string;
  onStart?: (row: HTMLElement) => void;
  onMinute?: (row: HTMLElement, minutes: HTMLElement) => void;
  onFinish: () => void;
};

const pad = (value: number) => String(value).padStart(2, '0');

const reduced = matchMedia('(prefers-reduced-motion: reduce)');

export const language = (): Locale => {
  const lang = document.documentElement.lang;
  return lang.startsWith('zh') ? 'zh' : lang.startsWith('en') ? 'en' : 'th';
};

const remaining = (at: number) => {
  const total = Math.max(0, Math.ceil((at - Date.now()) / 1000));
  return { total, days: Math.floor(total / 86400), hours: Math.floor(total / 3600) % 24, minutes: Math.floor(total / 60) % 60, seconds: total % 60 };
};

export const roll = (digit: HTMLElement, value: string, animate: boolean) => {
  const current = digit.lastElementChild as HTMLElement | null;
  if (current?.textContent === value) return false;
  const next = document.createElement('span');
  next.textContent = value;
  if (!current || !animate || reduced.matches) {
    digit.replaceChildren(next);
    return true;
  }
  next.className = 'is-entering';
  digit.append(next);
  const timing = { duration: 380, easing: 'cubic-bezier(.65,0,.35,1)' };
  current.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(100%)', opacity: .3 }], timing).finished.then(() => current.remove());
  next.animate([{ transform: 'translateY(-100%)', opacity: .3 }, { transform: 'translateY(0)', opacity: 1 }], timing).finished.then(() => next.classList.remove('is-entering'));
  return true;
};

const countUp = (element: HTMLElement, total: () => number) => {
  if (reduced.matches) {
    element.textContent = String(total());
    return;
  }
  element.textContent = '0';
  const run = () => {
    const begin = performance.now();
    const step = (time: number) => {
      const progress = Math.min(1, Math.max(0, (time - begin) / 1600));
      element.textContent = String(Math.round(total() * (1 - (1 - progress) ** 3)));
      if (progress < 1) requestAnimationFrame(step);
      else element.dataset.settled = '';
    };
    requestAnimationFrame(step);
  };
  const observer = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    window.setTimeout(run, 300);
  }, { threshold: .5 });
  observer.observe(element);
};

export const startCountdown = ({ season, at, summary, onStart, onMinute, onFinish }: Countdown) => {
  const root = document.documentElement;
  const greeting = document.querySelector<HTMLElement>(`.bwx-season-greeting[data-season-greeting="${season}"]`);
  const board = greeting?.querySelector<HTMLElement>('.bwx-cd');
  const row = board?.querySelector<HTMLElement>('.bwx-cd-row');
  const days = board?.querySelector<HTMLElement>('[data-cd=days]');
  const minutes = board?.querySelector<HTMLElement>('[data-cd=minutes]');
  if (root.dataset.seasonPhase !== 'countdown' || !greeting || !board || !row || !days || !minutes) return;
  const spoken = greeting.querySelector<HTMLElement>('.bwx-cd-summary');
  const digits = (['hours', 'minutes', 'seconds'] as const).flatMap(part => [...board.querySelectorAll<HTMLElement>(`[data-cd=${part}] [data-digit]`)]);
  const finish = () => {
    delete root.dataset.seasonPhase;
    root.classList.remove('bwx-final-day');
    if (spoken) spoken.textContent = '';
    onFinish();
  };
  let first = true;
  const render = () => {
    const now = remaining(at);
    if (now.total === 0) {
      finish();
      return false;
    }
    root.classList.toggle('bwx-final-day', now.days === 0);
    if (spoken) {
      const text = summary(Math.ceil(now.total / 86400));
      if (spoken.textContent !== text) spoken.textContent = text;
    }
    if (reduced.matches || 'settled' in days.dataset) days.textContent = String(now.days);
    const changed = [...`${pad(now.hours)}${pad(now.minutes)}${pad(now.seconds)}`].map((value, index) => roll(digits[index], value, !first));
    if (!first && changed[3]) onMinute?.(row, minutes);
    first = false;
    return true;
  };
  if (!render()) return;
  days.style.minWidth = `${String(remaining(at).days).length}ch`;
  countUp(days, () => remaining(at).days);
  board.classList.add('is-live');
  onStart?.(row);
  let timer = 0;
  const schedule = () => {
    timer = window.setTimeout(() => { if (render()) schedule(); }, 1000 - (Date.now() % 1000) + 5);
  };
  schedule();
  const resume = () => {
    if (document.visibilityState !== 'visible' || root.dataset.seasonPhase !== 'countdown') return;
    window.clearTimeout(timer);
    if (render()) schedule();
  };
  document.addEventListener('visibilitychange', resume);
  window.addEventListener('pageshow', resume);
};
