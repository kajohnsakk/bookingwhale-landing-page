const reduced = matchMedia('(prefers-reduced-motion: reduce)');

export const fairyLights = (colors: string[], blink: boolean) => {
  const nav = document.querySelector<HTMLElement>('#bookingwhale .bw-nav');
  if (!nav || !matchMedia('(min-width: 901px)').matches) return;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.classList.add('bwx-lights');
  svg.setAttribute('aria-hidden', 'true');
  nav.append(svg);
  const draw = () => {
    const width = nav.offsetWidth - 56;
    if (width <= 0) return;
    const swags = Math.max(4, Math.round(width / 110));
    const span = width / swags;
    let wire = 'M0 2';
    let bulbs = '';
    for (let i = 0; i < swags; i++) {
      const x = i * span;
      wire += ` Q${(x + span / 2).toFixed(1)} 13 ${(x + span).toFixed(1)} 2`;
      [.25, .5, .75].forEach((t, index) => {
        const bx = x + span * t;
        const by = 2 + 11 * 2 * t * (1 - t);
        const n = i * 3 + index;
        bulbs += `<rect x="${(bx - 1.2).toFixed(1)}" y="${(by - .5).toFixed(1)}" width="2.4" height="2.4" rx=".6" fill="#8a94a6"/><ellipse class="bwx-light bwx-light-${n % 4}" cx="${bx.toFixed(1)}" cy="${(by + 5).toFixed(1)}" rx="2.6" ry="3.6" fill="${colors[n % colors.length]}"/>`;
      });
    }
    svg.setAttribute('viewBox', `0 0 ${width} 24`);
    svg.style.width = `${width}px`;
    svg.innerHTML = `<path d="${wire}" fill="none" stroke="#8a94a6" stroke-width="1"/>${bulbs}`;
  };
  draw();
  new ResizeObserver(draw).observe(nav);
  if (!blink || reduced.matches) return;
  let phase = 0;
  window.setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    phase = (phase + 1) % 4;
    svg.dataset.phase = String(phase);
  }, 650);
};
