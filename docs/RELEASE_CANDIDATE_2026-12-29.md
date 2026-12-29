# Pages production promotion candidate — 29 December 2026

## Observed deployment state

- Sites v38 remains public, saved source commit `05488f5b2b8dfe0b61fa60ee29ba0db887cefcab`. The source was mirrored by PR #75, main `b5107f597e570bf3fe42f402c7ef34d8d8c0f310`.
- Direct HTTP checks returned 200 for five portfolio HTML routes and CV on both origins. The GitHub Pages responses had Last-Modified 4 November 2026; the Pages homepage lacked SatsIsfactory, which is present in Sites v38. The last observed successful deployment [#107](https://github.com/JimBLogic/jimblogic.github.io/actions/runs/41885515541) was 4 November; [failed run #119](https://github.com/JimBLogic/jimblogic.github.io/actions/runs/43839019684) recorded an account billing lock before the build. Current billing status remains unverified.
- CV SHA-256: live Pages `aef3629291c6c322a624c9937cb8926cadf4a0a8fe8c7d2ee1b8c2b6a788b632`; live Sites, local candidate Pages export and mirrored Sites asset all `e0fdf437c58fa12161b93bdc36397868559d5f5e741237ec499ebf79c625a081`. UpgradeHub PDF matched across all four: `89757c735e13b2ae2e3d24693361cd434aa64764feab51133cee7554bdb763f6`.

## Candidate checks

- Clean installation from both lockfiles; no dependency version changes. `npm run verify:mirror` PASS: lint, 34 byte-identical shared files (`770e034c01d90bfded2db3a3f581b89e8cda8d9302f8f803855b675d996a6b33`), privacy audit, 8/8 privacy/claim tests, framework dependency-floor check, production build and 12 static artifacts, all five canonical/CSP checks passed.
- `npm run verify` inside `sites/` PASS: lint, 8/8 privacy/claim tests, 3/3 dependency checks, Worker production build and 5/5 rendered route/security/feed tests. Root slash serialisation differs between hosts (equivalent URLs); all non-root canonicals use the Pages trailing-slash URL. No external dashboard or feed collection changed.
- Browser preview of the static candidate before the final delivery-diagram wording correction: desktop viewport 1363px, no horizontal overflow; EN displayed by default, ES and CA selected successfully, language persisted on navigation to certifications, Cisco search reduced 37 records to 2, primary/backup links visible in each language. The final candidate changed only delivery-diagram labels thereafter and was rebuilt/tested again. Mobile viewport, full keyboard flow and deployed Pages interaction verification still pending. No claim of WCAG certification.
- Manual-only release workflow removes the former source-writing refresh stage, pins the official action commits, gates deployment on the verified main artifact and writes `/release.json` with the exact source SHA. The marker script was executed against the local export; GitHub workflow execution and live release-marker readback remain pending. No billing change was attempted.

## Release decision

The candidate is suitable for review and release preparation; **not yet a live Pages deployment**. Until verified production publication, keep the current Sites v38 fallback available and avoid pointing recruiters exclusively to the older Pages content. After verified Pages publication, promote inbound portfolio links and update Sites canonical metadata with the validated shared source. Use the [release checklist](DEPLOYMENT.md).

## Verified publication (same day)

- Source PR [#76](https://github.com/JimBLogic/jimblogic.github.io/pull/76) and explicit release PR [#77](https://github.com/JimBLogic/jimblogic.github.io/pull/77) merged. [GitHub Actions #120](https://github.com/JimBLogic/jimblogic.github.io/actions/runs/52522269237) completed successfully. Live release marker matched `669225394f1689a6566fe89caf2c97dbdbc46d0d`; `verify-live-pages.mjs` passed. The CV now has the exact Sites v38/candidate SHA-256 recorded above. Browser verification on the live Pages homepage: EN → ES → CA → EN, translated primary/backup links visible, canonical Pages and 1363px desktop viewport without horizontal overflow. Mobile/browser accessibility audit not repeated.
- Sites v39 saved from native source commit `6fcb7e85a1c0e9e5c14cbd917c4bec472f841de5`; 75/75 tracked native source files byte-identical to the GitHub `sites/` mirror, native full lint/build/test passed, deployed 29 December at 12:42:33 UTC. [Public backup](https://portfolio.jimblogic.chatgpt.site/) has the same canonical Pages origin.
- Post-publication: **18/18** HTTP checks (five HTML routes, robots, sitemap and two PDFs per host), exact canonical routes and matching CV/diploma hashes. [Profile PR #5](https://github.com/JimBLogic/JimBLogic/pull/5) merged after Pages live verification: production first, Sites backup. No other project deployment or billing change. Subsequent documentation-only commits do not alter the deployed release marker.
