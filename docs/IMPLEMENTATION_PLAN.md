# Portfolio redesign

1. Audit the App Router routes, reusable components, content modules, dependencies, assets, live URL and Firebase export settings. Use the context pack to resolve conflicting legacy copy.
2. Build a dark and light visual system with a custom orbital hero, responsive bento layout, semantic in-page navigation and reduced-motion support.
3. Build the career timeline, skills, industry coverage, education, services and project workflow from typed content. Verify public listings and build a searchable, filterable catalog with a focused Hawksyn case study.
4. Add an accessible resume route and a matching one-page PDF, keep the WhatsApp project brief, and update site metadata, structured data and discovery files.
5. Lint, type-check, build the static export and verify real browser behavior across viewport sizes. Document maintenance and check deployment configuration without deploying.

## Delivery notes

- The original route tree had an unused POST contact handler. The active project brief uses WhatsApp, so the export now has only static routes.
- The implementation keeps Next.js, React, TypeScript, Tailwind and Firebase Hosting. Next.js was updated within version 16, unused packages were removed and the lockfile audit passed. The build uses the supported webpack mode because the environment blocked Turbopack's CSS worker from binding a local port.
- Browser verification exercised widths from 320px to 2560px, both themes, theme persistence, keyboard navigation, catalog search and filters, disclosures and the WhatsApp draft. Axe checked the homepage in both themes and the résumé. The PDF is a single A4 page with selectable text and four working hyperlinks.
