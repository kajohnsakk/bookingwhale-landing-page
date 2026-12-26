import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import sharp from 'sharp';
const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
test('home photos have accurate width descriptors and the hero preload matches', async () => {
  for(const locale of ['en','th','zh']){
    const page=readFileSync(new URL(`../dist/${locale==='th'?'':locale+'/'}index.html`,import.meta.url),'utf8');
    const sources=[...page.matchAll(/<(?:source|img)\b[^>]*srcset="(\/assets\/(?:home-story|contact)\/[^"]+)"[^>]*>/g)];
    assert.equal(sources.length,21);
    for(const [,srcset] of sources)for(const candidate of srcset.split(',')){
      const [asset,descriptor]=candidate.trim().split(/\s+/);
      const metadata=await sharp(new URL('../dist'+asset,import.meta.url).pathname).metadata();
      assert.equal(metadata.width,Number(descriptor.slice(0,-1)),asset);
    }
    const preload=page.match(/<link\b[^>]*as="image"[^>]*>/)[0];
    const hero=sources.find(([tag])=>tag.startsWith('<source')&&tag.includes('/home-story/massage'))[0];
    assert.equal(preload.match(/imagesrcset="([^"]+)"/)[1],hero.match(/srcset="([^"]+)"/)[1]);
    assert.equal(preload.match(/imagesizes="([^"]+)"/)[1],hero.match(/sizes="([^"]+)"/)[1]);
  }
});
test('content is static HTML without preview runtime', () => {
  assert.match(html, /<html[^>]+lang="th"/);
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
  assert.match(html, /ลูกค้า/);
  assert.doesNotMatch(html, /<iframe\b/);
  assert.doesNotMatch(html, /srcdoc=|bw-preview-toolbar|bw-section-picker|window\.openai/);
});
test('section links resolve and IDs are unique', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), id);
});
test('SEO metadata and sitemap exist', () => {
  assert.match(html, /name="description"/);
  assert.match(html, /rel="canonical"/);
  const schema = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
  assert.ok(JSON.parse(schema[1])['@graph'].some(node => node['@type'] === 'Organization'));
  assert.ok(existsSync(new URL('../dist/sitemap-index.xml', import.meta.url)));
  assert.match(readFileSync(new URL('../dist/robots.txt', import.meta.url), 'utf8'), /Sitemap: https:\/\/bookingwhale.co\/sitemap-index.xml/);
});
test('local assets used by the document exist', () => {
  for (const [, path] of html.matchAll(/(?:src|href)="(\/(?:assets|_astro)\/[^"?#]+)"/g)) {
    assert.ok(existsSync(new URL('../dist' + path, import.meta.url)), path);
  }
  assert.doesNotMatch(html, /fonts\.googleapis|cdnjs/);
});
test('home story shows its finished state without JavaScript and loads only the hero photo first', () => {
  for (const locale of ['en','th','zh']) {
    const page=readFileSync(new URL(`../dist/${locale==='th'?'':locale+'/'}index.html`,import.meta.url),'utf8');
    const photos=[...page.matchAll(/<img\b[^>]*class="hs-photo"[^>]*>/g)].map(([tag])=>tag);
    assert.equal(photos.length,10);
    assert.equal(photos.filter(tag=>/loading="eager"/.test(tag)).length,1);
    for(const tag of photos)assert.match(tag,/width="\d+" height="\d+"/);
    assert.equal((page.match(/data-scene="/g)||[]).length,4);
    assert.doesNotMatch(page,/class="[^"]*\bis-live\b/);
    assert.match(page,/data-from="6" data-to="8">8</);
    assert.match(page,/<button class="hs-pause"[^>]*hidden/);
  }
});
test('hero previews are prerendered and do not boot app runtimes', () => {
  for (const name of ['merchant','booking','success']) {
    const preview = readFileSync(new URL(`../dist/hero-preview/${name}.html`, import.meta.url), 'utf8');
    assert.doesNotMatch(preview, /<script\b|rel="modulepreload"/);
    assert.match(preview, /id="root"[^>]*inert/);
    assert.match(preview, /Whale Guide/);
    for (const [, asset] of preview.matchAll(/(?:src|href)="(\/[^"?#]+)"/g)) {
      assert.ok(existsSync(new URL('../dist' + asset, import.meta.url)), asset);
    }
  }
});
test('small brand mark has a small payload', () => {
  const mark = readFileSync(new URL('../dist/assets/bookingwhale-mark-96.png', import.meta.url));
  assert.ok(mark.length < 10000);
  assert.doesNotMatch(html, /src="\/favicon\.png"/);
});
