# ntg-global-assets

Builds NTG legacy styles and JavaScript for use outside the CMS.
The `main` branch retains the original hard-coded legacy styles; `dev` is the
separate design-token variant.

## Getting started

Use Node.js 20.19 or later in the 20.x series, or Node.js 22.12 or later, and npm:

```sh
npm install
npm test
npm run build
```

Generated files in `dist/` are tracked. Rebuild and commit the outputs with
source changes so they match the current branch.

The NTG stylesheet is organized by category in `src/ntg-styles/` and builds to
`dist/css/ntg-styles.css`. Its `index.css` lists the category files. A Vite
plugin combines their `/* @ntg-order N */` sections in numerical order to
preserve the original cascade; the import order does not determine the cascade.
Use the Vite build rather than loading the category files or their index
directly. Keep existing markers in place when editing, and use a unique number
between neighboring sections when a new cascade position is required.

The supplied inline styles are in `src/custom/` and build to
`dist/css/custom.css`. Its carousel initialization builds to
`dist/js/custom.js` and must be loaded as a classic script after jQuery and
Owl Carousel. Google Analytics and Monsido remain external and are not
configured by these assets.

The other requested legacy resources, including the regional-colours
stylesheet and both jQuery UI stylesheets, have not yet been imported.
External downloads could not be completed from the current environment; the
licensed Font Awesome Pro files also need to be supplied. The regional
stylesheet's source is subject to the
[NT Government website copyright terms](https://nt.gov.au/page/copyright-disclaimer-and-privacy);
permission or applicable license terms must be established before importing it.

For each additional legacy asset, create a named folder under `src/`:

- Add `index.css` and import its CSS files to build `dist/css/<folder>.css`.
- Add `index.js` for an ES module or `classic.js` for an unchanged classic
  script to build `dist/js/<folder>.js`. Do not add both to the same folder.

An asset folder may contain either entry point or both. JavaScript builds as an
ES module when using `index.js`; use `classic.js` when legacy scripts need
top-level globals and classic script loading.
Run `npm run dev` to rebuild when existing source files change. Restart the
watcher after adding or removing an asset folder or entry point.

See [the project overview](context/project-overview.md) and
[agent guidance](AGENTS.md) for project context.
