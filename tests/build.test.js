import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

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
    write('src/css/first/index.css', "@import './one.css';\n@import './two.css';\n");
    write('src/css/first/one.css', '.example { color: red; }\n');
    write('src/css/first/two.css', '.example { color: blue; }\n');
    write('src/js/first/index.js', "window.firstAsset = 'first marker';\n");
    write('src/js/second/index.js', "window.secondAsset = 'second marker';\n");
    const classic = "var legacyName = 'classic';\nfunction legacyCall() { return legacyName; }\n";
    write('src/js/legacy/classic.js', classic);
    write('src/js/split/classic.parts.json', '["start.js", "end.js"]\n');
    write('src/js/split/start.js', "var shared = 'ordered';\n");
    write('src/js/split/end.js', 'function readShared() { return shared; }\n');
    const libraryCss = '@font-face { src: url(../webfonts/icon.woff2); }\n';
    const libraryJs = 'var libraryGlobal = 7;\n';
    write('src/css/libraries/library.min.css', libraryCss);
    write('src/js/libraries/library.min.js', libraryJs);
    write('src/css/third/index.css', '.third { display: block; }\n');
    write('src/css/region-colors.tokens/index.css', ':root { --region: red; }\n');
    write('src/css/ntg-styles/index.css', "@import './header.css';\n@import './utilities.css';\n");
    write('src/css/ntg-styles/header.css', '/* @ntg-order 200 */\n.example { color: blue; }\n');
    write('src/css/ntg-styles/utilities.css', '/* @ntg-order 100 */\n.example { color: red; }\n/* @ntg-order 300 */\n.example { color: green; }\n');

    execFileSync(process.execPath, [vite, 'build', '--config', config], {
      cwd: project,
      encoding: 'utf8',
      stdio: 'pipe',
    });

    const css = readFileSync(join(project, 'dist', 'css', 'first.css'), 'utf8');
    assert.ok(css.indexOf('color: red') >= 0);
    assert.ok(css.indexOf('color: blue') > css.indexOf('color: red'));
    assert.match(readFileSync(join(project, 'dist', 'css', 'third.css'), 'utf8'), /\.third/);
    assert.match(readFileSync(join(project, 'dist', 'css', 'region-colors.tokens.css'), 'utf8'), /--region/);
    assert.match(readFileSync(join(project, 'dist', 'js', 'first.js'), 'utf8'), /first marker/);
    assert.match(readFileSync(join(project, 'dist', 'js', 'second.js'), 'utf8'), /second marker/);
    const script = readFileSync(join(project, 'dist', 'js', 'legacy.js'), 'utf8');
    assert.equal(script, classic);
    const global = {};
    runInNewContext(script, global);
    assert.equal(global.legacyCall(), 'classic');
    const split = readFileSync(join(project, 'dist', 'js', 'split.js'), 'utf8');
    assert.equal(split, "var shared = 'ordered';\nfunction readShared() { return shared; }\n");
    runInNewContext(split, global);
    assert.equal(global.readShared(), 'ordered');
    assert.equal(readFileSync(join(project, 'dist', 'css', 'library.min.css'), 'utf8'), libraryCss);
    assert.equal(readFileSync(join(project, 'dist', 'js', 'library.min.js'), 'utf8'), libraryJs);
    const ntgCss = readFileSync(join(project, 'dist', 'css', 'ntg-styles.css'), 'utf8');
    assert.ok(ntgCss.indexOf('color: red') >= 0);
    assert.ok(ntgCss.indexOf('color: blue') > ntgCss.indexOf('color: red'));
    assert.ok(ntgCss.indexOf('color: green') > ntgCss.indexOf('color: blue'));
  } finally {
    rmSync(project, { recursive: true, force: true });
  }
});

test('builds a project with only classic JavaScript', () => {
  const project = mkdtempSync(join(tmpdir(), 'ntg-classic-test-'));
  try {
    const directory = join(project, 'src', 'js', 'legacy');
    mkdirSync(directory, { recursive: true });
    const script = 'var legacyValue = 42;\n';
    writeFileSync(join(directory, 'classic.js'), script);
    execFileSync(process.execPath, [vite, 'build', '--config', config], {
      cwd: project,
      encoding: 'utf8',
      stdio: 'pipe',
    });
    assert.equal(readFileSync(join(project, 'dist', 'js', 'legacy.js'), 'utf8'), script);
    assert.deepEqual(readdirSync(join(project, 'dist', 'js')), ['legacy.js']);
  } finally {
    rmSync(project, { recursive: true, force: true });
  }
});
