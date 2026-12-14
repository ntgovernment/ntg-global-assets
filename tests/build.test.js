import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const vite = join(projectRoot, 'node_modules', 'vite', 'bin', 'vite.js');
const config = join(projectRoot, 'vite.config.js');

test('builds independent CSS and JavaScript entries using their folder names', () => {
  const project = mkdtempSync(join(tmpdir(), 'ntg-assets-test-'));

  function write(path, content) {
    const file = join(project, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
  }

  try {
    write('src/first/index.css', "@import './one.css';\n@import './two.css';\n");
    write('src/first/one.css', '.example { color: red; }\n');
    write('src/first/two.css', '.example { color: blue; }\n');
    write('src/first/index.js', "window.firstAsset = 'first marker';\n");
    write('src/second/index.js', "window.secondAsset = 'second marker';\n");
    write('src/third/index.css', '.third { display: block; }\n');
    write('src/ntg-styles/index.css', "@import './header.css';\n@import './utilities.css';\n");
    write('src/ntg-styles/header.css', '/* @ntg-order 200 */\n.example { color: blue; }\n');
    write('src/ntg-styles/utilities.css', '/* @ntg-order 100 */\n.example { color: red; }\n/* @ntg-order 300 */\n.example { color: green; }\n');

    execFileSync(process.execPath, [vite, 'build', '--config', config], {
      cwd: project,
      encoding: 'utf8',
      stdio: 'pipe',
    });

    const css = readFileSync(join(project, 'dist', 'css', 'first.css'), 'utf8');
    assert.ok(css.indexOf('color: red') >= 0);
    assert.ok(css.indexOf('color: blue') > css.indexOf('color: red'));
    assert.match(readFileSync(join(project, 'dist', 'css', 'third.css'), 'utf8'), /\.third/);
    assert.match(readFileSync(join(project, 'dist', 'js', 'first.js'), 'utf8'), /first marker/);
    assert.match(readFileSync(join(project, 'dist', 'js', 'second.js'), 'utf8'), /second marker/);
    const ntgCss = readFileSync(join(project, 'dist', 'css', 'ntg-styles.css'), 'utf8');
    assert.ok(ntgCss.indexOf('color: red') >= 0);
    assert.ok(ntgCss.indexOf('color: blue') > ntgCss.indexOf('color: red'));
    assert.ok(ntgCss.indexOf('color: green') > ntgCss.indexOf('color: blue'));
  } finally {
    rmSync(project, { recursive: true, force: true });
  }
});
