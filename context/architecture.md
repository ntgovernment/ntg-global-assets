# Architecture

## Decisions

- Use Vite to compile the project's styles and JavaScript into `dist/`.
- Organize all source assets under `src/css/` and `src/js/`. Split first-party
  assets into named subfolders where ordering and behavior can be preserved;
  keep libraries intact in each type's `libraries/` subfolder.
- Build first-party assets to files named for their folders. Copy each library
  to its original filename. CSS and JavaScript outputs go directly in
  `dist/css/` and `dist/js/`, without per-library output folders.
- The legacy `ntgstyles.css` source belongs in `src/css/ntg-styles/` and
  builds to `dist/css/ntg-styles.css`.
- Consolidate NTG styles into the agreed category filenames while preserving
  the original CSS cascade with build-time ordering markers.
- Maintain hard-coded legacy styles on `main` and a tokenized variant on `dev`.
- On `dev`, use only the supplied Figma NTG theme for tokens. Remove the
  older token snapshot and its fallbacks; no external sites use the old ones.
  Keep token and Bootstrap override stylesheets separate, and retain the
  `dist/css` and `dist/js` output paths.
- Track the latest user-supplied Figma JSON and generate its tokens
  deterministically and offline.
  Normalize the export's `(d)` alias suffix and `east arnhem` path component;
  reject other unresolved or cyclic required aliases.
- Preserve existing variable names, including `--clr-action-pirmary`. Correct
  responsive typography to use mobile values below 768px and desktop values
  from 768px. The new NTG palette intentionally changes colours.
- Bring CSS and JavaScript additions from `main` into `dev`. Keep libraries
  and dependencies unchanged across branches; tokenize suitable first-party
  style values only on `dev`.
- Use suitable design tokens for colours, typography, borders and focus.
  Where an exact colour token is unavailable, use the closest appropriate
  token. General component spacing is outside this conversion.
- Bootstrap overrides are a separate asset, following the reference's
  square-corner, form-control and focus treatments.
- On `dev`, use the accent background for both general and search active
  pagination, with the default link colour for active search-page text.
  Use secondary action hover and pressed colours for secondary button
  backgrounds and borders.
- Use primary action, hover and pressed colours for standard search buttons.
  Preserve the homepage search button's separate transparent styling.
- The primary search field has no border in its default state; retain a visible
  focus indicator.
- Search buttons have square corners.
- News article titles and metadata use the supplied card's teal and dark text
  treatments; article buttons use the primary default action colour.
- Keep search controls at their previous sizing without the explicit 50px
  search-specific heights.
- Leave footer, in-page alert, back-to-top and quick-exit colours unchanged
  until the missing design details or component source are supplied.
- Track generated `dist/` files in Git. Each branch keeps only its own build
  outputs: legacy assets on `main`, and tokenized assets on `dev`.
- Load Bootstrap first, followed by `ds-tokens.css`, `ntg-styles.css` and
  `bootstrap-overrides.css`.
- On `main`, retain the existing hard-coded NTG styles and keep the supplied
  regional-colours token stylesheet separate as an exception to that baseline.
- Keep supplied library and font files intact. If both jQuery UI stylesheets
  become available, keep them distinct and preserve their original load order.
- Preserve classic JavaScript globals and script order where required by legacy
  resources. Include the supplied inline styles and carousel initialization;
  leave Google Analytics and Monsido externally hosted and unconfigured.
- The user supplied the current CSS and JavaScript files, including the
  licensed Font Awesome Pro stylesheet. Required font and image files were not
  included in the supplied assets.

## Current implementation

- CSS and JavaScript asset folders live under their respective source type
  folders. Vite discovers their entry points when the build starts.
- The NTG CSS entry lists its category files. The build combines their
  `@ntg-order` sections numerically to preserve the legacy cascade.
- Other CSS entry files import their split files in the required cascade order.
- The print stylesheet includes water-resource report image and Power BI iframe
  visibility rules, scoped to `.content__main`.
- News article titles use the current link token as the closest available
  match to the supplied card's teal; metadata uses the default text token.
- On `dev`, `src/css/ds-tokens/` and `src/css/bootstrap-overrides/` build to
  separately named stylesheets. `src/css/ds-tokens/figma.tokens.json` is the sole token
  source: the latest supplied Figma export, with SHA-256
  `e0c73f3db5c90dc327c8201fbe72ed3f87b19770b2c175ed83c8c4e56f749f74`.
  Git preserves the export's original line endings so its source bytes remain
  unchanged across platforms.
  Run `npm run tokens:generate` after updating it. The generator emits the
  entire NTG theme, plus responsive heading and focus-outline values derived
  from the export; it does not emit the separate Central theme. Builds do not
  download tokens.
- Tests verify that every NTG theme token is emitted and the dependencies
  actually used by the compiled assets resolve at desktop and mobile widths.
  Social-brand and regional colours in the legacy styles remain literal.
- `index.js` entries build as ES modules. A `classic.js` entry is emitted
  unchanged as a classic script, preserving its top-level globals; a folder
  cannot contain both types of JavaScript entry.
- `classic.parts.json` lists the ordered, byte-concatenated fragments of a
  split classic script. The fragments retain the original shared scope and
  may not be valid scripts individually; load only the built output. A folder
  cannot combine this manifest with another JavaScript entry.
- Files under `src/css/libraries/` and `src/js/libraries/` are emitted
  unchanged. Their existing URLs and any missing dependencies are not
  automatically rewritten or downloaded.
