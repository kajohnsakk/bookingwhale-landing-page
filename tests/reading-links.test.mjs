import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { parse } from 'parse5';
import { articleDates } from '../src/seo/article-dates.mjs';

const dist = new URL('../dist/', import.meta.url);
const read = path => readFileSync(new URL(path, dist), 'utf8');
const articleLinks = path => {
  const found = new Set();
  const walk = node => {
    const href = node.tagName === 'a' && node.attrs.find(attribute => attribute.name === 'href')?.value;
    if (href && /^\/blog\/[a-z0-9-]+\/$/.test(href)) found.add(href);
    for (const child of node.childNodes || []) walk(child);
  };
  walk(parse(read(path)));
  return [...found];
};

test('the Thai home links straight to six existing articles', () => {
  const links = articleLinks('index.html');
  assert.equal(links.length, 6);
  for (const link of links) assert.ok(existsSync(new URL(`.${link}index.html`, dist)), link);
});

test('home copy names the booking and appointment systems people search for', () => {
  const html = read('index.html');
  assert.ok(html.includes('ระบบจองคิวออนไลน์'));
  assert.ok(html.includes('ระบบนัดหมาย'));
});

test('other home languages do not list Thai-only articles', () => {
  for (const path of ['en/index.html', 'zh/index.html']) assert.deepEqual(articleLinks(path), []);
});

test('each Thai business page links to at least three existing articles', () => {
  for (const slug of ['food-beverage', 'fitness-sports', 'services']) {
    const links = articleLinks(`businesses/${slug}/index.html`);
    assert.ok(links.length >= 3, `${slug}: ${links.length}`);
    for (const link of links) assert.ok(existsSync(new URL(`.${link}index.html`, dist)), link);
  }
});

test('sitemap dates articles by their real publish or update date only', () => {
  const dates = articleDates();
  const files = readdirSync(new URL('../src/content/blog/', import.meta.url)).filter(file => file.endsWith('.md'));
  assert.equal(dates.size, files.length);
  const entries = [...read('sitemap-0.xml').matchAll(/<url>(.*?)<\/url>/gs)].map(match => match[1]);
  let dated = 0;
  for (const entry of entries) {
    const path = new URL(entry.match(/<loc>(.*?)<\/loc>/)[1]).pathname;
    const lastmod = entry.match(/<lastmod>(.*?)<\/lastmod>/)?.[1];
    assert.equal(lastmod, dates.get(path), path);
    if (lastmod) dated += 1;
  }
  assert.equal(dated, files.length);
});
