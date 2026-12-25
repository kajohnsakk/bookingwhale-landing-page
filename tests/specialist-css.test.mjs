import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import postcss from 'postcss';

const styles = new URL('../src/styles/', import.meta.url);
const allowed = new Set(['opacity', 'transform', 'animation-timing-function']);
const otherProperties = css => {
  const found = [];
  postcss.parse(css).walkAtRules(/keyframes$/i, rule => rule.walkDecls(({ prop }) => {
    if (!allowed.has(prop.toLowerCase())) found.push(`${rule.params}: ${prop}`);
  }));
  return found;
};

test('the keyframe check finds properties that move the layout', () => {
  assert.deepEqual(otherProperties('@keyframes a{0%{opacity:0;width:0}to{transform:none;animation-timing-function:linear}}'), ['a: width']);
});

const files = readdirSync(styles).filter(name => /^specialist-.*\.css$/.test(name));
test('specialist styles exist', () => assert.ok(files.length));
for (const file of files) {
  test(`${file} animates only opacity and transform`, () => assert.deepEqual(otherProperties(readFileSync(new URL(file, styles), 'utf8')), []));
}
