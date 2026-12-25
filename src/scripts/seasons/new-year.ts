import { seasons } from '../../data/seasons';
import { language, roll, startCountdown } from './countdown';
import { fairyLights } from './lights';
import { snow } from './snow';

const summaries = {
  th: (days: number) => `อีก ${days} วันถึงปีใหม่ 2027`,
  en: (days: number) => (days === 1 ? '1 day until 2027' : `${days} days until 2027`),
  zh: (days: number) => `距离 2027 年还有 ${days} 天`,
};

export function start() {
  fairyLights(['#c99b3f', '#e2c077'], false);
  const season = seasons.find(({ id }) => id === 'new-year');
  const greeting = document.querySelector<HTMLElement>('.bwx-season-greeting[data-season-greeting=new-year]');
  const digit = greeting?.querySelector<HTMLElement>('.bwx-season-year [data-digit]');
  if (!season?.countdown?.at || !season.year || !digit) return;
  const last = season.year.slice(-1);
  const main = document.querySelector<HTMLElement>('#main-content');
  const hero = document.querySelector<HTMLElement>('.bw-hero-live');
  if (main && hero) snow(main, { color: '#c99b3f', foil: true, density: 30000, className: 'bwx-snow-top', watch: [hero], height: () => hero.getBoundingClientRect().bottom - main.getBoundingClientRect().top, avoid: () => [...document.querySelectorAll('.bwx-intro-title, .bwx-season-greeting, .bwx-proof > *, #top .bw-hero-copy > *')] });
  if (document.documentElement.dataset.seasonPhase !== 'countdown') return;
  startCountdown({
    season: season.id,
    at: Date.parse(season.countdown.at),
    summary: summaries[language()],
    onFinish: () => {
      roll(digit, String(Number(last) - 1), false);
      window.setTimeout(() => roll(digit, last, true), 500);
    },
  });
}
