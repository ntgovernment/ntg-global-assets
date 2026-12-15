import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { build } from 'vite';

test('builds ordered custom styles and a classic carousel initializer', async () => {
  const result = await build({ build: { write: false } });
  const outputs = (Array.isArray(result) ? result : [result]).flatMap((bundle) => bundle.output);
  const output = (file) => {
    const item = outputs.find((asset) => asset.type === 'asset' && asset.fileName === file);
    assert.ok(item, `Missing ${file}`);
    return String(item.source);
  };
  const css = output('css/custom.css');
  const selectors = ['.ntg-logo', '.home-intro', '.news-controls-buttons', 'button.owl-prev'];
  const positions = selectors.map((selector) => css.indexOf(selector));
  assert.ok(positions.every((position) => position >= 0));
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b));

  const js = output('js/custom.js');
  assert.equal(js, readFileSync('src/js/custom/classic.js', 'utf8'));
  let options;
  const $ = (selector) => selector === '.owl-carousel'
    ? { owlCarousel: (value) => { options = value; } }
    : selector;
  runInNewContext(js, { $ });
  assert.equal(options.navContainer, '#carousel-nav');
  assert.equal(options.responsive[0].items, 1);
  assert.equal(options.responsive[576].items, 2);
  assert.equal(options.responsive[768].items, 3);
  assert.deepEqual(Array.from(options.navText), ['.oc-prev', '.oc-next']);
});
