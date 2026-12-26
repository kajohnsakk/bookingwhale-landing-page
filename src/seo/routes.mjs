import { businessSlugs } from '../data/business-slugs.mjs';

const groups = [
  [{ language: 'en', path: '/en/' }, { language: 'th', path: '/' }, { language: 'zh-Hans', path: '/zh/' }, { language: 'x-default', path: '/' }],
  ...['contact', 'businesses', ...businessSlugs.map(item => `businesses/${item.slug}`)].map(path => [
    { language: 'th', path: `/${path}/` },
    { language: 'en', path: `/en/${path}/` },
    { language: 'zh-Hans', path: `/zh/${path}/` },
    { language: 'x-default', path: `/${path}/` },
  ]),
  [{ language: 'th', path: '/features/booking-deposit/' }, { language: 'en', path: '/en/features/booking-deposit/' }, { language: 'x-default', path: '/features/booking-deposit/' }],
];
export const canonicalPath = path => path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`;
export const languageAlternates = path => groups.find(group => group.some(item => item.path === canonicalPath(path))) || [];
