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
      const max = rule.parent.params.match(/^\s*screen and \(max-width:\s*(\d+)px\)\s*$/);
      assert.ok(max, `Unexpected token media query: ${rule.parent.params}`);
      if (width > Number(max[1])) return;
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
  const references = new Set();
  for (const css of [legacyCss, bootstrapCss]) {
    postcss.parse(css).walkDecls((decl) => {
      for (const match of decl.value.matchAll(/var\(\s*(--[\w-]+)/g)) {
        references.add(match[1]);
      }
    });
  }
  assert.ok(references.size > 0);
  for (const width of [375, 1024]) {
    const tokens = rootTokens(tokenCss, width);
    for (const name of references) assertResolvable(name, tokens);
  }

  assert.match(legacyCss, /color:\s*var\(--clr-link-default\)/);
  assert.match(legacyCss, /font-size:\s*var\(--type-h1-size\)/);
  assert.doesNotMatch(legacyCss, /--clr-link-default\s*:/);
  assert.match(bootstrapCss, /border-radius:\s*var\(--radii-none\)/);
  assert.match(bootstrapCss, /outline:\s*var\(--outline-focus\)/);
});
