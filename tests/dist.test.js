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
});
