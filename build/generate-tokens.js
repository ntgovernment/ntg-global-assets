import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const sourcePath = resolve(root, 'src/css/ds-tokens/figma.tokens.json');
const outputPath = resolve(root, 'src/css/ds-tokens/figma.tokens.css');

function getPath(source, path) {
  return path.reduce((value, part) => (
    value && typeof value === 'object' && Object.hasOwn(value, part) ? value[part] : undefined
  ), source);
}

function resolveToken(source, path, active = new Set()) {
  const key = path.join('.');
  if (active.has(key)) throw new Error(`Cyclic token alias: ${[...active, key].join(' -> ')}`);
  const token = getPath(source, path);
  if (!token || typeof token !== 'object' || !('type' in token) || !('value' in token)) {
    throw new Error(`Missing token: ${key}`);
  }
  const alias = typeof token.value === 'string' && token.value.match(/^\{([^{}]+)\}$/);
  if (!alias && typeof token.value === 'string' && /[{}]/.test(token.value)) {
    throw new Error(`Invalid token alias: ${key}`);
  }
  if (!alias) return token;
  const target = alias[1].split('.').map((part) => (
    part === 'east arnhem' ? 'east-arnhem' : part.replace(/\(d\)$/, '-d')
  ));
  const resolved = resolveToken(source, target, new Set(active).add(key));
  if (resolved.type !== token.type) {
    throw new Error(`Token type mismatch at ${key}: ${token.type} references ${resolved.type}`);
  }
  return resolved;
}

function leaves(group, path, visit) {
  if (!group || typeof group !== 'object' || Array.isArray(group)) {
    throw new Error(`Missing token group: ${path.join('.')}`);
  }
  if ('type' in group && 'value' in group) {
    visit(path);
    return;
  }
  for (const [name, child] of Object.entries(group)) leaves(child, [...path, name], visit);
}

function numeric(value, label) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new Error(`Expected a number at ${label}`);
  }
  return value;
}

function color(value, label) {
  if (typeof value !== 'string' || !/^#(?:[0-9a-f]{6}|[0-9a-f]{8})$/i.test(value)) {
    throw new Error(`Expected a hex colour at ${label}`);
  }
  return value.toLowerCase();
}

function cssValue(source, path) {
  const token = resolveToken(source, path);
  const label = path.join('.');
  if (token.type === 'color') return color(token.value, label);
  if (token.type === 'dimension') {
    return `${numeric(token.value, label)}${path.at(-1) === 'weight' ? '' : 'px'}`;
  }
  if (token.type === 'string') {
    if (typeof token.value !== 'string' || !token.value || /[\u0000-\u001f]/.test(token.value)) {
      throw new Error(`Expected a string at ${label}`);
    }
    return JSON.stringify(token.value);
  }
  throw new Error(`Unsupported token type at ${label}: ${token.type}`);
}

export function generateTokens(source) {
  const mobile = new Map();
  const desktop = new Map();
  const themePath = ['themes', 'ntg'];
  leaves(getPath(source, themePath), themePath, (path) => {
    const name = `--${path.slice(2).join('-')}`;
    if (mobile.has(name)) throw new Error(`Duplicate CSS token name: ${name}`);
    mobile.set(name, cssValue(source, path));
  });

  for (let heading = 1; heading <= 6; heading++) {
    for (const field of ['size', 'weight', 'lh', 'ls']) {
      const name = `--type-h${heading}-${field}`;
      if (mobile.has(name)) throw new Error(`Duplicate CSS token name: ${name}`);
      for (const [map, viewport] of [[mobile, 'mobile'], [desktop, 'desktop']]) {
        map.set(name, cssValue(source, [...themePath, 'type', viewport, `h${heading}`, field]));
      }
    }
  }

  const focusPath = ['effect', 'ntg-shadow', 'focus-ntg'];
  const focusToken = resolveToken(source, focusPath);
  const focus = focusToken.value;
  if (focusToken.type !== 'custom-shadow' || !focus || focus.shadowType !== 'dropShadow'
      || focus.offsetX !== 0 || focus.offsetY !== 0 || focus.radius !== 0
      || numeric(focus.spread, `${focusPath.join('.')}.spread`) <= 0) {
    throw new Error('The NTG focus effect cannot be represented as a CSS outline');
  }
  if (mobile.has('--outline-focus')) throw new Error('Duplicate CSS token name: --outline-focus');
  mobile.set('--outline-focus', `${focus.spread}px solid ${color(focus.color, `${focusPath.join('.')}.color`)}`);

  const block = (values, indent) => [...values].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([name, value]) => `${indent}${name}: ${value};`).join('\n');
  return `/* Generated from figma.tokens.json. Run npm run tokens:generate. */\n:root {\n${block(mobile, '  ')}\n}\n\n@media screen and (min-width: 768px) {\n  :root {\n${block(desktop, '    ')}\n  }\n}\n`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const source = JSON.parse(readFileSync(sourcePath, 'utf8'));
  writeFileSync(outputPath, generateTokens(source), 'utf8');
  console.log(`Generated ${outputPath}`);
}
