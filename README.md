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

On `dev`, the pinned NTG 0.0.1 tokens in `src/ds-tokens/` build to
`dist/css/ds-tokens.css`. The separate Bootstrap overrides build to
`dist/css/bootstrap-overrides.css`. Load the site's Bootstrap stylesheet first,
then `ds-tokens.css`, `ntg-styles.css`, and `bootstrap-overrides.css`.
Builds use the checked-in token snapshot and need no token download.

Token substitutions can change colours and typography. Social-brand and
region-specific colours remain literal because the snapshot has no suitable
semantic tokens. The upstream snapshot also contains unresolved aliases;
the tokens used by these styles are checked at both desktop and mobile widths.

For each additional legacy asset, create a named folder under `src/`:

- Add `index.css` and import its CSS files to build `dist/css/<folder>.css`.
- Add `index.js` to build `dist/js/<folder>.js`.

An asset folder may contain either entry point or both. JavaScript builds as an
ES module; check any global-scope requirements when adding legacy JavaScript.
Run `npm run dev` to rebuild when existing source files change. Restart the
watcher after adding or removing an asset folder or entry point.

See [the project overview](context/project-overview.md) and
[agent guidance](AGENTS.md) for project context.
