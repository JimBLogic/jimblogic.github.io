# Architecture

## Delivery model

The portfolio uses Next.js 16, React 19 and TypeScript, but its production output is fully static. `next build` creates the deployable `out/` directory; no application server or database is required.

The compatibility artifact is used by the two portable deployment paths, while the same UI source is mirrored to Sites:

1. GitHub Pages is the intended canonical production host, publishing a validated `out/` artifact through a manual release workflow. Ordinary source merges are not deployments.
2. Docker copies `out/` into a small Nginx runtime image.
3. ChatGPT Sites is the public test and backup host; its Cloudflare-compatible Vinext adapter builds the same UI and static assets. New changes are evaluated there and in the Pages export before production promotion.

Shared-file verification prevents source drift; a source match does not imply the separate public deployments are current.

## Runtime behavior

- English, Spanish and Catalan copy is bundled in `app/page.tsx`.
- The browser requests the public snapshot from the same origin; the Sites Worker tries a fixed public source without forwarding visitor headers and falls back to the bundled snapshot. The current intelligence dashboard is a separate destination.
- Language preference is saved only after an explicit selection. The short-lived Sites feed cache is in Worker memory; browser preference deletion removes the obsolete session key if present.
- The certification explorer filters 37 verifiable records client-side.
- Project briefs under `/labs/` are client-rendered, use only relative portfolio routes and open the full live applications explicitly in a new tab.
- Images and public documents are served directly from `public/`.

## Content ownership

| Content | Source |
|---|---|
| Main copy, projects and translations | `app/page.tsx` |
| Certifications | `app/certifications/page.tsx` |
| Project briefs and live-app gateways | `app/labs/` |
| Responsive design | `app/globals.css` |
| Certification design | `app/certifications/certifications.css` |
| SEO and JSON-LD | `app/layout.tsx` |
| Crawl discovery | `app/robots.ts`, `app/sitemap.ts` |
| Images | `public/images/` |
| CV and selected evidence | `public/documents/` |

## Stable public routes

The following paths are part of the public contract and must not be renamed without redirects or coordinated link updates:

- `/`
- `/certifications/`
- `/privacy/`
- `/labs/cyberdailylog/`
- `/labs/austrian-monitor/`
- `/robots.txt`
- `/sitemap.xml`
- `/manifest.webmanifest`
- `/llms.txt`
- `/images/jaime-ramsden.webp`
- `/images/generic-sbc-homelab.webp`
- `/documents/Jaime-Ramsden-de-Frutos-CV.pdf`
- `/documents/Jaime-Ramsden-de-Frutos-Cover-Letter.pdf`
- `/documents/UpgradeHub-Cert.pdf`
