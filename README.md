# JimBLogic — cybersecurity portfolio

[Español](README.es.md)

**Junior SOC / Blue Team candidate · Threat intelligence · Linux and cloud foundations**

A multilingual (English, Spanish and Catalan) portfolio for Jaime Ramsden de Frutos, with reproducible project documentation, authorised lab practice, verified training evidence and professional background. The project is designed for technical review, not just a list of tools.

[**Portfolio — GitHub Pages (production URL)**](https://jimblogic.github.io/) · [Backup / preview (Sites)](https://portfolio.jimblogic.chatgpt.site/) · [CV](https://jimblogic.github.io/documents/Jaime-Ramsden-de-Frutos-CV.pdf) · [Training and certificates](https://jimblogic.github.io/certifications/) · [GitHub profile](https://github.com/JimBLogic)

## Start here: a 60-second professional review

1. Open the [portfolio](https://jimblogic.github.io/) to see my target role and background; the CV is linked above.
2. Open the [CyberDailyLog case study](https://jimblogic.github.io/labs/cyberdailylog/) to understand a concrete defensive problem, the design decision and its verified outcome.
3. Try the [live dashboard](https://cyberdailylog.jimblogic.chatgpt.site/) for the current edition. Its [dated v72 release evidence, 30 December 2026](https://github.com/JimBLogic/CyberDailyLog/blob/0e90b93f9122a352812c462317f3fc82ecfb8371/docs/sites-release-2026-12-30-v72.md) records 211 dashboard tests, 20 Chromium journeys, 145 matching shared source files and unchanged observations for the same generation. This demonstrates source-aware presentation and testing, not enterprise SOC operation or remediation of the CVEs in the sample.

## Selected projects

| Project | Scope and evidence |
|---|---|
| **[CyberDailyLog](https://cyberdailylog.jimblogic.chatgpt.site/)** | Defensive intelligence, source provenance and CVE prioritisation. [Case study](https://jimblogic.github.io/labs/cyberdailylog/) · [Source](https://github.com/JimBLogic/CyberDailyLog). This portfolio's bundled snapshot is historical; open the live dashboard for current editions. |
| **[Defensive Homelab](https://github.com/JimBLogic/defensive-homelab-blue-team)** | Repeatable monitoring and hardening experiments. [WSL2 pilot validation](https://github.com/JimBLogic/defensive-homelab-blue-team/pull/14) · [FS-001 evidence and limitations](https://github.com/JimBLogic/defensive-homelab-blue-team/pull/18). Raspberry Pi deployment and full Exercise 001 remain unverified. |
| **[Firmware Integrity Baseline](https://github.com/JimBLogic/firmware-integrity-baseline)** | An [offline Python demo](https://github.com/JimBLogic/firmware-integrity-baseline/blob/main/experiments/synthetic-comparison/README.md) compares two fictional firmware records. It collects no device data. Physical checks remain pending. [Español](https://github.com/JimBLogic/firmware-integrity-baseline/blob/main/README.es.md). |
| **[BrangeCycle](https://brangecycle.jimblogic.chatgpt.site/)** | Educational macroeconomic data analysis, indicator freshness and provenance. [ABCM predecessor](https://github.com/JimBLogic/AustrianBusinessCycleMonitor) remains historical research, not an investment-advice service. |
| **Portfolio / [Interactive Lab 3D](https://lab.jimblogic.chatgpt.site/)** | Multilingual publication, privacy by design, local source validation and an optional interactive learning environment. |
| **[SatsIsfactory](https://github.com/JimBLogic/SatsIsfactory)** | Experimental research using Bitcoin Regtest, Lightning, local Nostr fixtures and Rust tests. Read the [evidence map](https://github.com/JimBLogic/SatsIsfactory/blob/main/docs/evidence-map.md) for what has been demonstrated and what remains unproven. No real funds or production arbitration. |

## Professional evidence

UpgradeHub Cybersecurity, Ethical Hacking & Cloud bootcamp graduate (350 hours). Open to junior SOC, Blue Team / threat-intelligence and cybersecurity roles, with related cloud-security and authorised-lab learning.

- [UpgradeHub diploma](public/documents/UpgradeHub-Cert.pdf) · [Certification explorer](https://jimblogic.github.io/certifications/) · [TryHackMe](https://tryhackme.com/p/JimBLogic).
- AWS CLF-C02 in preparation; AIF-C01 attempted but not passed. AWS learning badges are not official AWS certifications.
- [Professional claims review](docs/PROFESSIONAL_CLAIMS_AUDIT.md) records the historical evidence and explicit limitations. Guided labs and synthetic research do not establish professional SOC employment.

## Quick start

Requirements: Git, Node.js **22.13 or newer** and npm. Check the prerequisites before continuing: `git --version`, `node --version` and `npm --version`. Use the committed lockfile.

```bash
git clone https://github.com/JimBLogic/jimblogic.github.io.git
cd jimblogic.github.io
npm ci
npm run dev
```

Open `http://localhost:3000`. Windows PowerShell, Linux and macOS can run these commands where the requirements are installed; the Sites-specific build uses Bash and should follow the [adapter instructions](docs/COMPATIBILITY.md).

### Validate or reproduce the static artifact

```bash
npm run verify:mirror
npm run start
```

The check runs lint, byte-for-byte shared-source comparison, privacy and professional-claim tests, a historical framework dependency-floor regression check, a production build and static-artifact validation. See [development and validation](docs/DEVELOPMENT.md) for the individual commands. The start script serves the generated `out/` artifact and may fetch its declared serving utility if it is not already available.

Optional: [reproduce the recruiter-path browser checks](docs/RECRUITER_PATH_QA.md).

[Verified recruiter-path release, 30 December 2026](docs/RECRUITER_PATH_RELEASE_2026-12-30.md).

## Repository map

| Path | Purpose |
|---|---|
| [`app/`](app/) | Next.js routes, copy, SEO and styling |
| [`lib/`](lib/) | Shared presentation, feed validation, career status and local preferences |
| [`public/`](public/) | Publicly displayed evidence, imagery and bundled historical feed |
| [`sites/`](sites/) | Cloudflare-compatible Sites source mirror and adapter |
| [`scripts/`](scripts/) · [`tests/`](tests/) | Reproducible checks and tests |
| [`docs/`](docs/) | Architecture, compatibility, deployment and historical audit notes |
| [`infra/nginx/`](infra/nginx/) · [Dockerfile](Dockerfile) | Optional self-hosting |
| [Pages workflow](.github/workflows/deploy-pages.yml) | Manual release workflow; validates and publishes the selected main revision, when Actions is available |

## Deployment and documentation

| Destination | Status |
|---|---|
| [GitHub Pages](https://jimblogic.github.io/) | Canonical production portfolio. Check [the live release marker](https://jimblogic.github.io/release.json) for the deployed revision. |
| [ChatGPT Sites](https://portfolio.jimblogic.chatgpt.site/) | Public staging / backup. Hosting versions are tracked separately from Pages. |
| Local/Docker | Portable Next.js static export; [self-hosting guide](docs/DEPLOYMENT.md). |

The public GitHub repository preserves the source and build instructions. Shared application files must match the Sites mirror; hosting adapters remain separate. A commit is not a deployment. **Historical verified release, 29 December 2026:** [Pages run #121](https://github.com/JimBLogic/jimblogic.github.io/actions/runs/52573071608). The matched backup at that time was Sites v40. The live [release.json](https://jimblogic.github.io/release.json) identifies the currently deployed revision. The historical privacy and SEO release of 30 December is recorded by [Pages run #123](https://github.com/JimBLogic/jimblogic.github.io/actions/runs/52714532595), completed successfully, and its matched Sites v42 backup. See the [release procedure](docs/DEPLOYMENT.md), [curation verification record](docs/PORTFOLIO_CURATION_2026-12-29.md), and [previous release record](docs/RELEASE_CANDIDATE_2026-12-29.md).

- [26 December portfolio review and validation](docs/PORTFOLIO_REVIEW_2026-12-26.md)
- [Architecture and stable public paths](docs/ARCHITECTURE.md)
- [Development and validation](docs/DEVELOPMENT.md)
- [Deployment and rollback](docs/DEPLOYMENT.md)
- [Compatibility and mirror contract](docs/COMPATIBILITY.md)
- [Historical privacy audit](docs/PRIVACY_AUDIT.md) · [Current privacy notice](https://jimblogic.github.io/privacy/)
- [Contributing](CONTRIBUTING.md) · [Security reporting](SECURITY.md)

## License and reuse

The [MIT License](LICENSE) applies to original portfolio software and its associated technical documentation. Personal CVs, cover letters, photos, certificates, third-party logos, external data and trademarks are not granted an additional license by this repository: retain their applicable rights, attribution and permissions. Do not copy identity or credentials into a fork. Review dependencies under their own licenses. See [third-party attribution and notices](docs/THIRD_PARTY_NOTICES.md) for verified asset sources and unresolved rights.
