import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { normalizePath } from 'vite';

export function orderedCss(entry) {
  const entryPath = normalizePath(resolve(entry));

  return {
    name: 'ntg-ordered-css',
    enforce: 'pre',
    transform(code, id) {
      if (normalizePath(id.split('?')[0]) !== entryPath) return;

      const imports = /@import\s+['"]\.\/([a-z0-9-]+\.css)['"]\s*;/g;
      const index = code.replace(/\/\*[\s\S]*?\*\//g, '');
      const names = [...index.matchAll(imports)].map((match) => match[1]);
      if (names.length === 0 || index.replace(imports, '').trim()) {
        throw new Error(`${entry}: expected only local CSS imports`);
      }
      if (new Set(names).size !== names.length) {
        throw new Error(`${entry}: duplicate CSS imports`);
      }

      const sections = new Map();
      for (const name of names) {
        const path = join(dirname(entryPath), name);
        this.addWatchFile(path);
        const css = readFileSync(path, 'utf8');
        const markers = [...css.matchAll(/^\/\* @ntg-order (\d+) \*\/\r?\n/gm)];
        const reservedComments = [...css.matchAll(/\/\*\s*@ntg-order\b[\s\S]*?\*\//g)];
        if (reservedComments.length !== markers.length) {
          throw new Error(`${path}: malformed @ntg-order marker`);
        }
        if (markers.length === 0 || css.slice(0, markers[0].index).trim()) {
          throw new Error(`${path}: CSS must start with an @ntg-order marker`);
        }

        for (let i = 0; i < markers.length; i++) {
          const order = Number(markers[i][1]);
          const start = markers[i].index + markers[i][0].length;
          const content = css.slice(start, markers[i + 1]?.index ?? css.length);
          if (!Number.isSafeInteger(order) || order <= 0 || sections.has(order)) {
            throw new Error(`${path}: invalid or duplicate @ntg-order ${markers[i][1]}`);
          }
          if (!content.trim()) {
            throw new Error(`${path}: empty @ntg-order ${order}`);
          }
          sections.set(order, content);
        }
      }

      return {
        code: [...sections].sort(([a], [b]) => a - b).map(([, css]) => css).join(''),
        map: null,
      };
    },
  };
}
