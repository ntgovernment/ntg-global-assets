import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { defineConfig } from 'vite';
import { orderedCss } from './build/ordered-css.js';

const entries = {};
const classicScripts = new Map();
const libraryFiles = new Map();

for (const extension of ['css', 'js']) {
  const root = resolve('src', extension);
  if (!existsSync(root)) continue;
  for (const directory of readdirSync(root, { withFileTypes: true })) {
    if (!directory.isDirectory() || directory.name === 'libraries') continue;
    const entry = join(root, directory.name, `index.${extension}`);
    if (existsSync(entry)) entries[`${extension}/${directory.name}`] = entry;
    if (extension === 'js') {
      const classic = join(root, directory.name, 'classic.js');
      const parts = join(root, directory.name, 'classic.parts.json');
      if (existsSync(classic) && existsSync(parts)) {
        throw new Error(`Both classic.js and classic.parts.json exist in src/js/${directory.name}`);
      }
      if (existsSync(classic) || existsSync(parts)) {
        if (entries[`js/${directory.name}`]) {
          throw new Error(`Both index.js and a classic script exist in src/js/${directory.name}`);
        }
        classicScripts.set(directory.name, existsSync(classic) ? { classic } : { parts });
      }
    }
  }
}

for (const extension of ['css', 'js']) {
  const directory = resolve('src', extension, 'libraries');
  if (!existsSync(directory)) continue;
  for (const file of readdirSync(directory, { withFileTypes: true })) {
    if (!file.isFile() || !file.name.endsWith(`.${extension}`)) {
      throw new Error(`Expected only .${extension} files in ${directory}: ${file.name}`);
    }
    const name = file.name.slice(0, -extension.length - 1);
    if (entries[`${extension}/${name}`] || (extension === 'js' && classicScripts.has(name))) {
      throw new Error(`Duplicate ${extension} output: ${file.name}`);
    }
    libraryFiles.set(`${extension}/${file.name}`, join(directory, file.name));
  }
}

if (Object.keys(entries).length === 0 && classicScripts.size === 0 && libraryFiles.size === 0) {
  throw new Error('No asset entry points found in src/');
}

const virtualEntry = '\0classic-scripts-entry';
if (Object.keys(entries).length === 0) entries['classic-scripts-entry'] = virtualEntry;

export default defineConfig({
  plugins: [
    orderedCss('src/css/ntg-styles/index.css'),
    {
      name: 'classic-scripts',
      resolveId(id) {
        if (id === virtualEntry) return virtualEntry;
      },
      load(id) {
        if (id === virtualEntry) return '';
      },
      buildStart() {
        for (const entry of classicScripts.values()) this.addWatchFile(entry.classic || entry.parts);
        for (const path of libraryFiles.values()) this.addWatchFile(path);
      },
      generateBundle(options, bundle) {
        for (const [file, output] of Object.entries(bundle)) {
          if (output.type === 'chunk' && output.facadeModuleId === virtualEntry) delete bundle[file];
        }
        for (const [name, entry] of classicScripts) {
          let source;
          if (entry.classic) {
            source = readFileSync(entry.classic);
          } else {
            const names = JSON.parse(readFileSync(entry.parts, 'utf8'));
            if (!Array.isArray(names) || names.length === 0
                || names.some((file) => typeof file !== 'string' || !/^[a-z0-9-]+\.js$/.test(file))
                || new Set(names).size !== names.length) {
              throw new Error(`Invalid classic script parts: ${entry.parts}`);
            }
            source = Buffer.concat(names.map((file) => {
              const path = resolve('src', 'js', name, file);
              this.addWatchFile(path);
              return readFileSync(path);
            }));
          }
          this.emitFile({ type: 'asset', fileName: `js/${name}.js`, source });
        }
        for (const [fileName, path] of libraryFiles) {
          this.emitFile({ type: 'asset', fileName, source: readFileSync(path) });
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
          if (!cssName) return 'assets/[name]-[hash][extname]';
          const entry = asset.originalFileNames
            .map((name) => name.replace(/\\/g, '/').match(/(?:^|\/)src\/css\/([^/]+)\/index\.css$/))
            .find(Boolean);
          return `css/${entry ? `${entry[1]}.css` : basename(cssName)}`;
        },
      },
    },
  },
});
