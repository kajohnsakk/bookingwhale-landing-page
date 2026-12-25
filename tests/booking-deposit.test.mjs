import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'parse5';

const read = path => readFileSync(new URL(`../dist/${path}`, import.meta.url), 'utf8');
const flatten = node => [node, ...(node.childNodes || []).flatMap(flatten)];
const attr = (node, name) => node.attrs?.find(item => item.name === name)?.value;
const text = node => ['style', 'script'].includes(node.tagName) ? '' : node.value || (node.childNodes || []).map(text).join('');
const routes = { th: 'features/booking-deposit/', en: 'en/features/booking-deposit/' };
const page = locale => flatten(parse(read(`${routes[locale]}index.html`)));

for (const locale of ['th', 'en']) {
  test(`${locale} booking deposit page has two languages, one h1 and no FAQ schema`, () => {
    const nodes = page(locale);
    assert.equal(attr(nodes.find(node => node.tagName === 'html'), 'lang'), locale);
    const alternates = nodes.filter(node => node.tagName === 'link' && attr(node, 'hreflang')).map(node => [attr(node, 'hreflang'), new URL(attr(node, 'href')).pathname]);
    assert.deepEqual(alternates, [['th', `/${routes.th}`], ['en', `/${routes.en}`], ['x-default', `/${routes.th}`]]);
    const languages = Object.fromEntries(nodes.filter(node => attr(node, 'data-language')).map(node => [attr(node, 'data-language'), attr(node, 'href')]));
    assert.deepEqual(languages, { en: `/${routes.en}`, th: `/${routes.th}`, zh: '/zh/' });
    const levels = nodes.filter(node => /^h[1-6]$/.test(node.tagName)).map(node => Number(node.tagName[1]));
    assert.equal(levels.filter(level => level === 1).length, 1);
    levels.forEach((level, i) => assert.ok(level <= (levels[i - 1] ?? 0) + 1));
    const graph = JSON.parse(nodes.find(node => attr(node, 'type') === 'application/ld+json').childNodes[0].value)['@graph'].map(item => item['@type']);
    assert.ok(graph.includes('WebPage') && graph.includes('BreadcrumbList') && !graph.includes('FAQPage'));
    const photos = nodes.filter(node => node.tagName === 'img').map(node => attr(node, 'src')).filter(src => /business|showcase/.test(src));
    assert.equal(photos.length, 2);
    assert.equal(new Set(photos).size, 2);
  });
}

test('English booking deposit page contains no Thai copy', () => {
  const nodes = page('en');
  assert.doesNotMatch(text(nodes.find(node => node.tagName === 'main')), /[ก-๛]/);
  for (const node of nodes) for (const name of ['alt', 'title', 'aria-label', 'content']) assert.doesNotMatch(attr(node, name) || '', /[ก-๛]/);
});

test('entry pages link to the booking deposit page and Chinese pages do not', () => {
  for (const path of ['', 'businesses/food-beverage/', 'businesses/fitness-sports/', 'businesses/services/']) {
    assert.ok(read(`${path}index.html`).includes(`href="/${routes.th}"`), path);
    assert.ok(read(`en/${path}index.html`).includes(`href="/${routes.en}"`), path);
    assert.ok(!read(`zh/${path}index.html`).includes('features/booking-deposit'), path);
  }
  assert.ok(read('blog/reduce-no-show-80-percent/index.html').includes(`href="/${routes.th}"`));
  for (const file of readdirSync(new URL('../dist/', import.meta.url), { recursive: true }).filter(name => /\.(html|xml)$/.test(name))) assert.ok(!read(file).includes('/zh/features/'), file);
});
