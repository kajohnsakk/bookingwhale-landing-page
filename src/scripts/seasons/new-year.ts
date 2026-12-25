import { seasons } from '../../data/seasons';
import { language, roll, startCountdown } from './countdown';

const summaries = {
  th: (days: number) => `อีก ${days} วันถึงปีใหม่ 2027`,
  en: (days: number) => (days === 1 ? '1 day until 2027' : `${days} days until 2027`),
  zh: (days: number) => `距离 2027 年还有 ${days} 天`,
};

const RED = '#a9141f';
const ROSE = '#e08a92';
const BLUSH = '#f2b8bd';
const PAPER = [RED, ROSE, BLUSH];

const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const svg = 'http://www.w3.org/2000/svg';

type Burst = { side: number; out: number; y: number; size: number; rays: number; fall: number; color: string; delay: number };

const wideSky: Burst[] = [
  { side: -1, out: .34, y: .46, size: 132, rays: 26, fall: .0006, color: RED, delay: 0 },
  { side: 1, out: .4, y: .5, size: 146, rays: 30, fall: .0005, color: RED, delay: 1.3 },
  { side: -1, out: .8, y: .28, size: 84, rays: 20, fall: .0004, color: ROSE, delay: 2.4 },
  { side: 1, out: .84, y: .24, size: 76, rays: 18, fall: .0004, color: ROSE, delay: .7 },
  { side: -1, out: .76, y: .72, size: 62, rays: 16, fall: .0009, color: BLUSH, delay: 3.6 },
  { side: 1, out: .82, y: .73, size: 68, rays: 16, fall: .0009, color: BLUSH, delay: 3 },
];

const narrowSky: Burst[] = [
  { side: -1, out: .9, y: .34, size: 46, rays: 18, fall: .0006, color: RED, delay: 0 },
  { side: 1, out: .92, y: .3, size: 50, rays: 18, fall: .0006, color: RED, delay: 1.3 },
];

