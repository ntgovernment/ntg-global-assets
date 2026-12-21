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
- On `dev`, use the supplied Figma NTG theme with separate token and Bootstrap
  override stylesheets. Keep `dist/css` and `dist/js` output paths.
- Use suitable design tokens for colours, typography, borders and focus.
  Where an exact colour token is unavailable, use the closest appropriate
  token. General component spacing is outside this conversion.
- Bootstrap overrides are a separate asset, following the reference's
  square-corner, form-control and focus treatments.
- Track generated `dist/` files in Git. Each branch keeps only its own build
  outputs: legacy assets on `main`, and tokenized assets on `dev`.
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
