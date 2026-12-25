import { seasons } from '../../data/seasons';
import { language, roll, startCountdown } from './countdown';

const summaries = {
  th: (days: number) => `อีก ${days} วันถึงปีใหม่ 2027`,
  en: (days: number) => (days === 1 ? '1 day until 2027' : `${days} days until 2027`),
  zh: (days: number) => `距离 2027 年还有 ${days} 天`,
};

const reduced = matchMedia('(prefers-reduced-motion: reduce)');

type Shell = { x: number; y: number; size: number; sparks: number; tone: keyof typeof tones; light: number; at: number };

type Spark = { x: number; y: number; across: number; down: number; seed: number };

const tones = {
  gold: [[255, 244, 214], [255, 196, 104], [176, 98, 30]],
  red: [[255, 226, 208], [240, 74, 62], [140, 16, 28]],
  silver: [[255, 255, 255], [222, 214, 204], [112, 104, 100]],
};

const wideSky: Shell[] = [
  { x: .5, y: .16, size: .3, sparks: 90, tone: 'silver', light: .2, at: 0 },
  { x: .35, y: .3, size: .26, sparks: 90, tone: 'red', light: .26, at: 10 },
  { x: .67, y: .22, size: .28, sparks: 90, tone: 'gold', light: .24, at: 18 },
  { x: .13, y: .44, size: .62, sparks: 190, tone: 'gold', light: .95, at: 26 },
  { x: .88, y: .4, size: .7, sparks: 210, tone: 'red', light: 1, at: 44 },
  { x: .985, y: .78, size: .34, sparks: 110, tone: 'gold', light: .7, at: 62 },
  { x: .02, y: .86, size: .32, sparks: 110, tone: 'red', light: .7, at: 70 },
];

const narrowSky: Shell[] = [
  { x: .02, y: .24, size: .34, sparks: 110, tone: 'gold', light: .62, at: 0 },
  { x: .99, y: .2, size: .38, sparks: 120, tone: 'red', light: .74, at: 18 },
  { x: .94, y: .92, size: .22, sparks: 70, tone: 'gold', light: .42, at: 36 },
  { x: .06, y: .95, size: .22, sparks: 70, tone: 'red', light: .42, at: 44 },
];

const LIFE = 64;

const noise = (value: number) => {
  const wave = Math.sin(value * 127.1) * 43758.5453;
  return wave - Math.floor(wave);
};

const paintSky = (intro: HTMLElement) => {
  const sky = document.createElement('canvas');
  sky.className = 'bwx-ny-sky';
  sky.setAttribute('aria-hidden', 'true');
  intro.prepend(sky);
  const pen = sky.getContext('2d');
  if (!pen) return () => {};
  let frame = 0;
  let width = 0;
  let height = 0;
  let sparks: Spark[][] = [];
  let shells: Shell[] = [];
  let run = 0;

  const ready = () => {
    width = intro.offsetWidth;
    height = intro.offsetHeight;
    const density = Math.min(2, window.devicePixelRatio || 1);
    sky.width = Math.round(width * density);
    sky.height = Math.round(height * density);
    pen.setTransform(density, 0, 0, density, 0, 0);
    pen.globalCompositeOperation = 'lighter';
    pen.lineCap = 'round';
    shells = width > 1100 ? wideSky : narrowSky;
    sparks = shells.map((shell, order) => Array.from({ length: shell.sparks }, (_, index) => {
      const angle = index * 2.39996 + order;
      const depth = noise(index + order * 31) * 1.9 - .95;
      const force = shell.size * height * .058 * Math.sqrt(1 - depth * depth) * (.9 + noise(index * 3 + order) * .2);
      return { x: shell.x * width, y: shell.y * height, across: Math.cos(angle) * force, down: Math.sin(angle) * force, seed: noise(index * 7 + order) };
    }));
    frame = 0;
  };

  const rise = (shell: Shell, order: number) => {
    const x = shell.x * width;
    const y = shell.y * height;
    const lean = (noise(order * 9) - .5) * 46;
    const trail = pen.createLinearGradient(0, height, 0, y);
    const [, mid] = tones[shell.tone];
    trail.addColorStop(0, `rgba(${mid},0)`);
    trail.addColorStop(1, `rgba(${mid},${(.34 * shell.light).toFixed(3)})`);
    pen.strokeStyle = trail;
    pen.lineWidth = 1.1;
    pen.beginPath();
    pen.moveTo(x + lean, height);
    pen.quadraticCurveTo(x + lean * .2, y + (height - y) * .4, x, y);
    pen.stroke();
    const reach = shell.size * height;
    const haze = pen.createRadialGradient(x, y, 0, x, y, reach);
    haze.addColorStop(0, `rgba(${mid},${(.13 * shell.light).toFixed(3)})`);
    haze.addColorStop(1, `rgba(${mid},0)`);
    pen.fillStyle = haze;
    pen.fillRect(x - reach, y - reach, reach * 2, reach * 2);
  };

  const step = () => {
    shells.forEach((shell, order) => {
      const age = frame - shell.at;
      if (age === 0) rise(shell, order);
      if (age < 0 || age >= LIFE) return;
      const [hot, mid, cool] = tones[shell.tone];
      sparks[order].forEach(spark => {
        const life = LIFE * (.72 + spark.seed * .28);
        const fromX = spark.x;
        const fromY = spark.y;
        spark.across *= .945;
        spark.down = spark.down * .945 + shell.size * height * .00055;
        spark.x += spark.across;
        spark.y += spark.down;
        if (age < 2 || age > life) return;
        const t = age / life;
        const flicker = .7 + noise(spark.seed * 91 + age) * .3;
        const alpha = shell.light * flicker * (t < .16 ? t / .16 : 1 - ((t - .16) / .84) ** 1.7) * .8;
        const color = t < .3 ? hot : t < .68 ? mid : cool;
        pen.strokeStyle = `rgba(${color},${alpha.toFixed(3)})`;
        pen.lineWidth = (1.7 - t * 1.1) * (shell.light > .5 ? 1 : .7);
        pen.beginPath();
        pen.moveTo(fromX, fromY);
        pen.lineTo(spark.x, spark.y);
        pen.stroke();
      });
    });
    frame += 1;
    return frame < shells[shells.length - 1].at + LIFE;
  };

  const finish = () => {
    cancelAnimationFrame(run);
    ready();
    while (step());
  };

  const play = () => {
    if (reduced.matches || document.visibilityState !== 'visible') {
      finish();
      return;
    }
    cancelAnimationFrame(run);
    ready();
    const tick = () => { if (step()) run = requestAnimationFrame(tick); };
    run = requestAnimationFrame(tick);
  };

  play();
  new ResizeObserver(() => {
    if (intro.offsetWidth !== width || intro.offsetHeight !== height) finish();
  }).observe(intro);
  return play;
};

export function start() {
  const season = seasons.find(({ id }) => id === 'new-year');
  const intro = document.querySelector<HTMLElement>('.bwx-intro');
  const digit = intro?.querySelector<HTMLElement>('.bwx-season-greeting[data-season-greeting=new-year] .bwx-season-year [data-digit]');
  if (!season?.countdown?.at || !season.year || !intro || !digit) return;
  const last = season.year.slice(-1);
  const relight = paintSky(intro);
  if (document.documentElement.dataset.seasonPhase !== 'countdown') return;
  startCountdown({
    season: season.id,
    at: Date.parse(season.countdown.at),
    summary: summaries[language()],
    onFinish: () => {
      roll(digit, String(Number(last) - 1), false);
      window.setTimeout(() => {
        roll(digit, last, true);
        relight();
      }, 500);
    },
  });
}
