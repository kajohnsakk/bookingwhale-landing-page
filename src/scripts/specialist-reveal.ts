import { registerReveal } from './specialist-stage';

document.querySelectorAll<HTMLElement>('.sx-page [data-sx-reveal]').forEach(visual => registerReveal(visual, visual));
