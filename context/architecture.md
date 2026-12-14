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

## Current implementation

- Each asset folder can have an `index.css`, an `index.js`, or both. Vite
  discovers these entry points when the build starts.
- The NTG CSS entry lists its category files. The build combines their
  `@ntg-order` sections numerically to preserve the legacy cascade.
- Other CSS entry files import their split files in the required cascade order.
- JavaScript entries are built as ES modules; legacy JavaScript requirements
  will need to be checked when those files are supplied.
