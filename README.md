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

The NTG stylesheet is organized by category in `src/css/ntg-styles/` and builds to
`dist/css/ntg-styles.css`. Its `index.css` lists the category files. A Vite
plugin combines their `/* @ntg-order N */` sections in numerical order to
preserve the original cascade; the import order does not determine the cascade.
Use the Vite build rather than loading the category files or their index
directly. Keep existing markers in place when editing, and use a unique number
between neighboring sections when a new cascade position is required.

On `dev`, the NTG tokens in `src/css/ds-tokens/` build to `dist/css/ds-tokens.css`.
The separate Bootstrap overrides build to
`dist/css/bootstrap-overrides.css`. Load the site's Bootstrap stylesheet first,
then `ds-tokens.css`, `ntg-styles.css`, and `bootstrap-overrides.css`.
Builds use checked-in token files and need no token download.
On `dev`, active pagination, secondary button states and standard search-button
states use design colours. Homepage search retains its transparent styling.

`figma.tokens.json` is the supplied Figma export and the sole source of
the token stylesheet. It generates every token in the Figma NTG theme, plus
responsive heading and focus-outline variables used by the assets. The
separate Central theme and unrelated export groups are not included. Heading
typography uses mobile values below 768px and desktop values from 768px. The
Figma spelling `--clr-action-pirmary` is retained.

After replacing the Figma export, regenerate and check the tracked outputs:

```sh
npm run tokens:generate
npm run build
npm test
```

The generator resolves required aliases and rejects unresolved, cyclic or
malformed references. It normalizes the export's `(d)` suffix and `east arnhem`
path component to match its primitive keys. Tests check the variables used by
these assets at mobile and desktop widths. Social-brand and region-specific
colours in the legacy styles remain literal.

The supplied inline styles are in `src/css/custom/` and build to
`dist/css/custom.css`. The carousel initialization in `src/js/custom/` builds to
`dist/js/custom.js` and must be loaded as a classic script after jQuery and
Owl Carousel. Google Analytics and Monsido remain external and are not
configured by these assets.

The supplied libraries remain unchanged in `src/css/libraries/` and
`src/js/libraries/`; the build emits each under its original filename directly
in `dist/css/` or `dist/js/`. `src/js/global/`, `src/js/components/`, and
`src/js/forms_validation/` contain ordered fragments of the supplied classic
scripts. The build concatenates each into its original filename without
wrapping it; do not load the fragments individually. Print styles are split
under `src/css/print/`; the regional-colours stylesheet remains separate.
The print stylesheet includes scoped rules for water-resource report images
and Power BI dashboard accordions.

The supplied files do **not** include Font Awesome Pro webfonts, Owl's
`owl.video.play.png`, or the second jQuery UI Smoothness stylesheet. The
Font Awesome CSS still refers to `../webfonts/`; supply and deploy the
licensed fonts at that relative path for icons to work. Owl's CSS refers to
`owl.video.play.png` alongside the built stylesheet. The supplied jQuery UI
and Lightbox CSS retain their original external image URLs. Google Fonts
(Lato) remains external. Font Awesome Pro is commercially licensed; retain
the supplied license notice and observe its redistribution terms.

The supplied Bootstrap CSS is 4.1.0 and JavaScript is 4.1.3; jQuery UI CSS is
1.11.4 and JavaScript is 1.12.1. These source versions are preserved, not
validated as compatible.

For integration, preserve the original stylesheet order: Bootstrap, Font
Awesome, jQuery UI, the separately supplied Smoothness theme if available,
Lightbox, regional colours, `ds-tokens.css`, NTG styles, print, Owl Carousel,
custom styles, then `bootstrap-overrides.css`. Load jQuery and jQuery UI before
their plugins; load Popper before
Bootstrap; load Owl Carousel before `custom.js`; load the plugin bundle,
timepicker and multidate picker before the project scripts that use them.
Load the supplied `footer-analytics.js` only when footer event tracking is
wanted; it does not configure Google Analytics.

For each additional legacy asset, create a named folder under the appropriate
source type:

- Under `src/css/`, add `index.css` and import its CSS files to build
  `dist/css/<folder>.css`.
- Under `src/js/`, add `index.js` for an ES module or `classic.js` for an
  unchanged classic script to build `dist/js/<folder>.js`. For a split classic
  script, use `classic.parts.json` to list its fragments in order instead. Do
  not mix these JavaScript entry types in the same folder.

JavaScript builds as an ES module when using `index.js`; use `classic.js` when legacy scripts need
top-level globals and classic script loading.
Run `npm run dev` to rebuild when existing source files change. Restart the
watcher after adding or removing an asset folder or entry point.

See [the project overview](context/project-overview.md) and
[agent guidance](AGENTS.md) for project context.
