import assert from 'node:assert/strict';
import { test } from 'node:test';
import postcss from 'postcss';
import { build } from 'vite';

function rootTokens(css, width) {
  const tokens = new Map();
  postcss.parse(css).walkRules((rule) => {
    if (rule.selector !== ':root') return;
    if (rule.parent.type === 'atrule') {
      assert.equal(rule.parent.name, 'media');
      const media = rule.parent.params.match(/^\s*screen and \((min|max)-width:\s*(\d+)px\)\s*$/);
      assert.ok(media, `Unexpected token media query: ${rule.parent.params}`);
      const boundary = Number(media[2]);
      if (media[1] === 'max' ? width > boundary : width < boundary) return;
    }
    rule.walkDecls((decl) => {
      if (decl.prop.startsWith('--')) tokens.set(decl.prop, decl.value);
    });
  });
  return tokens;
}

function assertResolvable(name, tokens, active = new Set()) {
  assert.ok(tokens.has(name), `Missing token ${name}`);
  assert.ok(!active.has(name), `Cyclic token ${name}`);
  const next = new Set(active).add(name);
  for (const match of tokens.get(name).matchAll(/var\(\s*(--[\w-]+)/g)) {
    assertResolvable(match[1], tokens, next);
  }
}

test('builds separate token, legacy and Bootstrap assets with resolvable tokens', async () => {
  const result = await build({ build: { write: false } });
  const outputs = (Array.isArray(result) ? result : [result]).flatMap((bundle) => bundle.output);
  const asset = (name) => {
    const output = outputs.find((item) => item.fileName === `css/${name}.css`);
    assert.ok(output && output.type === 'asset', `Missing ${name}.css`);
    return String(output.source);
  };
  const tokenCss = asset('ds-tokens');
  const legacyCss = asset('ntg-styles');
  const bootstrapCss = asset('bootstrap-overrides');
  const customCss = asset('custom');
  const printCss = asset('print');
  const references = new Set();
  for (const css of [legacyCss, bootstrapCss, customCss, printCss]) {
    postcss.parse(css).walkDecls((decl) => {
      for (const match of decl.value.matchAll(/var\(\s*(--[\w-]+)/g)) {
        references.add(match[1]);
      }
    });
  }
  assert.ok(references.size > 0);
  for (const width of [375, 767, 768, 1024]) {
    const tokens = rootTokens(tokenCss, width);
    for (const name of references) assertResolvable(name, tokens);
  }

  assert.match(legacyCss, /color:\s*var\(--clr-link-default\)/);
  assert.match(legacyCss, /font-size:\s*var\(--type-h1-size\)/);
  assert.doesNotMatch(legacyCss, /--clr-link-default\s*:/);
  assert.match(bootstrapCss, /border-radius:\s*var\(--radii-none\)/);
  assert.match(bootstrapCss, /outline:\s*var\(--outline-focus\)/);
  assert.match(customCss, /color-mix\(in srgb,\s*var\(--clr-bg-dark\)\s+75%,\s*transparent\)/);
  assert.match(customCss, /border-color:\s*var\(--clr-text-alt\)/);
  assert.match(printCss, /color:\s*var\(--clr-misc-black\)/);
  assert.match(printCss, /font-family:\s*var\(--type-font-family-default\)/);
});

test('built tokens use the Figma theme without legacy fallback values', async () => {
  const result = await build({ build: { write: false } });
  const outputs = (Array.isArray(result) ? result : [result]).flatMap((bundle) => bundle.output);
  const output = outputs.find((item) => item.fileName === 'css/ds-tokens.css');
  assert.ok(output && output.type === 'asset');
  for (const [width, h1, h2] of [[767, '32px', '28px'], [768, '40px', '32px'], [1024, '40px', '32px']]) {
    const tokens = rootTokens(String(output.source), width);
    assert.equal(tokens.get('--clr-action-pirmary'), '#d6410aff');
    assert.equal(tokens.get('--clr-link-default'), '#174c4eff');
    assert.equal(tokens.get('--clr-focus-focus'), '#d1dd26ff');
    assert.equal(tokens.get('--outline-focus'), '4px solid #d1dd26ff');
    assert.equal(tokens.get('--clr-misc-backdrop'), '#000000ff');
    assert.equal(tokens.get('--clr-misc-transparent'), '#000000ff');
    assert.equal(tokens.get('--type-h1-size'), h1);
    assert.equal(tokens.get('--type-h2-size'), h2);
    assert.equal(tokens.get('--clr-action-secondary-hover'), '#174c4eff');
    assert.equal(tokens.get('--type-mobile-h1-size'), '32px');
    assert.equal(tokens.get('--type-desktop-h1-size'), '40px');
    assert.equal(tokens.has('--content-max-width-lg'), false);
  }
});
