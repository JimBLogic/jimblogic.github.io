# Verified recruiter-path release · 30 December 2026

[Español](RECRUITER_PATH_RELEASE_2026-12-30.es.md) · [Canonical portfolio](https://jimblogic.github.io/) · [Sites backup](https://portfolio.jimblogic.chatgpt.site/) · [Reproduce the checks](RECRUITER_PATH_QA.md)

This is a dated release record, not a live health status. The recruiter path now presents the intended junior SOC/Blue Team role, CV and a dated defensive research case before optional deeper material. The [CyberDailyLog case](https://jimblogic.github.io/labs/cyberdailylog/) distinguishes a design decision from the evidence that supports it; it does not claim professional SOC employment, complete CVE coverage or remediation.

## Release identity

| Destination | Verified result |
|---|---|
| GitHub | [PR #88 merged](https://github.com/JimBLogic/jimblogic.github.io/pull/88), source [7b1b2ec](https://github.com/JimBLogic/jimblogic.github.io/tree/7b1b2ec478638787a45e0369414d86f01cb3b906) |
| Pages | [Run #126](https://github.com/JimBLogic/jimblogic.github.io/actions/runs/52815459051), validation and deployment successful; live release marker matched that revision |
| Sites | Version 46, source `28c16674fd4df822f55afb06c86e112d403760ea`, published 18:44:07 UTC, after Pages readback |
| Source comparison | All 79 tracked Sites paths matched the GitHub `sites/` mirror in path, mode and blob. 36 shared application files; mirror SHA-256 `c8afe5ab8835a9449b2f7f1574b0e9acccb22a67499cf9614a727a257328b432` |

Version 45 was a saved, unpublished candidate. Browser QA identified an important layout problem even though its basic functional checks passed: the CV and case buttons were below the initial viewport. The compact v46 design corrected that before promotion.

## Results

| Check | Result and scope |
|---|---|
| Pages build | 10/10 mirror and recruiter contract tests, 13/13 privacy and claims tests, 13 static artifacts, all passed |
| Sites build | Lint, TypeScript (independent no-emit check), worker build, 5 rendered-response tests, and existing privacy/dependency/source tests passed |
| Browser | [Final CI run](https://github.com/JimBLogic/jimblogic.github.io/actions/runs/52814868808): 30/30 journeys, 90 layout measurements, 60 repeated visible-image checks; zero local HTTP errors, external requests or page errors |
| Devices | 320, 360, 390, 768 and 1440 CSS pixels × EN/ES/CA × two OS colour preferences; this site uses a fixed dark palette, not a theme switch. Emulated Chromium only |
| Selected controls | Main actions ≥44px; representative text/background minimum contrast 13.63:1. Native keyboard focus and Advanced controls verified |
| Privacy | New static context had no cookies or storage; after explicit selection only its language key; no external browser request |
| Links | 65/68 unique public destinations returned HTTP 200 after normal redirects; 3 inconclusive (timeout or access/rate limits), no 404/410. 36/37 credential destinations reachable; this does not authenticate credentials |
| Live | Both origins served 5/5 routes, correct Pages canonicals and new case copy. Three original PDF files exactly matched. Eight original PDF/image/icon assets on Sites matched source bytes. 37 credential references; source and historical feed unchanged |
| Live browser | Both origins independently tested at 1363×936, EN/ES/CA, native anchor, optional Advanced, historical evidence, and Back navigation. No measured horizontal overflow |

### Geometry: before and after

These are measured positions in the viewport/profile reported, not simulated human reading times.

| Profile | Before | Final |
|---|---|---|
| 360×740, initial candidate | CTA starts 896–943px; CV starts 962–1009px | both controls end no lower than 499px, EN/ES/CA |
| 1363×936, live desktop | CV top 804px; recruiter-path heading 2312px | CV top 441px on both origins; recruiter-path heading 968px EN/ES or 988px CA |
| 1440×900, final matrix | — | both controls end at 568px |

Identical-lockfile local Next build comparison against 0fdc630 yielded +1.43% initial referenced home JS/CSS gzip-9 bytes (208,931→211,911), +1.22% case page (197,788→200,200), +1.95% all emitted JS/CSS (240,902→245,597). This is deterministic compressed size, **not an actual page-speed measurement**.

## Boundaries

No changes to credentials, public PDF/image assets, stored CVE snapshot or dependency lockfiles. No new data collection or schedule. The case uses dated v72 evidence; sample exit is not remediation. The portfolio is a personal demonstration of defensive research, not a SIEM or enterprise SOC service. Neither the browser matrix nor selected contrast checks constitutes physical-device testing or full accessibility certification.
