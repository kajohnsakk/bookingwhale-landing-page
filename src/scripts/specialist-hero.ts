import { registerStage } from './specialist-stage';

const root = document.querySelector<HTMLElement>('.hx-figure');
const visual = root?.querySelector<HTMLElement>('.hx-visual');
const button = root?.querySelector<HTMLButtonElement>('.hx-replay');
const label = button?.querySelector('span');

if (root && visual && button && label) {
  const { pause = '', resume = '', replay = '' } = label.dataset;
  const arrivedInTime = root.classList.contains('is-wait');
  const stage = registerStage(root, { visual, button, labels: { pause, resume, replay }, onYield: 'finish', onPlay: () => {} });
  window.clearTimeout(Number(root.dataset.timer));
  if (!arrivedInTime) stage.finish();
  root.addEventListener('animationend', ({ animationName }) => {
    if (animationName === 'hx-message') stage.finish();
  });
}
