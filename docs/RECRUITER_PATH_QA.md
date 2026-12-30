# Recruiter path: evidence and repeatable browser checks

[Español](RECRUITER_PATH_QA.es.md) · [Portfolio](https://jimblogic.github.io/) · [Case study](https://jimblogic.github.io/labs/cyberdailylog/)

## What is being tested?

A visitor should be able to understand the target role, open the CV, and see an example of defensive research without reading a long technical explanation. The case separates the observed problem, design decision and dated result. The original historical example is still available in an optional Advanced disclosure. The [CyberDailyLog v72 release record](https://github.com/JimBLogic/CyberDailyLog/blob/0e90b93f9122a352812c462317f3fc82ecfb8371/docs/sites-release-2026-12-30-v72.md) is immutable evidence, not today's dashboard status.

This repository contains the two application hosts and a read-only browser QA workflow; the canonical site remains GitHub Pages.

## Reproduce

Check the requirements first: Git, Node.js 22.13 or newer, npm, Python 3 and a supported Chromium build. Use a fresh clone and the committed Node lockfile.

```bash
git --version
node --version
npm --version
python --version
npm ci
npm run verify:mirror
```

For the optional browser checks, create a Python virtual environment and use the exact Playwright version from [the CI workflow](../.github/workflows/portfolio-browser.yml). On Linux/macOS:

```bash
python3 -m venv .venv-browser
.venv-browser/bin/python -m pip install playwright==1.62.0
.venv-browser/bin/python -m playwright install chromium
.venv-browser/bin/python scripts/browser-qa.py
```

On Windows PowerShell, use the installed Python launcher and the virtual environment executable:

```powershell
py -3 --version
py -3 -m venv .venv-browser
.\.venv-browser\Scripts\python.exe -m pip install playwright==1.62.0
.\.venv-browser\Scripts\python.exe -m playwright install chromium
.\.venv-browser\Scripts\python.exe scripts/browser-qa.py
```

If Chromium requires platform libraries, consult [Playwright's official browser installation documentation](https://playwright.dev/python/docs/browsers). The CI runner uses its supported Linux dependency installation; the script never installs system dependencies or changes a deployed site.

## What the tests require

- Four normal viewport widths (360, 390, 768 and 1440 CSS pixels), plus 320px reflow, English/Spanish/Catalan, and both OS colour preferences.
- At normal widths, the role, verified case link and CV controls must be reachable in the first viewport. At 320px the content must reflow without horizontal page overflow; no first-fold requirement applies.
- Native keyboard activation, same-tab anchor focus, optional Advanced state, pinned evidence links, and minimum size of selected interactive controls.
- A local-only static server, no outgoing external browser requests, no unexpected cookies or storage on first load, and only the explicitly selected language preference thereafter.
- Selected text/background contrast and visible-image loading. These checks are not a full WCAG audit, a dark/light theme implementation, a physical-device test or a measurement of page speed.

The browser check reads the generated `out/` artifact and closes its isolated contexts and local HTTP server. The Sites Worker has separate build and rendered-response checks. Publishing requires live release-marker verification, matching source and public link/asset review. See [Compatibility](COMPATIBILITY.md) and [Deployment](DEPLOYMENT.md).

## Interpreting failures

A missing browser binary or dependency is an environment failure, not proof of an application bug. A missing CV or case link, changed language state, overflow or unexpected request fails the candidate test. Investigate with the exact viewport/language in the workflow log; do not lower a threshold just to report PASS. The 60-second route is a design intention, not a timed study with human recruiters.
