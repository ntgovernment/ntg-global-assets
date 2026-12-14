import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { generateTokens } from '../build/generate-tokens.js';

const source = JSON.parse(readFileSync(new URL('../src/ds-tokens/figma.tokens.json', import.meta.url), 'utf8'));
const snapshot = readFileSync(new URL('../src/ds-tokens/ntg.tokens.css', import.meta.url), 'utf8');

test('tracked token override is reproducible from the Figma export', () => {
  const generated = generateTokens(source, snapshot);
  const tracked = readFileSync(new URL('../src/ds-tokens/figma.tokens.css', import.meta.url), 'utf8');
  assert.equal(generated, tracked.replace(/\r\n/g, '\n'));
  assert.equal(generateTokens(source, snapshot), generated);
});

test('generator rejects unresolved, malformed, cyclic and mismatched aliases', () => {
  const invalid = structuredClone(source);
  invalid.themes.ntg.clr.action.pirmary.value = '{primitives.newntg.orange.missing}';
  assert.throws(() => generateTokens(invalid, snapshot), /Missing token: primitives\.newntg\.orange\.missing/);

  invalid.themes.ntg.clr.action.pirmary.value = '{primitives.newntg.orange.02';
  assert.throws(() => generateTokens(invalid, snapshot), /Invalid token alias: themes\.ntg\.clr\.action\.pirmary/);

  invalid.themes.ntg.clr.action.pirmary.value = '{themes.ntg.clr.action.hover}';
  invalid.themes.ntg.clr.action.hover.value = '{themes.ntg.clr.action.pirmary}';
  assert.throws(() => generateTokens(invalid, snapshot), /Cyclic token alias/);

  invalid.themes.ntg.clr.action.hover.value = '{themes.ntg.sp.sm}';
  assert.throws(() => generateTokens(invalid, snapshot), /Token type mismatch/);

  const nested = structuredClone(source);
  nested.primitives.newntg.orange['02'].value = '{primitives.newntg.orange.missing';
  assert.throws(() => generateTokens(nested, snapshot), /Invalid token alias: primitives\.newntg\.orange\.02/);
});

test('generator rejects a focus effect that cannot be represented as an outline', () => {
  const invalid = structuredClone(source);
  invalid.effect['ntg-shadow']['focus-ntg'].value.offsetX = 1;
  assert.throws(() => generateTokens(invalid, snapshot), /cannot be represented as a CSS outline/);
});
