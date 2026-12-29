# Deployment and self-hosting

The root application generates a portable static `out/` directory. The source repository is updated through ordinary commits and pull requests, **without requiring GitHub Actions**. Cloudflare Pages or another static host can deploy `out/`; ChatGPT Sites publishes its independent `sites/` build through the native Sites editor.

## Release contract: Sites → GitHub Pages

- **Production target:** https://jimblogic.github.io/ (canonical recruiter-facing URL).
- **Public preview and backup:** https://portfolio.jimblogic.chatgpt.site/ (not a replacement for a verified production release).
- Preserve the last known working deployment while testing. Do not copy a newer but unverified stage into production simply because its version number is higher.

### Promotion checklist

1. Test the candidate in Sites and review desktop/mobile navigation, keyboard accessibility, EN/ES/CA copy and CV/certificate downloads. Capture evidence and distinguish actual browser checks from static checks.
2. Synchronise the shared source files and verify both targets. Run `npm ci` and `npm run verify:mirror` in the root. In `sites/`, run `npm run install:ci` and `npm run verify`. The static export intentionally differs from the Worker feed proxy: it includes the validated historical snapshot and links to the current CyberDailyLog dashboard. It does not collect visitor data or make a browser cross-origin feed request.
3. Review the pull request; merge only the verified revision. In the repository's [Actions tab](https://github.com/JimBLogic/jimblogic.github.io/actions), select the manual **Build and deploy portfolio** workflow, choose `main`, and run it. Alternatively, a reviewed PR may explicitly change `.github/pages-release-intent.txt` to initiate one release on merge. Other pushes and schedules do not trigger this workflow. The release performs no feed refresh or push, uses the committed lockfile, validates the static output, and only then deploys it to the existing GitHub Pages environment. Do not run it repeatedly if GitHub reports an account or payment problem.
4. Check the actual public site and the expected source revision at `/release.json`; compare all five routes and the CV, sitemap and robots files. Run `node scripts/verify-live-pages.mjs <expected-main-commit>` after a successful deployment. This verifies HTTP and release identity, not visual UX. Manually confirm the browser experience and document exceptions before changing recruiter links or publishing new canonical metadata on Sites.
5. Publish the compatible Sites backup following the native Sites workflow, keeping the production link first. Update the GitHub profile, other portfolio redirects and future CV links to GitHub Pages, with the Sites alternative clearly identified. Confirm the new public links; do not redirect distinct product dashboards to the portfolio.

### Shared files and documents / Archivos y documentos compartidos

**EN** · Run the live check from a checkout of the published revision. The mirror check compares both file lists and SHA-256 digests under `app/`, `lib/` and `public/`. Only Sites may add `app/chatgpt-auth.ts`. Static and live checks compare the CV, cover letter and certificate against their source PDFs. Stop on any difference and verify the release marker before publishing again.

**ES** · Ejecuta la comprobación en vivo desde la revisión publicada. El control compara los inventarios y los hashes SHA-256 de `app/`, `lib/` y `public/` en ambos sentidos. Solo Sites admite `app/chatgpt-auth.ts`. Las verificaciones estática y pública cotejan el CV, la carta de presentación y el certificado con los PDF originales. Ante una diferencia, detente y comprueba el identificador de la versión antes de volver a publicar.

### Verified production release #121 — 29 December 2026

[Pages run #121](https://github.com/JimBLogic/jimblogic.github.io/actions/runs/52573071608) deployed exact main revision `4f36b468f06ebddcde71d89b23587dc225c50d9a`. Sites v40 source `92be7e16d588c46e6fb37cb4c18ce830ced2f0aa` is the matched public backup. Both origins and all three source PDFs were verified. See [FIB curation evidence](PORTFOLIO_CURATION_2026-12-29.md).

### Previous verified production release #120 — 29 December 2026

[Pages run #120](https://github.com/JimBLogic/jimblogic.github.io/actions/runs/52522269237) succeeded, deploying exact main revision `669225394f1689a6566fe89caf2c97dbdbc46d0d`. [The live release marker](https://jimblogic.github.io/release.json) and five pages, discovery files and both PDFs were independently checked. The public Sites v39 backup followed, with the same tested shared source and the Pages canonical origin. Both hosts returned 200 on 18 combined route/document/discovery checks and the CV and diploma matched byte for byte. The GitHub profile links were promoted with [profile PR #5](https://github.com/JimBLogic/JimBLogic/pull/5).

Historical context: [4 November Pages run](https://github.com/JimBLogic/jimblogic.github.io/actions/runs/41885515541) was the last successful deployment before the [16 November failure](https://github.com/JimBLogic/jimblogic.github.io/actions/runs/43839019684), which reported an account billing lock. The 29 December build and deployment ran normally; no billing change was attempted and no claim is made about unrelated billing or other repositories. If a later run fails, preserve the last good release and the Sites backup. See [official publishing documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Docker Compose

```bash
docker compose up -d --build
docker compose ps
```

Open `http://localhost:8080`. Stop the service with:

```bash
docker compose down
```

The multi-stage image:

- creates and validates the static artifact with Node 22;
- copies only `out/` into Nginx;
- serves on port `8080`;
- uses a read-only filesystem and `no-new-privileges`;
- includes an HTTP health check.

The Nginx policy is stored in `infra/nginx/default.conf`.

## Static hosting without Docker

```bash
npm ci
npm run build:compat
npm run validate
```

Serve `out/` using any static host. For a traditional Nginx server, copy the directory beneath your web root and adapt `infra/nginx/default.conf` to the chosen domain and filesystem path.

## Public internet deployment

Place the container behind a TLS reverse proxy such as Caddy, Traefik, Nginx Proxy Manager or an existing Nginx installation. Point the domain DNS record to the host and proxy HTTPS traffic to port `8080`; do not expose a development server.

## Rollback

The pre-Next.js portfolio is preserved at:

```text
archive/pre-sites-migration-2026-08-11
```

To inspect it locally:

```bash
git fetch origin
git switch archive/pre-sites-migration-2026-08-11
```

For a production rollback, create a dedicated rollback branch or revert the relevant merge on `main`, validate it, and use the normal pull-request workflow. Avoid force-pushing `main`.
