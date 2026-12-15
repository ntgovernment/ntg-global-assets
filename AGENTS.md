# Agent guidance

- Read [the project overview](context/project-overview.md) and relevant files in `context/` before making changes.
- Follow [the code standards](context/code-standards.md) when working with source files.
- Record user decisions in relevant Markdown files in `context/`. Create a focused file when needed, such as for architecture or code standards.
- Distinguish user decisions from implementation details and assumptions; do not record an assumption as a decision.
- Keep the project focused on maintaining NTG legacy assets outside the CMS.
- Place legacy asset sources under `src/css/` or `src/js/`, with a folder per asset and unchanged libraries in each type's `libraries/` folder; Vite generates `dist/`.
- Do not edit generated files in `dist/` by hand; rebuild and commit the relevant branch's outputs. Do not commit `node_modules/`.
- Keep changes focused, update relevant documentation, and run `npm test` and `npm run build` when changing the build or source assets.
- Do not assume legacy styles or JavaScript requirements; ask when they are unclear.
