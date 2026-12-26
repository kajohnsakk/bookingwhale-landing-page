import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { parse } from 'parse5';
import { businessSlugs } from '../src/data/business-slugs.mjs';
import { businessPages } from '../src/data/business-pages.ts';
import { tablePages } from '../src/data/table/index.ts';
import { clients } from '../src/data/clients.ts';

const dist = path => new URL(`../dist/${path}`, import.meta.url);
const attribute = (node, name) => node.attrs?.find(item => item.name === name)?.value;
const findAll = (node, matches) => [...(matches(node) ? [node] : []), ...(node.childNodes || []).flatMap(child => findAll(child, matches))];
const byTag = (node, tag) => findAll(node, item => item.tagName === tag);
const classesOf = node => (attribute(node, 'class') || '').split(/\s+/);
const byClass = (node, name) => findAll(node, item => classesOf(item).includes(name));
const textOf = node => node.nodeName === '#text' ? node.value : (node.childNodes || []).map(textOf).join('');
const lineText = line => typeof line === 'string' ? line : line.map(part => part.nowrap ?? part).join('');
const hrefs = node => byTag(node, 'a').map(item => attribute(item, 'href'));
const repeated = values => values.filter((value, index) => values.indexOf(value) !== index);
const sections = ['ct-hero', 'ct-clients', 'ct-kitchen', 'ct-payment', 'ct-menus', 'ct-faq', 'ct-closing', 'ct-links'];
const locales = [['th', ''], ['en', 'en/'], ['zh', 'zh/']];

for (const { slug } of businessSlugs.filter(item => item.layout === 'table')) {
  test(`${slug} has table page data`, () => assert.ok(tablePages[slug]));
  for (const [locale, prefix] of locales) {
    const load = () => parse(readFileSync(dist(`${prefix}businesses/${slug}/index.html`), 'utf8'));
    const loadMain = () => byTag(load(), 'main')[0];
    const copy = tablePages[slug].copy[locale];

    test(`${locale} ${slug} table page is complete and in order`, () => {
      const document = load();
      const main = byTag(document, 'main')[0];
      assert.equal(byTag(document, 'h1').length, 1);
      assert.equal(textOf(byTag(main, 'h1')[0]), lineText(copy.hero.title));
      const found = findAll(main, node => sections.some(name => classesOf(node).includes(name)));
      assert.deepEqual(found.map(node => sections.find(name => classesOf(node).includes(name))), sections);
      const headings = [copy.kitchen, copy.payment, copy.menus, copy.faq, copy.closing].map(item => lineText(item.title));
      assert.deepEqual(byTag(main, 'h2').map(textOf).slice(1, -1), headings);
      const ids = findAll(document, node => attribute(node, 'id') !== undefined).map(node => attribute(node, 'id'));
      assert.deepEqual(repeated(ids), []);
      assert.doesNotMatch(textOf(main), /\[[^\]]+\]/);
      for (const name of ['is-wait', 'is-run']) assert.deepEqual(byClass(main, name), []);
    });

    test(`${locale} ${slug} describes every sample screen and labels it as a sample`, () => {
      const main = loadMain();
      const spoken = [copy.hero.srText, copy.kitchen.dietary.srText, copy.kitchen.month.srText, copy.payment.srText];
      assert.deepEqual(byClass(main, 'sx-sr').map(textOf), spoken);
      const screens = findAll(main, node => classesOf(node).some(name => ['ct-phone', 'ct-card'].includes(name)));
      assert.equal(screens.length, 6);
      assert.ok(screens.every(node => attribute(node, 'aria-hidden') === 'true'));
      assert.equal(textOf(byClass(main, 'ct-note')[0]), copy.note);
    });

    test(`${locale} ${slug} keeps a style for every class the page adds`, () => {
      const html = readFileSync(dist(`${prefix}businesses/${slug}/index.html`), 'utf8');
      const names = [...new Set(findAll(loadMain(), node => attribute(node, 'class')).flatMap(classesOf))];
      assert.ok(names.includes('ct-night-selected'));
      assert.deepEqual(names.filter(name => name.startsWith('ct-night') && !html.includes(`.${name}{`)), []);
    });

    test(`${locale} ${slug} photos exist, are described and appear once`, () => {
      const main = loadMain();
      const images = byTag(main, 'img').filter(node => attribute(node, 'src').includes(`/business/${slug}/`));
      assert.equal(images.length, Object.keys(tablePages[slug].photos).length);
      assert.deepEqual(repeated(images.map(node => attribute(node, 'src'))), []);
      const decorative = byTag(byClass(main, 'ct-phone-booking')[0], 'img');
      assert.ok(images.filter(node => !decorative.includes(node)).every(node => attribute(node, 'alt')));
      const sources = [...byTag(main, 'img'), ...byTag(main, 'source')].flatMap(node => [attribute(node, 'src'), ...(attribute(node, 'srcset') || '').split(',').map(item => item.trim().split(/\s+/)[0])]).filter(Boolean);
      assert.deepEqual(sources.filter(source => !existsSync(dist(source.slice(1)))), []);
    });

    test(`${locale} ${slug} shows only listed clients`, () => {
      const [strip] = byClass(loadMain(), 'ct-clients');
      const expected = clients.filter(client => copy.clients.places[client.slug]);
      assert.equal(expected.length, Object.keys(copy.clients.places).length);
      assert.deepEqual(byTag(strip, 'strong').map(textOf), expected.map(client => client.name));
    });

    test(`${locale} ${slug} links to contact, the guides and every other business, nearby first`, () => {
      const main = loadMain();
      const contact = `/${prefix}contact/?business=${slug}`;
      assert.deepEqual(hrefs(byClass(main, 'ct-hero')[0]), [contact, 'tel:0970166045']);
      assert.equal(hrefs(byClass(main, 'ct-closing')[0])[0], contact);
      const guides = byClass(main, 'ct-link').map(node => attribute(node, 'href'));
      assert.equal(guides.length, 2);
      assert.deepEqual(guides.filter(href => !existsSync(dist(`${href.slice(1)}index.html`))), []);
      const nearby = businessPages[slug].nearby ?? [];
      const others = businessSlugs.map(item => item.slug).filter(item => item !== slug && !nearby.includes(item));
      assert.deepEqual(hrefs(byClass(main, 'ct-links')[0]), [...nearby, ...others].map(item => `/${prefix}businesses/${item}/`));
    });

    test(`${locale} ${slug} answers match the search data`, () => {
      const document = load();
      const { items } = copy.faq;
      const details = byTag(byTag(document, 'main')[0], 'details');
      assert.deepEqual(details.map(node => [textOf(byTag(node, 'summary')[0]).trim(), textOf(byTag(node, 'p')[0])]), items);
      const graph = byTag(document, 'script').filter(node => attribute(node, 'type') === 'application/ld+json').flatMap(node => JSON.parse(textOf(node))['@graph']);
      const faq = graph.find(node => node['@type'] === 'FAQPage');
      assert.deepEqual(faq.mainEntity.map(item => [item.name, item.acceptedAnswer.text]), items);
    });
  }
}
