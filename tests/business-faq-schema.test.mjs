import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'parse5';
import { businessSlugs } from '../src/data/business-slugs.mjs';

const read = path => readFileSync(new URL(`../dist/${path}`, import.meta.url), 'utf8');
const attribute = (node, name) => node.attrs?.find(item => item.name === name)?.value;
const findAll = (node, matches) => [...(matches(node) ? [node] : []), ...(node.childNodes || []).flatMap(child => findAll(child, matches))];
const byTag = (node, tag) => findAll(node, item => item.tagName === tag);
const textOf = node => node.nodeName === '#text' ? node.value : (node.childNodes || []).map(textOf).join('');

for (const { slug } of businessSlugs) {
  for (const [locale, prefix] of [['th', ''], ['en', 'en/'], ['zh', 'zh/']]) {
    test(`${locale} ${slug} FAQ schema matches the visible questions`, () => {
      const document = parse(read(`${prefix}businesses/${slug}/index.html`));
      const scripts = byTag(document, 'script').filter(node => attribute(node, 'type') === 'application/ld+json');
      assert.equal(scripts.length, 1);
      const source = textOf(scripts[0]);
      assert.ok(!source.includes('<'));
      const faqPages = JSON.parse(source)['@graph'].filter(node => node['@type'] === 'FAQPage');
      assert.equal(faqPages.length, 1);
      const [faq] = faqPages;
      const canonical = attribute(byTag(document, 'link').find(node => attribute(node, 'rel') === 'canonical'), 'href');
      assert.equal(faq['@id'], `${canonical}#faq`);
      const sections = findAll(document, node => attribute(node, 'id') === 'business-questions');
      assert.equal(sections.length, 1);
      const visible = byTag(sections[0], 'details').map(node => {
        const [question] = byTag(node, 'summary');
        const [answer] = byTag(node, 'p');
        return [textOf(question).trim(), textOf(answer).trim()];
      });
      assert.ok(visible.length > 0);
      assert.equal(faq.mainEntity.length, visible.length);
      for (const [index, entity] of faq.mainEntity.entries()) {
        assert.equal(entity['@type'], 'Question');
        assert.equal(entity.acceptedAnswer['@type'], 'Answer');
        assert.equal(entity.name.trim(), visible[index][0]);
        assert.equal(entity.acceptedAnswer.text.trim(), visible[index][1]);
      }
      if (locale === 'zh') assert.doesNotMatch(JSON.stringify(faq), /[ก-๛]/);
    });
  }
}
