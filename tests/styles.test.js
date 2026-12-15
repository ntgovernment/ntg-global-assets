import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

test('imports exactly the agreed NTG stylesheet categories', () => {
  const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const styles = join(projectRoot, 'src', 'css', 'ntg-styles');
  const index = readFileSync(join(styles, 'index.css'), 'utf8');
  const imports = [...index.matchAll(/@import\s+['"]\.\/([^'"]+)['"];/g)]
    .map((match) => match[1]);
  const files = readdirSync(styles).filter((name) => name.endsWith('.css') && name !== 'index.css');

  const expected = [
    'accordions.css', 'alerts.css', 'breadcrumbs.css', 'decision-tree.css',
    'footer.css', 'forms.css', 'header.css', 'images.css', 'legacy-pages.css',
    'legacy.css', 'lightbox.css', 'lists.css', 'news.css', 'pagination.css',
    'search.css', 'sitemap-page.css', 'sitemap.css', 'tables.css', 'tabs.css',
    'toolkit.css', 'topics.css', 'typography.css', 'utilities.css',
  ];

  assert.equal(new Set(imports).size, imports.length, 'Duplicate stylesheet imports');
  assert.deepEqual([...imports].sort(), files.sort(), 'Each stylesheet must be imported');
  assert.deepEqual(files.sort(), expected.sort(), 'Use the agreed category filenames');
});
