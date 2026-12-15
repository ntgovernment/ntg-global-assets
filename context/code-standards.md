# Code standards

## CSS decisions

- Use descriptive CSS filenames without numeric ordering prefixes.
- Organize NTG styles into the agreed category files rather than splitting
  every individual component or concern into a separate file.
- Preserve the original NTG cascade using build-time ordering markers within
  the category files. Do not rely on filename or import order for this asset.
- On `dev`, use Figma NTG theme tokens for suitable colour, typography,
  border and focus values. Generate the token stylesheet instead of editing it
  by hand; do not retain the old token snapshot as a fallback. Keep `main` as
  the hard-coded legacy baseline.
- Keep third-party libraries and font files intact. Split other supplied assets
  only when their original ordering and behavior can be preserved.
- Store unchanged libraries in `src/css/libraries/` or `src/js/libraries/`.
  Keep split classic JavaScript in its own folder under `src/js/` and list the
  fragments in execution order in `classic.parts.json`; do not execute the
  fragments individually.

The NTG category files are `accordions.css`, `alerts.css`, `breadcrumbs.css`,
`decision-tree.css`, `footer.css`, `forms.css`, `header.css`, `images.css`,
`legacy-pages.css`, `legacy.css`, `lightbox.css`, `lists.css`, `news.css`,
`pagination.css`, `search.css`, `sitemap-page.css`, `sitemap.css`, `tables.css`,
`tabs.css`, `toolkit.css`, `topics.css`, `typography.css`, and `utilities.css`.
