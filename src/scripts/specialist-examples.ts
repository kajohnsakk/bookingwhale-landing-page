import { registerStage, type Stage } from './specialist-stage.ts';

export function registerExamples(root: HTMLElement): Stage {
  const all = <T extends HTMLElement>(selector: string) => [...root.querySelectorAll<T>(selector)];
  const find = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const tiles = all<HTMLButtonElement>('.sf-tile');
  const layers = [all('.sf-scene'), all('.sf-about-item')];
  const about = find('.sf-about');
  const contexts = all('.sf-context');
  const button = find<HTMLButtonElement>('.sf-play');
  const { pause = '', resume = '', replay = '' } = find('.sf-control').dataset;
  let current = 0;
  let choosing = false;
  let single = false;

  const show = (index: number) => {
    current = index;
    tiles.forEach((tile, position) => tile.setAttribute('aria-pressed', String(position === index)));
    for (const layer of layers) layer.forEach((item, position) => {
      item.classList.toggle('is-current', position === index);
      item.setAttribute('aria-hidden', String(position !== index));
    });
  };

  const stage = registerStage(root, {
    visual: find('.sf-frame'),
    button,
    labels: { pause, resume, replay },
    onYield: 'pause',
    onPlay: () => {
      single = choosing;
      if (!choosing) show(0);
    },
  });

  const choose = (index: number) => {
    about.setAttribute('aria-live', 'polite');
    stage.finish();
    show(index);
    choosing = true;
    stage.play();
    choosing = false;
  };

  layers[1].forEach((item, index) => item.replaceChildren(...contexts[index].cloneNode(true).childNodes));
  tiles.forEach((tile, index) => {
    tile.disabled = false;
    tile.addEventListener('click', () => choose(index));
  });

  root.addEventListener('animationend', event => {
    if (event.animationName !== 'sf-progress' || stage.state() !== 'run' || !tiles[current].contains(event.target as Node)) return;
    if (single || current === tiles.length - 1) stage.finish();
    else show(current + 1);
  });

  return stage;
}
