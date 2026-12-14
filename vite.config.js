import { existsSync, readdirSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { defineConfig } from 'vite';
import { orderedCss } from './build/ordered-css.js';

const entries = {};

for (const directory of readdirSync('src', { withFileTypes: true })) {
  if (!directory.isDirectory()) continue;

  for (const extension of ['css', 'js']) {
    const entry = resolve('src', directory.name, `index.${extension}`);
    if (existsSync(entry)) entries[`${extension}/${directory.name}`] = entry;
  }
}

if (Object.keys(entries).length === 0) {
  throw new Error('No asset entry points found in src/');
}

export default defineConfig({
  plugins: [orderedCss('src/ntg-styles/index.css')],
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
