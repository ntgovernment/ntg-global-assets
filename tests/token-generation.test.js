import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import postcss from 'postcss';
import { generateTokens } from '../build/generate-tokens.js';

const source = JSON.parse(readFileSync(new URL('../src/css/ds-tokens/figma.tokens.json', import.meta.url), 'utf8'));

test('tracked token stylesheet is reproducible from the Figma export', () => {
  const generated = generateTokens(source);
  const tracked = readFileSync(new URL('../src/css/ds-tokens/figma.tokens.css', import.meta.url), 'utf8');
  assert.equal(generated, tracked.replace(/\r\n/g, '\n'));
  assert.equal(generateTokens(source), generated);
});

test('generator includes every token in the Figma NTG theme', () => {
  const names = new Set();
  postcss.parse(generateTokens(source)).walkRules(':root', (rule) => {
    rule.walkDecls((decl) => names.add(decl.prop));
  });
  function check(group, path = []) {
    if ('type' in group && 'value' in group) {
      assert.ok(names.has(`--${path.join('-')}`), `Missing theme token ${path.join('.')}`);
      return;
    }
    for (const [name, child] of Object.entries(group)) check(child, [...path, name]);
  }
  check(source.themes.ntg);
});

test('generator rejects unresolved, malformed, cyclic and mismatched aliases', () => {
  const invalid = structuredClone(source);
  invalid.themes.ntg.clr.action.pirmary.value = '{primitives.newntg.orange.missing}';
  assert.throws(() => generateTokens(invalid), /Missing token: primitives\.newntg\.orange\.missing/);

  invalid.themes.ntg.clr.action.pirmary.value = '{primitives.newntg.orange.02';
  assert.throws(() => generateTokens(invalid), /Invalid token alias: themes\.ntg\.clr\.action\.pirmary/);

  invalid.themes.ntg.clr.action.pirmary.value = '{themes.ntg.clr.action.hover}';
  invalid.themes.ntg.clr.action.hover.value = '{themes.ntg.clr.action.pirmary}';
  assert.throws(() => generateTokens(invalid), /Cyclic token alias/);

  invalid.themes.ntg.clr.action.hover.value = '{themes.ntg.sp.sm}';
  assert.throws(() => generateTokens(invalid), /Token type mismatch/);

  const nested = structuredClone(source);
  nested.primitives.newntg.orange['02'].value = '{primitives.newntg.orange.missing';
  assert.throws(() => generateTokens(nested), /Invalid token alias: primitives\.newntg\.orange\.02/);

  const unsupported = structuredClone(source);
  unsupported.themes.ntg.radii.none.type = 'unsupported';
  assert.throws(() => generateTokens(unsupported), /Unsupported token type at themes\.ntg\.radii\.none/);
});

test('generator rejects a focus effect that cannot be represented as an outline', () => {
  const invalid = structuredClone(source);
  invalid.effect['ntg-shadow']['focus-ntg'].value.offsetX = 1;
  assert.throws(() => generateTokens(invalid), /cannot be represented as a CSS outline/);
});
