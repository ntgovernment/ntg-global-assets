# Code standards

## CSS decisions

- Use descriptive CSS filenames without numeric ordering prefixes.
- Organize NTG styles into the agreed category files rather than splitting
  every individual component or concern into a separate file.
- Preserve the original NTG cascade using build-time ordering markers within
  the category files. Do not rely on filename or import order for this asset.
- On `dev`, use existing NTG token names for suitable colour, typography,
  border and focus values. Generate Figma overrides instead of editing them by
  hand, and retain the pinned NTG 0.0.1 definitions where the export has no
  mapping. Keep `main` as the hard-coded legacy baseline.

The NTG category files are `accordions.css`, `alerts.css`, `breadcrumbs.css`,
`decision-tree.css`, `footer.css`, `forms.css`, `header.css`, `images.css`,
`legacy-pages.css`, `legacy.css`, `lightbox.css`, `lists.css`, `news.css`,
`pagination.css`, `search.css`, `sitemap-page.css`, `sitemap.css`, `tables.css`,
`tabs.css`, `toolkit.css`, `topics.css`, `typography.css`, and `utilities.css`.
