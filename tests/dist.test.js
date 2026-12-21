import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { build } from 'vite';

function filesIn(directory, prefix = '') {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    return entry.isDirectory()
      ? filesIn(join(directory, entry.name), relative)
      : [relative];
  });
}

test('tracked dist matches the current branch build', async () => {
  const result = await build({ build: { write: false } });
  const outputs = (Array.isArray(result) ? result : [result]).flatMap((bundle) => bundle.output);
  const expected = new Map(outputs.map((output) => [
    output.fileName,
    output.type === 'asset' ? output.source : output.code,
  ]));
  assert.deepEqual(filesIn('dist').sort(), [...expected.keys()].sort());

  for (const [file, content] of expected) {
    const actual = readFileSync(join('dist', ...file.split('/')));
    const generated = Buffer.isBuffer(content) ? content : Buffer.from(content);
    if (file.endsWith('.css') || file.endsWith('.js')) {
      assert.equal(actual.toString().replace(/\r\n/g, '\n'), generated.toString().replace(/\r\n/g, '\n'), file);
    } else {
      assert.deepEqual(actual, generated, file);
    }
  }

  const printCss = String(expected.get('css/print.css'));
  const rules = [
    ['.content__main img[src*="state-of-the-water-resource-reports/"]', [
      'display: block !important', 'visibility: visible !important',
      'max-width: 100% !important', 'height: auto !important',
      'object-fit: contain !important', 'break-inside: avoid',
      'page-break-inside: avoid', 'float: none !important', 'margin: 10px 0 !important',
    ]],
    ['.content__main .ntg-accordion:has(iframe[src*="app.fabric.microsoft.com"]) .accordion-collapse', [
      'display: block !important', 'visibility: visible !important',
      'height: auto !important', 'overflow: visible !important',
    ]],
    ['.content__main iframe[src*="app.fabric.microsoft.com"]', [
      'display: block !important', 'visibility: visible !important',
      'width: 100% !important', 'max-width: 100% !important',
      'height: 400px !important', 'border: 0 !important', 'margin: 15px 0 !important',
      'break-inside: avoid', 'page-break-inside: avoid',
    ]],
  ];
  for (const [selector, declarations] of rules) {
    const start = printCss.indexOf(`${selector} {`);
    assert.notEqual(start, -1, `Missing print selector: ${selector}`);
    const block = printCss.slice(start + selector.length, printCss.indexOf('}', start));
    for (const declaration of declarations) {
      assert.ok(block.includes(`${declaration};`), `Missing ${declaration} in ${selector}`);
    }
  }
});
