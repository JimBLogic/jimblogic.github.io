# Contributing to the portfolio

This repository supports a personal, evidence-based professional portfolio. Contributions that improve reproducibility, accessibility, correctness or documentation are welcome.

## What makes a useful contribution?

- Clarify a documented claim or fix a stale/broken link; preserve evidence dates and limitations.
- Improve UI accessibility, language consistency or performance without adding unnecessary services.
- Improve test coverage, installation guidance or source-mirror verification.
- Do not copy another person's profile content, change personal facts without confirmation, treat research as production, or add tracking, real user records or secrets.

## Workflow

1. Open a focused issue for non-trivial changes. Report sensitive security issues via [SECURITY.md](SECURITY.md), not a public issue.
2. Branch from `main`; use small, reviewable commits and keep unrelated changes separate.
3. For shared content or code, update both the root and `sites/` copies. Preserve stable routes and EN/ES/CA strings. Consult the [mirror contract](docs/COMPATIBILITY.md).
4. With Node.js >=22.13, install using `npm ci`. Run `npm run verify:mirror` for the root and appropriate Sites checks from the [development guide](docs/DEVELOPMENT.md). Document skipped or failed checks, rather than claiming success.
5. Present a PR with scope, before/after evidence and limitations. The existing GitHub Pages workflow is manual-only; a source PR does not deploy the portfolio.

Read [license and reuse](README.md#license-and-reuse) before adapting material. Respect personal content and third-party rights.
