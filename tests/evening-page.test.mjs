import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { parse } from 'parse5';
import { businessSlugs } from '../src/data/business-slugs.mjs';
import { businessPages } from '../src/data/business-pages.ts';
import { eveningPages } from '../src/data/evening/index.ts';
import { clients } from '../src/data/clients.ts';

const dist = path => new URL(`../dist/${path}`, import.meta.url);
const attribute = (node, name) => node.attrs?.find(item => item.name === name)?.value;
const findAll = (node, matches) => [...(matches(node) ? [node] : []), ...(node.childNodes || []).flatMap(child => findAll(child, matches))];
const byTag = (node, tag) => findAll(node, item => item.tagName === tag);
const byClass = (node, name) => findAll(node, item => (attribute(item, 'class') || '').split(/\s+/).includes(name));
const textOf = node => node.nodeName === '#text' ? node.value : (node.childNodes || []).map(textOf).join('');
const lineText = line => typeof line === 'string' ? line : line.map(part => part.nowrap ?? part).join('');
const hrefs = node => byTag(node, 'a').map(item => attribute(item, 'href'));
const repeated = values => values.filter((value, index) => values.indexOf(value) !== index);
const moments = ['rounds', 'deposit', 'reminder', 'prepare', 'returning'];
const sections = ['ev-hero', 'ev-clients', 'ev-story', 'ev-special', 'ev-faq', 'ev-closing', 'ev-links'];
const locales = [['th', ''], ['en', 'en/'], ['zh', 'zh/']];

for (const { slug } of businessSlugs.filter(item => item.layout === 'evening')) {
  test(`${slug} has evening page data`, () => assert.ok(eveningPages[slug]));
  test(`${slug} calendar opens the days under Friday and Saturday`, () => {
    for (const [locale] of locales) {
      const card = eveningPages[slug].copy[locale].returning.card;
      if (!('month' in card)) continue;
      assert.equal(card.weekdays.length, 7);
      assert.deepEqual(card.open.filter(day => day > card.days || ![5, 6].includes(day % 7)), []);
    }
  });
  for (const [locale, prefix] of locales) {
    const load = () => parse(readFileSync(dist(`${prefix}businesses/${slug}/index.html`), 'utf8'));

    test(`${locale} ${slug} evening page is complete and in order`, () => {
      const document = load();
      const main = byTag(document, 'main')[0];
      const copy = eveningPages[slug].copy[locale];
      assert.equal(byTag(document, 'h1').length, 1);
      assert.equal(textOf(byTag(main, 'h1')[0]), `${lineText(copy.hero.title)} ${lineText(copy.hero.accent)}`);
      const found = findAll(main, node => sections.some(name => (attribute(node, 'class') || '').split(/\s+/).includes(name)));
      assert.deepEqual(found.map(node => sections.find(name => attribute(node, 'class').split(/\s+/).includes(name))), sections);
      const ids = findAll(document, node => attribute(node, 'id') !== undefined).map(node => attribute(node, 'id'));
      assert.deepEqual(repeated(ids), []);
      assert.doesNotMatch(textOf(main), /\[[^\]]+\]/);
      for (const name of ['is-wait', 'is-run']) assert.deepEqual(byClass(main, name), []);
    });

    test(`${locale} ${slug} tells the five moments in order`, () => {
      const main = byTag(load(), 'main')[0];
      const copy = eveningPages[slug].copy[locale];
      const texts = byClass(main, 'ev-text');
      assert.deepEqual(texts.map(node => textOf(byClass(node, 'ev-when')[0])), moments.map(name => copy[name].when));
      assert.deepEqual(texts.map(node => textOf(byTag(node, 'h3')[0])), moments.map(name => lineText(copy[name].title)));
      assert.deepEqual(texts.map(node => byTag(node, 'li').length), moments.map(name => copy[name].points.length));
      const spoken = byClass(main, 'sx-sr').map(textOf);
      assert.deepEqual(spoken, [copy.booking.srText, ...moments.map(name => copy[name].srText), copy.special.night.srText]);
    });

    test(`${locale} ${slug} photos exist, are described and appear once`, () => {
      const main = byTag(load(), 'main')[0];
      const images = byTag(main, 'img').filter(node => attribute(node, 'src').includes(`/business/${slug}/`));
      assert.equal(images.length, Object.keys(eveningPages[slug].photos).length);
      assert.deepEqual(repeated(images.map(node => attribute(node, 'src'))), []);
      assert.ok(images.slice(1).every(node => attribute(node, 'alt')));
      const sources = [...byTag(main, 'img'), ...byTag(main, 'source')].flatMap(node => [attribute(node, 'src'), ...(attribute(node, 'srcset') || '').split(',').map(item => item.trim().split(/\s+/)[0])]).filter(Boolean);
      assert.deepEqual(sources.filter(source => !existsSync(dist(source.slice(1)))), []);
    });

    test(`${locale} ${slug} shows only listed clients`, () => {
      const [strip] = byClass(byTag(load(), 'main')[0], 'ev-clients');
      const { places } = eveningPages[slug].copy[locale].clients;
      const expected = clients.filter(client => places[client.slug]);
      assert.equal(expected.length, Object.keys(places).length);
      assert.deepEqual(byTag(strip, 'strong').map(textOf), expected.map(client => client.name));
    });

    test(`${locale} ${slug} links to contact and every other business, nearby first`, () => {
      const main = byTag(load(), 'main')[0];
      const contact = `/${prefix}contact/?business=${slug}`;
      assert.deepEqual(hrefs(byClass(main, 'ev-hero')[0]), [contact, 'tel:0970166045']);
      assert.equal(hrefs(byClass(main, 'ev-closing')[0])[0], contact);
      const nearby = businessPages[slug].nearby ?? [];
      const others = businessSlugs.map(item => item.slug).filter(item => item !== slug && !nearby.includes(item));
      assert.deepEqual(hrefs(byClass(main, 'ev-links')[0]), [...nearby, ...others].map(item => `/${prefix}businesses/${item}/`));
    });

    test(`${locale} ${slug} answers match the search data`, () => {
      const document = load();
      const { items } = eveningPages[slug].copy[locale].faq;
      const details = byTag(byTag(document, 'main')[0], 'details');
      assert.deepEqual(details.map(node => [textOf(byTag(node, 'summary')[0]).trim(), textOf(byTag(node, 'p')[0])]), items);
      const graph = byTag(document, 'script').filter(node => attribute(node, 'type') === 'application/ld+json').flatMap(node => JSON.parse(textOf(node))['@graph']);
      const faq = graph.find(node => node['@type'] === 'FAQPage');
      assert.deepEqual(faq.mainEntity.map(item => [item.name, item.acceptedAnswer.text]), items);
    });
  }
}
