import { test } from 'node:test';
import assert from 'node:assert/strict';
import { businessSlugs } from '../src/data/business-slugs.mjs';
import { countWords, pageText, pageWords, readPage, uniqueBlocks } from './business-copy-words.mjs';

const minimumWords = 600;
const specialists = businessSlugs.filter(item => String(item.tier) === 'specialist');

test('page copy excludes shared sections and mock-ups', () => {
  const shared = [
    '<nav class="editorial-breadcrumb">shared</nav>',
    '<section id="booking-cost">shared</section>',
    ...['sx-closing', 'sx-links', 'sx-note', 'sx-label', 'sx-sr'].map(name => `<div class="extra ${name}">shared</div>`),
    '<div aria-hidden="true">shared</div>',
    '<script>shared</script>',
    '<noscript>shared</noscript>',
  ].join('');
  const sentence = 'Guests choose a seating and pay a deposit before the evening begins.';
  const html = `<body><p>outside</p><main>${shared}<h2>Two words</h2><details><summary>Read more</summary><p>${sentence}</p></details></main></body>`;
  assert.equal(countWords(html, 'en'), 16);
  assert.deepEqual(uniqueBlocks(html), [sentence]);
  assert.equal(countWords('<main><h2>ระบบจอง</h2><p>ร้านอาหาร</p></main>', 'th'), countWords('<main><p>ระบบจอง ร้านอาหาร</p></main>', 'th'));
});

for (const { slug } of specialists) {
  for (const [locale, prefix] of [['th', ''], ['en', 'en/']]) {
    const path = `${prefix}businesses/${slug}/`;

    test(`${locale} ${slug} has at least ${minimumWords} words of its own copy`, () => {
      const { words } = pageWords(path);
      assert.ok(words >= minimumWords, `${path} has ${words} words`);
    });

    test(`${locale} ${slug} does not repeat copy from other business pages`, () => {
      const blocks = uniqueBlocks(readPage(path));
      assert.ok(blocks.length > 0);
      for (const other of businessSlugs.filter(item => item.slug !== slug)) {
        const text = pageText(readPage(`${prefix}businesses/${other.slug}/`));
        assert.deepEqual(blocks.filter(block => text.includes(block)), [], `${path} repeats copy from ${other.slug}`);
      }
    });
  }
}
