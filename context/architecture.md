# Architecture

## Decisions

- Use Vite to compile the project's styles and JavaScript into `dist/`.
- Split each legacy stylesheet into separate CSS files in its own named folder
  under `src/`. Organize future legacy JavaScript files in their own named
  folders under `src/` too.
- Build each legacy asset to a file named for its folder:
  `dist/css/<name>.css` for styles and `dist/js/<name>.js` for JavaScript.
- The legacy `ntgstyles.css` source belongs in `src/ntg-styles/` and builds to
  `dist/css/ntg-styles.css`.
- Consolidate NTG styles into the agreed category filenames while preserving
  the original CSS cascade with build-time ordering markers.
- Maintain hard-coded legacy styles on `main` and a tokenized variant on `dev`.
- On `dev`, use a pinned, locally stored NTG 0.0.1 token snapshot, with
  separate token and Bootstrap override stylesheets. Keep `dist/css` and
  `dist/js` output paths.
- Use suitable design tokens for colours, typography, borders and focus.
  Where an exact colour token is unavailable, use the closest appropriate
  token. General component spacing is outside this conversion.
- Bootstrap overrides are a separate asset, following the reference's
  square-corner, form-control and focus treatments.
- Track generated `dist/` files in Git. Each branch keeps only its own build
  outputs: legacy assets on `main`, and tokenized assets on `dev`.
- On `main`, retain the existing hard-coded NTG styles and keep the supplied
  regional-colours token stylesheet separate as an exception to that baseline.
- Organize the supplied legacy resources in separate source folders, retaining
  library and font files intact. Keep the two supplied jQuery UI stylesheets
  distinct and preserve their original load order.
- Preserve classic JavaScript globals and script order where required by legacy
  resources. Include the supplied inline styles and carousel initialization;
  leave Google Analytics and Monsido externally hosted and unconfigured.
- Include external assets and their dependencies only where accessible and
  redistributable. The user will supply licensed Font Awesome Pro files.

## Current implementation

- Each asset folder can have an `index.css`, an `index.js`, or both. Vite
  discovers these entry points when the build starts.
- The NTG CSS entry lists its category files. The build combines their
  `@ntg-order` sections numerically to preserve the legacy cascade.
- Other CSS entry files import their split files in the required cascade order.
- `index.js` entries build as ES modules. A `classic.js` entry is emitted
  unchanged as a classic script, preserving its top-level globals; a folder
  cannot contain both types of JavaScript entry.
