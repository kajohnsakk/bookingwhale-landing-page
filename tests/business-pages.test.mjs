import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'parse5';
import { businessSlugs } from '../src/data/business-slugs.mjs';
import { businessPages } from '../src/data/business-pages.ts';
import { languageAlternates } from '../src/seo/routes.mjs';

const locales = [
  { locale: 'th', prefix: '' },
  { locale: 'en', prefix: '/en' },
  { locale: 'zh', prefix: '/zh' },
];
const slugs = businessSlugs.map(item => item.slug);
const slugsOfTier = tier => businessSlugs.filter(item => item.tier === tier).map(item => item.slug);
const thai = /[\u0E00-\u0E3E\u0E40-\u0E7F]/;
const copyAttributes = ['alt', 'title', 'aria-label', 'placeholder'];

const attribute = (node, name) => node.attrs?.find(item => item.name === name)?.value;
const nodes = node => [node, ...(node.childNodes || []).flatMap(nodes)];
const text = node => nodes(node).filter(item => item.nodeName === '#text').map(item => item.value).join('');
const hasClass = name => node => (attribute(node, 'class') || '').split(/\s+/).includes(name);
const links = node => nodes(node).filter(item => item.tagName === 'a' && attribute(item, 'href'));
const hrefs = node => links(node).map(item => attribute(item, 'href'));
const read = path => nodes(parse(readFileSync(new URL(`../dist${path}index.html`, import.meta.url), 'utf8')));
const businessPath = (prefix, slug) => `${prefix}/businesses/${slug}/`;
const meta = (page, key) => page.find(node => node.tagName === 'meta' && [attribute(node, 'name'), attribute(node, 'property')].includes(key))?.attrs.find(item => item.name === 'content')?.value;

function only(page, matches, label) {
  const found = page.filter(matches);
  assert.equal(found.length, 1, `${label}: expected one element, found ${found.length}`);
  return found[0];
}

function visibleCopy(node) {
  if (['script', 'style'].includes(node.tagName)) return [];
  if (node.tagName === 'a' && attribute(node, 'lang') === 'th') return [];
  if (node.nodeName === '#text') return [node.value];
  const own = (node.attrs || []).filter(item => copyAttributes.includes(item.name) || (node.tagName === 'meta' && item.name === 'content')).map(item => item.value);
  return [...own, ...(node.childNodes || []).flatMap(visibleCopy)];
}

test('the business slug list has entries and no duplicates', () => {
  assert.ok(slugs.length > 0);
  assert.equal(new Set(slugs).size, slugs.length);
});

for (const { locale, prefix } of locales) {
  test(`${locale} builds exactly the listed business pages`, () => {
    const folders = readdirSync(new URL(`../dist${prefix}/businesses/`, import.meta.url)).filter(name => name !== 'index.html');
    assert.deepEqual(folders.sort(), [...slugs].sort());
  });

  test(`${locale} business index links to every business`, () => {
    const page = read(`${prefix}/businesses/`);
    const cards = page.filter(hasClass('business-index-card')).map(card => [...new Set(hrefs(card))]);
    assert.deepEqual(cards, slugsOfTier('main').map(slug => [businessPath(prefix, slug)]));
    const specialists = page.filter(hasClass('business-specialists')).flatMap(hrefs);
    for (const slug of slugsOfTier('specialist')) assert.ok(specialists.includes(businessPath(prefix, slug)), slug);
  });

  test(`${locale} business pages link to every other business from the page content`, () => {
    for (const slug of slugs) {
      const main = only(read(businessPath(prefix, slug)), node => node.tagName === 'main', slug);
      const targets = hrefs(main);
      for (const other of slugs.filter(item => item !== slug)) {
        assert.ok(targets.includes(businessPath(prefix, other)), `${businessPath(prefix, slug)} → ${other}`);
      }
    }
  });

  test(`${locale} business pages have one h1 and unique search metadata`, () => {
    const titles = new Map();
    const descriptions = new Map();
    for (const path of [`${prefix}/businesses/`, ...slugs.map(slug => businessPath(prefix, slug))]) {
      const page = read(path);
      assert.ok(text(only(page, node => node.tagName === 'h1', path)).trim(), path);
      const title = text(only(page, node => node.tagName === 'title' && node.parentNode.tagName === 'head', path)).trim();
      const description = meta(page, 'description')?.trim();
      assert.ok(title, `${path}: title`);
      assert.ok(description, `${path}: description`);
      assert.ok(!titles.has(title), `${path} repeats the title of ${titles.get(title)}`);
      assert.ok(!descriptions.has(description), `${path} repeats the description of ${descriptions.get(description)}`);
      titles.set(title, path);
      descriptions.set(description, path);
    }
  });
}

test('every business page has alternates in all languages', () => {
  for (const slug of slugs) {
    assert.deepEqual(languageAlternates(`/businesses/${slug}/`), [
      { language: 'th', path: `/businesses/${slug}/` },
      { language: 'en', path: `/en/businesses/${slug}/` },
      { language: 'zh-Hans', path: `/zh/businesses/${slug}/` },
      { language: 'x-default', path: `/businesses/${slug}/` },
    ]);
  }
});

test('the navigation shows the listed businesses in order', () => {
  const listed = businessSlugs.filter(item => item.listed).map(item => item.slug);
  for (const { locale, prefix } of locales.filter(item => item.locale !== 'th')) {
    const menu = only(read(`${prefix}/businesses/`), hasClass('bw-business-nav-links'), locale);
    const items = links(menu).filter(item => !hasClass('bw-business-nav-overview')(item)).map(item => attribute(item, 'href'));
    assert.deepEqual(items, listed.map(slug => businessPath(prefix, slug)));
  }
});

test('main businesses have a card and specialist businesses have a category', () => {
  for (const { slug, tier } of businessSlugs) {
    assert.ok(['main', 'specialist'].includes(tier), `${slug}: tier`);
    if (tier === 'main') assert.ok(businessPages[slug].card, `${slug}: card`);
    if (tier === 'specialist') assert.ok(businessPages[slug].category, `${slug}: category`);
  }
});

test('Chinese business page metadata has no Thai text', () => {
  for (const slug of slugs) {
    const page = read(businessPath('/zh', slug));
    for (const key of ['description', 'og:description', 'og:image:alt']) {
      const value = meta(page, key);
      assert.ok(value, `${slug}: ${key}`);
      assert.doesNotMatch(value, thai, `${slug}: ${key}`);
    }
  }
});

test('English business pages have no Thai text outside links marked as Thai', () => {
  for (const slug of slugs) {
    const found = visibleCopy(parse(readFileSync(new URL(`../dist${businessPath('/en', slug)}index.html`, import.meta.url), 'utf8'))).filter(value => thai.test(value));
    assert.deepEqual(found, [], slug);
  }
});
