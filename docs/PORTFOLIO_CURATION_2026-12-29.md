# Portfolio curation — 29 December 2026

This release candidate keeps GitHub Pages as the canonical portfolio and Sites as its public preview/backup. It adds FIB as the third project in English, Spanish and Catalan before BrangeCycle; SatsIsfactory remains last, explicitly experimental. FIB is documentation only, with native Windows, Debian and Raspberry Pi checks pending and no executable tooling. All eight home section anchors are programmatically focusable while preserving native browser navigation.

## Verified before promotion

- Existing mirror-control PR #79 merged separately with exact source tree.
- Static Next.js candidate: lint, optimized build, TypeScript, five routes, 13 artifacts, all three original public PDF signatures and byte equality, 9 professional/privacy checks and 5 mirror-regression checks.
- Shared Pages/Sites source: 34 files identical; complete Sites checkout and GitHub sites mirror: 75/75 tracked files identical.
- Sites worker: dependencies and lint/build verified, 9 source/privacy checks, 3 dependency regressions, 5 rendered route/metadata/feed checks. Public Sites v40 source `92be7e16d588c46e6fb37cb4c18ce830ced2f0aa` deployed successfully.
- Public Sites browser: FIB displayed third and Sats last, EN / ES / CA switched correctly; Spanish opens Spanish FIB documentation and Catalan labels its English link. Keyboard activation of #work focused that section. At observed desktop width 1348 px, scroll width equals viewport. Local preview startup failed on an environment-specific dev-registry path; mobile and full keyboard/motion matrix not newly tested.

No changes to the previously published PDFs, live feed collection, third-party links outside this scope, privacy permissions, or historic project evidence. Pages release must still pass its own workflow and live revision check. The previous good release remains available until promotion succeeds.
