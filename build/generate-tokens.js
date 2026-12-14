import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import postcss from 'postcss';

const root = fileURLToPath(new URL('../', import.meta.url));
const sourcePath = resolve(root, 'src/ds-tokens/figma.tokens.json');
const snapshotPath = resolve(root, 'src/ds-tokens/ntg.tokens.css');
const outputPath = resolve(root, 'src/ds-tokens/figma.tokens.css');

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
    visit(path, group);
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

function string(value, label) {
  if (typeof value !== 'string' || !value || /[\u0000-\u001f]/.test(value)) {
    throw new Error(`Expected a string at ${label}`);
  }
  return JSON.stringify(value);
}

function tokenValue(source, path, type) {
  const token = resolveToken(source, path);
  if (token.type !== type) {
    throw new Error(`Expected ${type} at ${path.join('.')}, got ${token.type}`);
  }
  return token.value;
}

function fontStyle(source, path) {
  const value = tokenValue(source, path, 'custom-fontStyle');
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`Expected a font style at ${path.join('.')}`);
  }
  const label = path.join('.');
  return {
    'font-family': string(value.fontFamily, `${label}.fontFamily`),
    'font-size': `${numeric(value.fontSize, `${label}.fontSize`)}px`,
    'font-weight': `${numeric(value.fontWeight, `${label}.fontWeight`)}`,
    'letter-spacing': `${numeric(value.letterSpacing, `${label}.letterSpacing`)}px`,
    'line-height': `${numeric(value.lineHeight, `${label}.lineHeight`)}px`,
  };
}

function shadow(source, name) {
  const path = ['effect', 'ntg-shadow', name];
  const value = tokenValue(source, path, 'custom-shadow');
  if (!value || value.shadowType !== 'dropShadow') {
    throw new Error(`Expected a drop shadow at ${path.join('.')}`);
  }
  const label = path.join('.');
  return {
    x: numeric(value.offsetX, `${label}.offsetX`),
    y: numeric(value.offsetY, `${label}.offsetY`),
    radius: numeric(value.radius, `${label}.radius`),
    spread: numeric(value.spread, `${label}.spread`),
    color: color(value.color, `${label}.color`),
  };
}

