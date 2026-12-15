import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { defineConfig } from 'vite';
import { orderedCss } from './build/ordered-css.js';

const entries = {};
const classicScripts = new Map();

for (const directory of readdirSync('src', { withFileTypes: true })) {
  if (!directory.isDirectory()) continue;

  for (const extension of ['css', 'js']) {
    const entry = resolve('src', directory.name, `index.${extension}`);
    if (existsSync(entry)) entries[`${extension}/${directory.name}`] = entry;
  }
  const classic = resolve('src', directory.name, 'classic.js');
  if (existsSync(classic)) {
    if (entries[`js/${directory.name}`]) {
      throw new Error(`Both index.js and classic.js exist in src/${directory.name}`);
    }
    classicScripts.set(directory.name, classic);
  }
}

if (Object.keys(entries).length === 0 && classicScripts.size === 0) {
  throw new Error('No asset entry points found in src/');
}

const virtualEntry = '\0classic-scripts-entry';
if (Object.keys(entries).length === 0) entries['classic-scripts-entry'] = virtualEntry;

export default defineConfig({
  plugins: [
    orderedCss('src/ntg-styles/index.css'),
    {
      name: 'classic-scripts',
      resolveId(id) {
        if (id === virtualEntry) return virtualEntry;
      },
      load(id) {
        if (id === virtualEntry) return '';
      },
      buildStart() {
        for (const path of classicScripts.values()) this.addWatchFile(path);
      },
      generateBundle(options, bundle) {
        for (const [file, output] of Object.entries(bundle)) {
          if (output.type === 'chunk' && output.facadeModuleId === virtualEntry) delete bundle[file];
        }
        for (const [name, path] of classicScripts) {
          this.emitFile({ type: 'asset', fileName: `js/${name}.js`, source: readFileSync(path) });
        }
      },
    },
  ],
  build: {
    cssMinify: false,
    rollupOptions: {
      input: entries,
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: 'js/chunks/[name]-[hash].js',
        assetFileNames: (asset) => {
          const cssName = asset.names.find((name) => name.endsWith('.css'));
          return cssName ? `css/${basename(cssName)}` : 'assets/[name]-[hash][extname]';
        },
      },
    },
  },
});
