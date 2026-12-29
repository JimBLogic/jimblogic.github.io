# Development and validation

## Requirements

- Node.js 22.13 or newer.
- npm 10 or newer.

## Local development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Reproduce production

```bash
npm ci
npm run lint
npm test
```

`npm test` builds the static site into `out/` and validates:

- the homepage and certification route;
- canonical SEO and structured data;
- `robots.txt`, `sitemap.xml`, manifest and `llms.txt`;
- the stable CV and UpgradeHub certificate paths.

Preview that exact artifact with:

```bash
npm run start
```

## Safe content updates

1. Create a branch from `main`.
2. Edit only the relevant source or public asset.
3. Preserve the stable routes listed in [ARCHITECTURE.md](ARCHITECTURE.md).
4. Run `npm run lint` and `npm test`.
5. Run `npm run verify:mirror`, record actual check outcomes and open a pull request. The Pages release workflow is manual-only: no deploy is implied by a PR. Before promotion, test the Sites candidate and Pages static output, verify the same functionality and preserve stable URLs. After deployment verify live release identity and routes; only then update public redirects. Follow the [mirror contract](COMPATIBILITY.md) and [release procedure](DEPLOYMENT.md).

Generated directories (`.next/` and `out/`) are intentionally ignored and must not be committed.
