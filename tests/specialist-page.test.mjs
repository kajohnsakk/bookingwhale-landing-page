import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { parse } from 'parse5';
import { businessSlugs } from '../src/data/business-slugs.mjs';
import { specialistPages } from '../src/data/specialist/index.ts';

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
const locales = [['th', ''], ['en', 'en/'], ['zh', 'zh/']];

for (const { slug } of businessSlugs.filter(item => item.layout === 'specialist')) {
  test(`${slug} has specialist page data`, () => assert.ok(specialistPages[slug]));
  for (const [locale, prefix] of locales) {
    test(`${locale} ${slug} specialist page is complete`, () => {
      const document = parse(readFileSync(dist(`${prefix}businesses/${slug}/index.html`), 'utf8'));
      const main = byTag(document, 'main')[0];
      assert.equal(findAll(main, node => attribute(node, 'class')?.split(/\s+/).includes('sx-page')).length, 1);
      assert.equal(byTag(document, 'h1').length, 1);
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
  }
}

for (const { slug } of businessSlugs.filter(item => item.layout !== 'specialist')) {
  for (const [locale, prefix] of locales) {
    test(`${locale} ${slug} has no specialist classes or styles`, () => {
      const document = parse(readFileSync(dist(`${prefix}businesses/${slug}/index.html`), 'utf8'));
      const classes = findAll(document, node => attribute(node, 'class')).flatMap(node => attribute(node, 'class').split(/\s+/));
      assert.deepEqual(classes.filter(name => /^(?:sx|hx|sf)-/.test(name)), []);
      assert.doesNotMatch(byTag(document, 'style').map(textOf).join('\n'), /\.(?:sx|hx|sf)-/);
    });
  }
}
