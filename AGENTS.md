# Portfolio agent instructions
Read all docs in this pack before editing. User-confirmed facts outrank old website copy and resume references. Inspect package.json, lockfile, routes, components, styles, assets, git status and Firebase config first. Preserve existing stack and useful functionality; do not overwrite unrelated user changes. Work in the existing repository, not a nested replacement project. Never fabricate metrics, testimonials, links, project features or ownership. Keep private client projects unpublished unless authorized. Do not expose secrets or deploy without approval. Run available lint, typecheck, tests and production build; inspect responsive UI in a browser if available and report any checks not run. Keep content typed and centralized. Update README and context as facts change.

## Repository workflow

Read the Markdown files in `docs/` before changing public claims or app listings. Use `src/config/site.ts` for canonical URLs and contact details, `src/content/profile.ts` for shared career and résumé content, and `src/content/portfolio.ts` for the application catalog. Use the tokens in `src/app/globals.css` for both color themes. Read the README for verification and résumé regeneration. Keep original private references outside the repo. Verify the Firebase project and site with Aryan before any approved deployment.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
