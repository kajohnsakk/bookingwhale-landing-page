import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { parse } from 'parse5';
const flatten = node => [node, ...(node.childNodes || []).flatMap(flatten)];
const text = node => node.value || (node.childNodes || []).map(text).join('');
const attr = (node, name) => node.attrs?.find(a => a.name === name)?.value;

test('primary CTA wording and contact scene photos are published', () => {
  for (const [locale, cta] of [['en', 'Get started'], ['th', 'เริ่มใช้งาน'], ['zh', '开始使用']]) {
    const path = locale === 'th' ? 'index.html' : `${locale}/index.html`;
    const html = readFileSync(new URL(`../dist/${path}`, import.meta.url), 'utf8');
    const nodes = flatten(parse(html));
    const buttons = nodes.filter(node => node.tagName === 'a' && attr(node, 'class')?.split(' ').includes('bw-start-button'));
    assert.ok(buttons.length >= 3);
    for (const button of buttons) assert.equal(text(button).trim(), cta);
    const scene = nodes.find(node => attr(node, 'class')?.split(' ').includes('bw-contact-scene'));
    assert.ok(scene);
    for (const source of ['/assets/showcase/pilates.webp', '/assets/showcase/logo.webp', '/assets/showcase/emma-wilson-128.webp', '/assets/line-mark-72.png']) {
      assert.ok(html.includes(source));
      assert.ok(existsSync(new URL(`../dist${source}`, import.meta.url)));
    }
    for (const button of buttons) assert.doesNotMatch(text(button), /จองชมระบบ|ปรึกษาทีมงาน|นัดหมาย/);
    const showcase = nodes.find(node => node.tagName === 'section' && attr(node, 'id') === 'bfs-showcase');
    assert.ok(showcase, `Feature showcase must be present for ${locale}`);
    const messages = JSON.parse(readFileSync(new URL('../src/i18n/messages.json', import.meta.url), 'utf8'));
    const dictionary = JSON.parse(text(nodes.find(node => node.tagName === 'script' && attr(node, 'id') === 'bfs-i18n')));
    for (const label of ['ปฏิทินการจอง', 'รายงานและใบเสร็จ']) assert.equal(locale === 'th' ? undefined : dictionary[label], locale === 'th' ? undefined : messages[label][locale]);
  }
});
