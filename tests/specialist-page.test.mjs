import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { parse } from 'parse5';
import { businessSlugs } from '../src/data/business-slugs.mjs';
import { businessPages } from '../src/data/business-pages.ts';
import { bookingCostSliderMax, calculateBookingCost } from '../src/lib/booking-cost.ts';
import { specialistPages, specialistUi } from '../src/data/specialist/index.ts';

const dist = path => new URL(`../dist/${path}`, import.meta.url);
const attribute = (node, name) => node.attrs?.find(item => item.name === name)?.value;
const findAll = (node, matches) => [...(matches(node) ? [node] : []), ...(node.childNodes || []).flatMap(child => findAll(child, matches))];
const byTag = (node, tag) => findAll(node, item => item.tagName === tag);
const textOf = node => node.nodeName === '#text' ? node.value : (node.childNodes || []).map(textOf).join('');
const copyTags = new Set(['h1', 'h2', 'h3', 'h4', 'p', 'li', 'summary']);
const longCopy = (node, outer = []) => {
  const text = copyTags.has(node.tagName) ? textOf(node).replace(/\s+/g, ' ').trim() : '';
  const counted = text.length >= 40 && !outer.includes(text);
  return [...(counted ? [text] : []), ...(node.childNodes || []).flatMap(child => longCopy(child, counted ? [...outer, text] : outer))];
};
const repeated = values => values.filter((value, index) => values.indexOf(value) !== index);
const hasClass = (node, name) => (attribute(node, 'class') || '').split(/\s+/).includes(name);
const byClass = (node, name) => findAll(node, item => hasClass(item, name));
const sectionOrder = ['sx-hero-copy', 'business-value', 'sx-timeline', 'business-scenarios', 'booking-cost', 'sx-prep', 'business-questions', 'sx-closing', 'sx-links'];
const requiredSections = ['sx-hero-copy', 'business-value', 'sx-timeline', 'business-scenarios', 'booking-cost', 'sx-prep', 'business-questions', 'sx-closing', 'sx-links'];
const sectionOf = node => sectionOrder.find(name => attribute(node, 'id') === name || hasClass(node, name));
const numberLocales = { th: 'th-TH', en: 'en-US', zh: 'zh-CN' };
const locales = [['th', ''], ['en', 'en/'], ['zh', 'zh/']];

