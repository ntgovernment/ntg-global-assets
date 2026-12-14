import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { orderedCss } from '../build/ordered-css.js';

test('rejects duplicate and malformed ordering markers', () => {
  const project = mkdtempSync(join(tmpdir(), 'ntg-order-test-'));
  const entry = join(project, 'index.css');
  const category = join(project, 'category.css');
  const plugin = orderedCss(entry);
  const context = { addWatchFile() {} };
  const index = "@import './category.css';\n";

  try {
    writeFileSync(category, '/* @ntg-order 100 */\na {}\n/* @ntg-order 100 */\nb {}\n');
    assert.throws(() => plugin.transform.call(context, index, entry), /duplicate @ntg-order/);

    writeFileSync(category, '/* @ntg-order 100 */\na {}\n/* @ntg-order: 200 */\nb {}\n');
    assert.throws(() => plugin.transform.call(context, index, entry), /malformed @ntg-order/);
  } finally {
    rmSync(project, { recursive: true, force: true });
  }
});
