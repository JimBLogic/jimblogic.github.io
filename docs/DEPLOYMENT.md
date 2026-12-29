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

### Current transition and blocker

The latest observed successful Pages deployment was [4 November 2026](https://github.com/JimBLogic/jimblogic.github.io/actions/runs/41885515541). The [16 November 2026 failed run](https://github.com/JimBLogic/jimblogic.github.io/actions/runs/43839019684) reports that the account was locked due to a billing issue before its build ran. On 29 December 2026 the public homepage still supplied a 4 November Last-Modified header. The Sites v38 source is already mirrored in the repository; the Pages site is not yet a verified v38-or-later production release. The account owner must check [GitHub billing settings](https://github.com/settings/billing) and resolve the blocker if it remains. No paid plan or payment is required by this release procedure; no billing change is authorised. All GitHub Pages publishing modes eventually deploy through a Pages workflow; changing publishing branches does not guarantee a route around an account lock. See [official publishing-source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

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
