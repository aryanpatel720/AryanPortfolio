# Aryan Savaliya · Developer portfolio

A Next.js App Router portfolio for Aryan Savaliya. The site includes an application catalog, career timeline, toolkit, HTML and PDF résumé, and a project brief that opens a prefilled WhatsApp message.

## Local development

Use Node.js 24 LTS and npm with the checked-in lockfile.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production preview, build the site and serve `out/` with clean URLs enabled so `/resume` resolves to `resume.html`. The Firebase Hosting emulator supports the checked-in Hosting configuration.

```sh
npm run lint
npm run typecheck
npm run build
```

Browser smoke checks should cover theme persistence, reduced motion, keyboard navigation, combined catalog filters, project brief handoff, résumé download, and horizontal overflow across phone, tablet, desktop and ultrawide viewports.

## Content and design

- `src/config/site.ts` contains the public identity, navigation, canonical origin, contact links and PDF path.
- `src/content/profile.ts` contains employment, education, skills, domains, services and process. The résumé route uses the same professional content.
- `src/content/portfolio.ts` contains the application inventory and verified store links. App icons in `public/apps/` are optimized local WebP files sourced from Aryan’s supplied logo folder or the linked Google Play listings. The catalog also carries project details, public web URLs and case studies.
- `src/app/globals.css` contains the `version-01` dark/light Tailwind theme tokens (`#030303` / `#fafafa` + `#0d9488` teal), `Geist` and `Geist Mono` typography, utility animations and reduced-motion rules. `src/components/layout/background-effects.tsx` renders the interactive starfield canvas, cursor spotlight and drifting teal orbs; `src/components/layout/scroll-progress.tsx` tracks scroll position; `src/components/shared/reveal.tsx` handles section entrance reveals.
- `docs/` contains the supplied professional context, implementation plan and link verification decisions. Keep the public inventory aligned with the latest confirmed information.

## Update the PDF

Open `/resume` from a local build and print to PDF using Chromium with A4 paper, CSS print margins, and browser headers and footers disabled. Replace `public/aryan-savaliya-resume.pdf`, rebuild the static export and check that the PDF is one page with selectable text and working hyperlinks. The HTML résumé is the editable source.

## Hosting

The site uses Next.js static export. `firebase.json` serves `out/` and enables clean URLs. `.firebaserc` retains the existing project alias `aryanpatel`. Verify the exact Firebase project and Hosting site serving `aryansavaliya.web.app` before running any deployment. Deployment requires Aryan’s approval.
