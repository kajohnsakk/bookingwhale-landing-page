import { readFileSync } from 'node:fs';
import { parse } from 'parse5';

const skippedClasses = ['editorial-breadcrumb', 'sx-closing', 'sx-links', 'sx-note', 'sx-label', 'sx-sr'];
const skippedTags = ['script', 'style', 'noscript', 'template'];
const inlineTags = ['a', 'abbr', 'b', 'em', 'i', 'small', 'span', 'strong', 'sub', 'sup', 'time'];
const blockTags = ['h1', 'h2', 'h3', 'h4', 'p', 'li', 'summary', 'figcaption'];

const attribute = (node, name) => node.attrs?.find(item => item.name === name)?.value;
const isCode = node => skippedTags.includes(node.tagName);
const isShared = node =>
  isCode(node) ||
  attribute(node, 'id') === 'booking-cost' ||
  attribute(node, 'aria-hidden') === 'true' ||
  (attribute(node, 'class') || '').split(/\s+/).some(name => skippedClasses.includes(name));
const find = (node, matches) => matches(node) ? node : (node.childNodes || []).reduce((found, child) => found || find(child, matches), undefined);
const textOf = (node, skip) => {
  if (node.nodeName === '#text') return node.value;
  if (skip(node)) return ' ';
  const text = (node.childNodes || []).map(child => textOf(child, skip)).join('');
  return inlineTags.includes(node.tagName) ? text : ` ${text} `;
};
const clean = text => text.replace(/\s+/g, ' ').trim();
const mainOf = html => {
  const main = find(parse(html), node => node.tagName === 'main');
  if (!main) throw new Error('Missing <main>');
  return main;
};

export const readPage = distPath => readFileSync(new URL(`../dist/${distPath}index.html`, import.meta.url), 'utf8');
export const localeOf = distPath => distPath.match(/^(en|zh)\//)?.[1] ?? 'th';
export const pageText = html => clean(textOf(mainOf(html), isCode));

export function countWords(html, locale) {
  const text = clean(textOf(mainOf(html), isShared));
  if (locale === 'en') return text.split(' ').filter(word => /[\p{L}\p{N}]/u.test(word)).length;
  return [...new Intl.Segmenter(locale, { granularity: 'word' }).segment(text)].filter(part => part.isWordLike).length;
}

export function uniqueBlocks(html) {
  const blocks = [];
  const walk = node => {
    if (isShared(node)) return;
    if (blockTags.includes(node.tagName)) blocks.push(clean(textOf(node, isShared)));
    for (const child of node.childNodes || []) walk(child);
  };
  walk(mainOf(html));
  return blocks.filter(text => text.length >= 40);
}

export function pageWords(distPath) {
  const locale = localeOf(distPath);
  return { words: countWords(readPage(distPath), locale), locale };
}