const trails = ({ size, rays, fall }: Burst) => {
  const lines = ['', ''];
  let dots = '';
  let length = 0;
  for (let index = 0; index < rays * 2; index++) {
    const inner = index % 2;
    const angle = (index / (rays * 2)) * Math.PI * 2 + (index % 3) * .03;
    const force = size * (inner ? .038 : .071) * (1 + ((index * 7) % 5) * .02);
    let x = 0;
    let y = 0;
    let across = Math.cos(angle) * force;
    let down = Math.sin(angle) * force;
    let walked = 0;
    const points = ['M0 0'];
    for (let step = 0; step < 30; step++) {
      across *= .94;
      down = down * .94 + size * fall;
      x += across;
      y += down;
      walked += Math.hypot(across, down);
      if (step % 3 === 2) points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    if (!inner) length = Math.max(length, walked);
    lines[inner] += points.join('L');
    if (!inner) dots += `M${x.toFixed(1)} ${y.toFixed(1)}h0`;
  }
  return { lines, dots, length };
};

const paintSky = (intro: HTMLElement, title: HTMLElement) => {
  const sky = document.createElementNS(svg, 'svg');
  sky.setAttribute('class', 'bwx-ny-sky');
  sky.setAttribute('aria-hidden', 'true');
  intro.prepend(sky);
  let drawn = '';
  const draw = () => {
    const width = intro.offsetWidth;
    const height = intro.offsetHeight;
    if (`${width}x${height}` === drawn) return;
    drawn = `${width}x${height}`;
    const words = document.createRange();
    words.selectNodeContents(title.firstChild ?? title);
    const wide = width > 900;
    const half = wide ? words.getBoundingClientRect().width / 2 : 0;
    const field = Math.min(width / 2, 760) - half;
    const scale = wide ? Math.min(1, field / 440) : Math.min(1.5, Math.max(.5, (width - 250) / 140));
    sky.innerHTML = (wide ? wideSky : narrowSky).map(burst => {
      const { lines, dots, length } = trails(burst);
      const x = width / 2 + burst.side * (half + field * burst.out);
      const top = wide ? 76 : 64;
      const y = top + (height - top) * burst.y;
      return `<g class="bwx-ny-burst" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${scale.toFixed(2)})" style="--len:${length.toFixed(0)};--at:${burst.delay}s;stroke:${burst.color}"><path d="${lines[0]}"/><path class="is-inner" d="${lines[1]}"/><path class="is-dots" d="${dots}"/></g>`;
    }).join('');
  };
  draw();
  new ResizeObserver(draw).observe(intro);
  document.fonts?.ready.then(() => { drawn = ''; draw(); });
};

const strip = (index: number) => {
  const paper = document.createElement('i');
  paper.style.setProperty('--w', `${6 + (index % 3) * 2}px`);
  paper.style.setProperty('--h', `${12 + ((index * 5) % 4) * 3}px`);
  paper.style.setProperty('--c', PAPER[index % 3]);
  return paper;
};

const fallingPaper = (intro: HTMLElement) => {
  if (reduced.matches) return;
  const layer = document.createElement('span');
  layer.className = 'bwx-ny-paper';
  layer.setAttribute('aria-hidden', 'true');
  const wide = intro.offsetWidth > 900;
  const count = wide ? 22 : 9;
  for (let index = 0; index < count; index++) {
    const paper = strip(wide ? index : 2);
    const across = (index * 61.8) % 100;
    paper.style.left = `${(wide ? (across * .29 + (index % 2 ? 70 : 1)) : across * .96 + 1).toFixed(1)}%`;
    paper.style.setProperty('--time', `${(7 + ((index * 3.7) % 5)).toFixed(1)}s`);
    paper.style.setProperty('--at', `${(-((index * 2.9) % 12)).toFixed(1)}s`);
    paper.style.setProperty('--drift', `${((index * 37) % 90) - 45}px`);
    paper.style.setProperty('--turn', `${index % 2 ? 540 : -420}deg`);
    layer.append(paper);
  }
  intro.prepend(layer);
};

const landedPaper = (title: HTMLElement) => {
  const layer = document.createElement('span');
  layer.className = 'bwx-ny-landed';
  layer.setAttribute('aria-hidden', 'true');
  const node = title.firstChild;
  const text = node?.textContent ?? '';
  const pen = document.createElement('canvas').getContext('2d');
  if (!node || !pen) return;
  const spots: Array<[number, number, number, number]> = [[0, .3, -8, 0], [1, .5, 14, 1], [3, .25, -62, 2], [4, .5, 6, 0], [6, .5, -12, 2], [8, .2, 10, 1], [8, .82, -16, 0], [9, .25, 58, 2], [11, .5, -6, 1], [12, .5, 12, 0]];
  const place = () => {
    const style = getComputedStyle(title);
    pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const host = title.getBoundingClientRect();
    const size = parseFloat(style.fontSize);
    layer.replaceChildren(...spots.map(([index, across, turn, tone], order) => {
      const range = document.createRange();
      range.setStart(node, index);
      range.setEnd(node, index + 1);
      const box = range.getBoundingClientRect();
      const ink = pen.measureText(text[index]);
      const paper = strip(tone);
      const long = size * .2;
      const thin = size * .085;
      const lean = Math.abs(Math.sin(turn * Math.PI / 180)) * long + Math.cos(turn * Math.PI / 180) * thin;
      paper.style.setProperty('--w', `${long.toFixed(1)}px`);
      paper.style.setProperty('--h', `${thin.toFixed(1)}px`);
      paper.style.left = `${(box.left - host.left + box.width * across).toFixed(1)}px`;
      paper.style.top = `${(box.top - host.top + ink.fontBoundingBoxAscent - ink.actualBoundingBoxAscent - lean / 2 + 1).toFixed(1)}px`;
      paper.style.setProperty('--turn', `${turn}deg`);
      paper.style.setProperty('--at', `${(.5 + ((order * 7) % 10) * .16).toFixed(2)}s`);
      return paper;
    }));
  };
  title.append(layer);
  place();
  let width = title.offsetWidth;
  new ResizeObserver(() => {
    if (title.offsetWidth === width) return;
    width = title.offsetWidth;
    layer.classList.add('is-settled');
    place();
  }).observe(title);
  document.fonts?.ready.then(place);
};

const bunting = () => {
  const nav = document.querySelector<HTMLElement>('#bookingwhale .bw-nav');
  if (!nav || !matchMedia('(min-width: 901px)').matches) return;
  const string = document.createElementNS(svg, 'svg');
  string.setAttribute('class', 'bwx-ny-flags');
  string.setAttribute('aria-hidden', 'true');
  nav.append(string);
  const draw = () => {
    const width = nav.offsetWidth - 56;
    if (width <= 0) return;
    const swags = Math.max(3, Math.round(width / 160));
    const span = width / swags;
    let cord = 'M0 2';
    let flags = '';
    for (let swag = 0; swag < swags; swag++) {
      const x = swag * span;
      cord += `Q${(x + span / 2).toFixed(1)} 16 ${(x + span).toFixed(1)} 2`;
      for (let index = 0; index < 6; index++) {
        const t = (index + .5) / 6;
        const left = x + span * t - 6;
        const y = 2 + 28 * t * (1 - t);
        const n = swag * 6 + index;
        flags += `<path class="bwx-ny-flag" style="--i:${n % 6}" fill="${PAPER[n % 3]}" d="M${left.toFixed(1)} ${y.toFixed(1)}h12l-6 13z"/>`;
      }
    }
    string.setAttribute('viewBox', `0 0 ${width} 26`);
    string.style.width = `${width}px`;
    string.innerHTML = `${flags}<path d="${cord}" fill="none" stroke="#7d1018" stroke-width="1"/>`;
  };
  draw();
  new ResizeObserver(draw).observe(nav);
};

const popPaper = (from: HTMLElement, count: number) => {
  if (reduced.matches || document.visibilityState !== 'visible') return;
  const box = from.getBoundingClientRect();
  if (box.bottom < 0 || box.top > window.innerHeight) return;
  const layer = document.createElement('span');
  layer.className = 'bwx-ny-pop';
  layer.setAttribute('aria-hidden', 'true');
  document.querySelector('#bookingwhale')?.append(layer);
  const reach = Math.min(420, window.innerWidth * .42);
  const runs = Array.from({ length: count }, (_, index) => {
    const paper = strip(index);
    paper.style.left = `${box.left + box.width / 2}px`;
    paper.style.top = `${box.top + box.height / 2}px`;
    layer.append(paper);
    const angle = -Math.PI * (.08 + .84 * Math.random());
    const force = reach * (.35 + Math.random() * .65);
    const x = Math.cos(angle) * force;
    const y = Math.sin(angle) * force * .5;
    const turn = (Math.random() - .5) * 1100;
    return paper.animate([
      { transform: 'translate(-50%, -50%) scale(.4)', opacity: 1, easing: 'cubic-bezier(.1,.7,.3,1)' },
      { transform: `translate(${x * .8}px, ${y}px) rotate(${turn * .5}deg) rotateX(200deg)`, opacity: 1, offset: .35, easing: 'cubic-bezier(.4,0,.8,.7)' },
      { transform: `translate(${x}px, ${y + 260 + Math.random() * 160}px) rotate(${turn}deg) rotateX(720deg)`, opacity: 0 },
    ], { duration: 2200 + Math.random() * 1200, fill: 'both' }).finished;
  });
  Promise.allSettled(runs).then(() => layer.remove());
};

export function start() {
  bunting();
  const season = seasons.find(({ id }) => id === 'new-year');
  const intro = document.querySelector<HTMLElement>('.bwx-intro');
  const title = intro?.querySelector<HTMLElement>('.bwx-intro-title');
  const greeting = intro?.querySelector<HTMLElement>('.bwx-season-greeting[data-season-greeting=new-year]');
  const digit = greeting?.querySelector<HTMLElement>('.bwx-season-year [data-digit]');
  if (!season?.countdown?.at || !season.year || !intro || !title || !greeting || !digit) return;
  const last = season.year.slice(-1);
  paintSky(intro, title);
  fallingPaper(intro);
  landedPaper(title);
  new IntersectionObserver(([entry]) => intro.classList.toggle('bwx-ny-rest', !entry.isIntersecting)).observe(intro);
  greeting.addEventListener('click', () => popPaper(greeting, 26));
  if (document.documentElement.dataset.seasonPhase !== 'countdown') {
    window.setTimeout(() => popPaper(greeting, 34), 700);
    return;
  }
  startCountdown({
    season: season.id,
    at: Date.parse(season.countdown.at),
    summary: summaries[language()],
    onMinute: row => popPaper(row, 16),
    onFinish: () => {
      roll(digit, String(Number(last) - 1), false);
      window.setTimeout(() => {
        roll(digit, last, true);
        popPaper(greeting, 70);
      }, 500);
      window.setTimeout(() => popPaper(greeting, 50), 1700);
    },
  });
}
