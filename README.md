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

On `dev`, the NTG tokens in `src/ds-tokens/` build to `dist/css/ds-tokens.css`.
The separate Bootstrap overrides build to
`dist/css/bootstrap-overrides.css`. Load the site's Bootstrap stylesheet first,
then `ds-tokens.css`, `ntg-styles.css`, and `bootstrap-overrides.css`.
Builds use checked-in token files and need no token download.

`figma.tokens.json` is the supplied draft Figma export. Its NTG theme overrides
matching existing variables from the pinned NTG 0.0.1 snapshot; unmapped
variables remain as fallbacks. The NTG palette changes colours, including the
primary action and links. Heading typography uses mobile values below 768px and
desktop values from 768px. The published `--clr-action-pirmary` spelling is
retained for compatibility.

After replacing the Figma export, regenerate and check the tracked outputs:

```sh
npm run tokens:generate
npm test
npm run build
```

The generator resolves required aliases and rejects unresolved, cyclic or
malformed references. It normalizes the export's `(d)` suffix and `east arnhem`
path component to match its primitive keys. It updates existing variables and
their dependencies rather than publishing every Figma token. The original
snapshot contains unused unresolved aliases; tests check the variables used by
these assets at mobile and desktop widths. Social-brand and region-specific
colours in the legacy styles remain literal.

For each additional legacy asset, create a named folder under `src/`:

- Add `index.css` and import its CSS files to build `dist/css/<folder>.css`.
- Add `index.js` to build `dist/js/<folder>.js`.

An asset folder may contain either entry point or both. JavaScript builds as an
ES module; check any global-scope requirements when adding legacy JavaScript.
Run `npm run dev` to rebuild when existing source files change. Restart the
watcher after adding or removing an asset folder or entry point.

See [the project overview](context/project-overview.md) and
[agent guidance](AGENTS.md) for project context.