for (const { slug } of businessSlugs.filter(item => item.layout === 'specialist')) {
  test(`${slug} has specialist page data`, () => assert.ok(specialistPages[slug]));
  for (const [locale, prefix] of locales) {
    test(`${locale} ${slug} specialist page is complete`, () => {
      const document = parse(readFileSync(dist(`${prefix}businesses/${slug}/index.html`), 'utf8'));
      const main = byTag(document, 'main')[0];
      assert.equal(findAll(main, node => attribute(node, 'class')?.split(/\s+/).includes('sx-page')).length, 1);
      assert.equal(byTag(document, 'h1').length, 1);
      assert.equal(byTag(main, 'h2').length, 8);
      assert.deepEqual(byTag(main, 'details').filter(node => attribute(node, 'open') !== undefined), []);
      const ids = findAll(document, node => attribute(node, 'id') !== undefined).map(node => attribute(node, 'id'));
      assert.deepEqual(repeated(ids), []);
      const anchors = byTag(document, 'a').map(node => attribute(node, 'href')).filter(href => href?.startsWith('#'));
      assert.deepEqual(anchors.filter(href => !ids.includes(decodeURIComponent(href.slice(1)))), []);
      const sources = findAll(document, node => node.attrs?.length > 0).flatMap(node => [
        attribute(node, 'src'),
        ...(attribute(node, 'srcset') || '').split(',').map(item => item.trim().split(/\s+/)[0]),
      ]).filter(source => source?.startsWith('/assets/'));
      assert.deepEqual(sources.filter(source => !existsSync(dist(source.split(/[?#]/)[0].slice(1)))), []);
      assert.deepEqual(repeated(longCopy(main)), []);
    });
    test(`${locale} ${slug} sections follow the approved order`, () => {
      const main = byTag(parse(readFileSync(dist(`${prefix}businesses/${slug}/index.html`), 'utf8')), 'main')[0];
      const sections = findAll(main, sectionOf).map(sectionOf);
      assert.deepEqual(sections, sectionOrder.filter(name => requiredSections.includes(name) || sections.includes(name)));
    });
    test(`${locale} ${slug} hero and closing links are correct`, () => {
      const main = byTag(parse(readFileSync(dist(`${prefix}businesses/${slug}/index.html`), 'utf8')), 'main')[0];
      const contact = `/${prefix}contact/?business=${slug}`;
      const hrefs = name => byClass(main, name).flatMap(node => byTag(node, 'a')).map(node => attribute(node, 'href'));
      assert.deepEqual(hrefs('sx-hero-copy'), [contact, '#business-scenarios']);
      assert.deepEqual(hrefs('sx-closing'), [contact]);
    });
    test(`${locale} ${slug} examples start on the first of three scenes`, () => {
      const main = byTag(parse(readFileSync(dist(`${prefix}businesses/${slug}/index.html`), 'utf8')), 'main')[0];
      const examples = findAll(main, node => attribute(node, 'id') === 'business-scenarios')[0];
      const tiles = byClass(examples, 'sf-tile');
      assert.deepEqual(tiles.map(node => attribute(node, 'aria-pressed')), ['true', 'false', 'false']);
      assert.ok(tiles.every(node => node.tagName === 'button' && attribute(node, 'disabled') !== undefined && textOf(node).trim()));
      const scenes = byClass(examples, 'sf-scene');
      assert.deepEqual(scenes.map(node => attribute(node, 'aria-hidden')), ['false', 'true', 'true']);
      assert.deepEqual(scenes.map(node => attribute(node, 'aria-label')), specialistPages[slug].copy[locale].examples.items.map(item => item.srText));
      assert.ok(byClass(examples, 'sf-play').every(node => attribute(node, 'hidden') !== undefined));
      const photosIn = node => byTag(node, 'img').map(image => attribute(image, 'src').replace(/-\d+\.\w+$/, ''));
      const photos = byClass(examples, 'sf-photo').flatMap(photosIn);
      assert.equal(photos.length, 3);
      assert.deepEqual(repeated(photos), []);
      assert.deepEqual(photos.filter(photo => photosIn(main).filter(item => item === photo).length > 1), []);
    });
    test(`${locale} ${slug} lists each example once with its setup`, () => {
      const main = byTag(parse(readFileSync(dist(`${prefix}businesses/${slug}/index.html`), 'utf8')), 'main')[0];
      const examples = findAll(main, node => attribute(node, 'id') === 'business-scenarios')[0];
      const { items } = specialistPages[slug].copy[locale].examples;
      const lineText = line => typeof line === 'string' ? line : line.map(part => part.nowrap ?? part).join('');
      assert.deepEqual(byTag(examples, 'summary').map(node => attribute(node, 'aria-label')), items.map(item => `${specialistUi[locale].seeSetup}: ${item.title}`));
      assert.deepEqual(byTag(examples, 'h3').map(textOf), items.map(item => item.title));
      assert.deepEqual(byTag(examples, 'details').map(node => byTag(node, 'p').map(textOf)), items.map(item => [item.summary, lineText(item.setup), item.outcome]));
      for (const { context } of items) assert.equal(textOf(examples).split(lineText(context)).length, 2);
      assert.ok(byClass(examples, 'sf-about-item').every(node => !textOf(node)));
    });
    test(`${locale} ${slug} hero stage is served as its final frame`, () => {
      const main = byTag(parse(readFileSync(dist(`${prefix}businesses/${slug}/index.html`), 'utf8')), 'main')[0];
      const { shop, steps } = specialistPages[slug].copy[locale].heroStage;
      const figure = byClass(main, 'hx-figure')[0];
      const text = node => textOf(node).replace(/\s+/g, ' ').trim();
      const roll = name => byClass(byClass(figure, name)[0], 'hx-roll').flatMap(node => byTag(node, 'b')).map(text);
      const guests = byClass(figure, 'hx-guest');
      assert.deepEqual(findAll(figure, node => /(?:^|\s)is-/.test(attribute(node, 'class') || '')), []);
      assert.deepEqual(roll('hx-count'), [shop.before, shop.after].map(String));
      assert.ok(text(byClass(figure, 'hx-count')[0]).endsWith(`/${shop.capacity}`));
      assert.deepEqual(roll('hx-free'), shop.capacity === 1 ? [shop.free.available, shop.free.full] : [shop.capacity - shop.before, shop.capacity - shop.after].map(String));
      assert.equal(guests.length, shop.guests.length);
      assert.ok(hasClass(guests.at(-1), 'hx-new') && text(guests.at(-1)).includes(shop.guests.at(-1).name));
      assert.deepEqual(byClass(figure, 'hx-caption').flatMap(node => byTag(node, 'li')).map(text), steps);
      assert.deepEqual(byTag(figure, 'button').map(node => attribute(node, 'hidden')), ['']);
      assert.equal(attribute(byClass(figure, 'hx-visual')[0], 'aria-hidden'), 'true');
      assert.ok(text(byClass(figure, 'sx-sr')[0]));
      const script = textOf(byTag(figure, 'script')[0]);
      assert.ok(Buffer.byteLength(script) <= 300, `${Buffer.byteLength(script)} bytes`);
    });
    test(`${locale} ${slug} proof and timeline are complete without motion`, () => {
      const main = byTag(parse(readFileSync(dist(`${prefix}businesses/${slug}/index.html`), 'utf8')), 'main')[0];
      const { proof, timeline } = specialistPages[slug].copy[locale];
      const [value] = findAll(main, node => attribute(node, 'id') === 'business-value');
      assert.equal(byTag(value, 'h2').length, 1);
      assert.ok(textOf(value).includes(specialistUi[locale].photoLabel));
      assert.ok(textOf(value).includes(proof.card.extraValue));
      const [section] = byClass(main, 'sx-timeline');
      const stops = byTag(section, 'li');
      assert.equal(stops.length, 4);
      assert.deepEqual(stops.map(stop => byTag(stop, 'h3').map(textOf)), timeline.stops.map(stop => [stop.title]));
      assert.deepEqual(stops.map(stop => hasClass(stop, 'sx-timeline-active')), timeline.stops.map((_, index) => index === timeline.active));
      const { readMore } = specialistUi[locale];
      assert.deepEqual(byTag(section, 'summary').map(node => attribute(node, 'aria-label')), timeline.stops.filter(stop => stop.more).map(stop => `${readMore}: ${stop.title}`));
      assert.ok(byTag(section, 'p').some(node => textOf(node) === timeline.planNote));
      assert.ok(textOf(section).includes(timeline.phone.message));
      for (const name of ['is-wait', 'is-run']) assert.deepEqual(byClass(main, name), []);
    });
    test(`${locale} ${slug} calculator starts from the page example`, () => {
      const main = byTag(parse(readFileSync(dist(`${prefix}businesses/${slug}/index.html`), 'utf8')), 'main')[0];
      const [section] = findAll(main, node => attribute(node, 'id') === 'booking-cost');
      const { cost } = specialistPages[slug];
      const estimate = calculateBookingCost(cost);
      assert.equal(estimate.valid, true);
      assert.ok(cost.value <= bookingCostSliderMax.value);
      const shown = name => findAll(section, node => attribute(node, name) !== undefined).map(textOf);
      const format = (value, digits) => new Intl.NumberFormat(numberLocales[locale], { maximumFractionDigits: digits }).format(value);
      assert.deepEqual(shown('data-cost-hours'), [format(estimate.hours, 1)]);
      assert.deepEqual(shown('data-cost-labor'), [format(estimate.laborValue, 0)]);
      assert.deepEqual(shown('data-cost-missed'), [format(estimate.missedValue, 0)]);
      assert.deepEqual(byTag(section, 'a').map(node => attribute(node, 'href')), [`/${prefix}contact/?business=${slug}`]);
    });
    test(`${locale} ${slug} links every other business, nearby first`, () => {
      const main = byTag(parse(readFileSync(dist(`${prefix}businesses/${slug}/index.html`), 'utf8')), 'main')[0];
      const nearby = businessPages[slug].nearby ?? [];
      const others = businessSlugs.map(item => item.slug).filter(item => item !== slug && !nearby.includes(item));
      const links = byClass(main, 'sx-links').flatMap(node => byTag(node, 'aside')).flatMap(node => byTag(node, 'a'));
      assert.deepEqual(links.map(node => attribute(node, 'href')), [...nearby, ...others].map(item => `/${prefix}businesses/${item}/`));
      assert.ok(links.every(node => textOf(node).trim()));
    });
  }
}

for (const { slug } of businessSlugs.filter(item => item.tier === 'main')) {
  for (const [locale, prefix] of locales) {
    test(`${locale} ${slug} does not reuse the specialist hero or examples layout`, () => {
      const document = parse(readFileSync(dist(`${prefix}businesses/${slug}/index.html`), 'utf8'));
      const classes = findAll(document, node => attribute(node, 'class')).flatMap(node => attribute(node, 'class').split(/\s+/));
      assert.deepEqual(classes.filter(name => /^(?:hx|sf)-/.test(name)), []);
      assert.doesNotMatch(byTag(document, 'style').map(textOf).join('\n'), /\.(?:hx|sf)-/);
    });
  }
}