export function generateTokens(source, snapshotCss) {
  const existing = new Set();
  postcss.parse(snapshotCss).walkDecls((decl) => {
    if (decl.prop.startsWith('--')) existing.add(decl.prop);
  });
  const mobile = new Map();
  const desktop = new Map();
  const setExisting = (map, name, value) => {
    if (existing.has(name)) map.set(name, value);
  };
  const themePath = ['themes', 'ntg'];
  const theme = getPath(source, themePath);
  leaves(theme, themePath, (path, token) => {
    if (typeof token.value === 'string' && /[{}]/.test(token.value)) {
      resolveToken(source, path);
    }
  });

  for (const group of ['clr', 'radii', 'sp', 'border-width']) {
    const path = [...themePath, group];
    leaves(getPath(source, path), path, (tokenPath) => {
      const name = `--${tokenPath.slice(2).join('-')}`;
      if (!existing.has(name)) return;
      const type = group === 'clr' ? 'color' : 'dimension';
      const value = tokenValue(source, tokenPath, type);
      setExisting(mobile, name, type === 'color'
        ? color(value, tokenPath.join('.'))
        : `${numeric(value, tokenPath.join('.'))}px`);
    });
  }

  for (const name of ['default', 'alt']) {
    const path = [...themePath, 'type', 'font-family', name];
    setExisting(mobile, `--type-font-family-${name}`, string(tokenValue(source, path, 'string'), path.join('.')));
  }

  const groups = [
    ...Array.from({ length: 6 }, (_, index) => [`h${index + 1}`, `h${index + 1}`, `h${index + 1}`]),
    ...['body-default', 'body-default-bold', 'body-sm', 'body-sm-bold', 'button-default']
      .map((name) => [name, name, name]),
    ['button-default-sm', 'button-default-sm', 'button-sm'],
    ['button-sm', 'button-default-sm', 'button-sm'],
    ['tag', 'tag', 'uppercase-sm'],
    ['uppercase-sm', 'tag', 'uppercase-sm'],
  ];
  for (const [name, mobileName, desktopName] of groups) {
    for (const [map, viewport, group] of [[mobile, 'mobile', mobileName], [desktop, 'desktop', desktopName]]) {
      for (const field of ['size', 'weight', 'lh', 'ls']) {
        const path = [...themePath, 'type', viewport, group, field];
        const number = numeric(tokenValue(source, path, 'dimension'), path.join('.'));
        setExisting(map, `--type-${name}-${field}`, `${number}${field === 'weight' ? '' : 'px'}`);
      }
    }
    for (const field of ['size', 'weight', 'lh', 'ls']) {
      const path = [...themePath, 'type', 'desktop', 'uppercase-default', field];
      const number = numeric(tokenValue(source, path, 'dimension'), path.join('.'));
      setExisting(desktop, `--type-uppercase-default-${field}`, `${number}${field === 'weight' ? '' : 'px'}`);
    }
  }

  const styles = [
    ...Array.from({ length: 6 }, (_, index) => {
      const heading = `h${index + 1}`;
      return [[heading, `heading-${heading}`], ['heading', heading], heading];
    }),
    [['body-default'], ['body', 'default'], 'body-default'],
    [['body-sm'], ['body', 'sm'], 'body-sm'],
    [['body-sm-bold'], ['body', 'sm-bold'], 'body-sm-bold'],
    [['link-default'], ['link', 'default'], 'link-default'],
    [['link-sm'], ['link', 'sm'], 'link-sm'],
    [['button-default', 'buttonlabel-default'], ['button-label', 'default'], 'button-default'],
    [['button-sm', 'buttonlabel-small'], ['button-label', 'small'], 'button-sm'],
    [['tag', 'uppercase-sm'], ['uppercase', 'sm'], 'tag'],
    [['link-default-bold'], ['link', 'default-bold'], null],
    [['caption-default'], ['caption', 'default'], null],
    [['uppercase-default'], ['uppercase', 'default'], null],
    [['uppercase-md'], ['uppercase', 'md'], null],
  ];
  for (const [names, desktopPath, mobileName] of styles) {
    for (const [map, path] of [
      [mobile, mobileName && ['font', 'ntg-type-sm', mobileName]],
      [desktop, ['font', 'ntg-type', ...desktopPath]],
    ]) {
      if (!path) continue;
      const values = fontStyle(source, path);
      for (const name of names) {
        const prefix = `--type-${name}`;
        for (const [field, value] of Object.entries(values)) setExisting(map, `${prefix}-${field}`, value);
        const fields = ['font-weight', 'font-size', 'line-height', 'font-family'];
        if (existing.has(prefix)) {
          if (fields.some((field) => !existing.has(`${prefix}-${field}`))) {
            throw new Error(`Missing existing font components for ${prefix}`);
          }
          map.set(prefix, `var(${prefix}-font-weight) var(${prefix}-font-size)/var(${prefix}-line-height) var(${prefix}-font-family)`);
        }
      }
    }
  }

  for (const name of ['sm', 'md', 'lg', 'lg-right']) {
    const value = shadow(source, name);
    setExisting(mobile, `--shadow-${name}`, `${value.x}px ${value.y}px ${value.radius}px ${value.spread}px ${value.color}`);
  }
  const focus = shadow(source, 'focus-ntg');
  if (focus.x !== 0 || focus.y !== 0 || focus.radius !== 0 || focus.spread <= 0) {
    throw new Error('The NTG focus effect cannot be represented as a CSS outline');
  }
  setExisting(mobile, '--outline-focus-color', focus.color);
  setExisting(mobile, '--outline-focus', `${focus.spread}px solid ${focus.color}`);

  const block = (values, indent) => [...values].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([name, value]) => `${indent}${name}: ${value};`).join('\n');
  return `/* Generated from figma.tokens.json. Run npm run tokens:generate. */\n:root {\n${block(mobile, '  ')}\n}\n\n@media screen and (min-width: 768px) {\n  :root {\n${block(desktop, '    ')}\n  }\n}\n`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const source = JSON.parse(readFileSync(sourcePath, 'utf8'));
  const css = generateTokens(source, readFileSync(snapshotPath, 'utf8'));
  writeFileSync(outputPath, css, 'utf8');
  console.log(`Generated ${outputPath}`);
}
