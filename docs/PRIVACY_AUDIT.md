# Portfolio privacy and mirror review — 7 September 2026

Scope: the public portfolio at `jimblogic.github.io` and `portfolio.jimblogic.chatgpt.site`.

| Surface | Application behavior |
|---|---|
| Cookies | No application cookie reads or writes |
| localStorage | `jimblogic-language`, only after an explicit EN/ES/CA selection; no automatic expiry; deleted by the visitor |
| sessionStorage | No writes; the deletion button removes the old `jimblogic-cyberdailylog-snapshot` key if present |
| IndexedDB / service workers | Not used by portfolio source |
| Forms / accounts / uploads | No public application forms, account flows or uploads |
| Database / object storage | Sites bindings remain null; unused template authentication code is not routed |
| Fonts / images / CV | Local assets, served by the domain being visited |
| Public news snapshot | Browser fetches only `/data/cyberdailylog.json`, omitting credentials and referrer |
| Sites snapshot adapter | Fixed public GitHub Pages URL; no visitor headers forwarded; validated fields only; 15-minute memory cache and bundled fallback |
| Hosting | GitHub Pages documents security logging of visitor IP addresses, including signed-out visits. OpenAI Sites automatically measures traffic, reporting unique visitors and page-view counts to the site owner independently of this application. Hosting mechanisms and retention are not established by this source audit. |

Deletion affects only the current origin. It preserves unrelated storage and reports failure when browser storage is blocked. It cannot erase hosting logs or disable platform analytics. No fictional accept/reject control has been added.

The source audit and regression tests cover preference initialization, explicit writes, invalid saved values, blocked APIs, targeted deletion and malformed feed dates. The production render checks cover all five routes, their independent canonical URLs, privacy links and security headers. They do not inspect undisclosed hosting internals or establish a guarantee against legal penalties.

Primary references: [AEPD cookie guide](https://www.aepd.es/guias/guia-cookies.pdf), [Sites analytics](https://learn.chatgpt.com/docs/sites), [GitHub privacy](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement), [Google canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).

## Reproduce both destinations

- The repository root builds the GitHub Pages static export.
- `sites/` is the complete Sites source snapshot, including its existing runtime, lockfile, Worker, tests and project identity. It contains no credentials or generated output.
- `node scripts/verify-mirror.mjs` checks every root `app/`, `lib/` and `public/` file byte for byte against `sites/`.
- `npm run verify:mirror` runs privacy checks, tests, lint, mirror comparison and the static build validation.
- In the Sites source directory, `npm ci` and `npm run verify` verify the Worker build. Publication still uses the native Sites save/deploy flow; a GitHub push alone does not publish a new Sites interface.
- For interface edits, apply the same files to both source trees and publish both verified outputs. Keep each adapter's package and build configuration intact.

## CyberDailyLog snapshot

Manual dispatch of the Pages workflow reads the archived CyberDailyLog GitHub feed, records any snapshot changes in both copies, and builds and deploys the checked artifact. Sites reads the published Pages snapshot on its server. The portfolio snapshot retains the source edition date, including when the workflow uses its bundled fallback. Current daily editions are available on [CyberDailyLog](https://cyberdailylog.jimblogic.chatgpt.site/).


## 28 September 2026 — Sites responsibilities review

Scope: the selected public Sites project only. No publication to the independent GitHub Pages mirror was performed. Public access has one owner and no additional editors or invited visitors.

Reviewed application routes, storage operations, outbound requests, security policy, local PDF text and public asset inventory. The application exposes no visitor forms, uploads, payment flows, public posts or account UI. No routed database use, advertising SDK or cookie writes were found. PDF text contains the owner's professional details and training, including an intentionally public CV phone number; this review does not establish image licensing or credential authenticity. No private home address, payment-card or health records were identified in the reviewed text.

Changes: expanded EN/ES/CA privacy information with controller, purposes, legal bases, recipients, retention criteria, portability and rights contact; linked Sites-specific DPA and email provider; added educational scope, course/exam distinction, trademark non-endorsement and rights-reporting contact. Replaced categorical platform analytics claims with accurately limited hosting disclosure. CSP now disallows embedded frames and web workers; Worker responses use no-referrer. Existing explicit language storage and deletion remain unchanged.

Remaining owner checks: verify account-specific Sites contractual terms, retention and transfer safeguards; confirm rights to supplied photos/diplomas and accuracy of CV/credentials. A professional portfolio may require further LSSI identification details depending on its economic activity (Article 10); no residential address or tax identifier has been invented or published. Review linked projects separately: their code, current contents and providers are not audited by this portfolio change. No blanket legal certification or full live-platform cookie audit is claimed.

References consulted: OpenAI Sites responsibilities supplied by the owner; https://help.openai.com/articles/20001340 ; https://openai.com/policies/chatgpt-sites-terms/ ; https://openai.com/policies/chatgpt-sites-data-processing-addendum/ ; https://www.aepd.es/guias/guia-cookies.pdf ; https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758 ; GDPR Regulation (EU) 2016/679.

## 30 December 2026 — hosting-disclosure review (documentation only)

GitHub Pages is the primary public address (https://jimblogic.github.io/); OpenAI Sites is an alternative mirror (https://portfolio.jimblogic.chatgpt.site/). Both source copies of the EN/ES/CA policy disclose the hosting distinction and automatic platform analytics. The AEPD exception for explicitly requested language preferences applies to that preference, not automatically to hosting analytics. No new tracking, cookie, storage operation, consent control or data-processing integration was implemented. The source-text regression checks confirm disclosure only; they do not prove deployed policy parity, actual browser storage behavior at either host, the platform's underlying analytics mechanism or legal compliance.

Outstanding owner checks: confirm account-specific controller/processor terms, transfer safeguards and retention (including security and analytics records); verify the actual analytics/storage mechanisms and assess whether any consent requirement applies. Reassess upon a change of hosting or analytics functionality. This does not claim that a blanket privacy/consent exemption applies.

Official references checked:
- [GitHub Pages data collection](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection)
- [ChatGPT Sites analytics](https://learn.chatgpt.com/docs/sites/managing-a-site#review-site-analytics)
- [OpenAI Sites data protection](https://help.openai.com/articles/20001340)
- [AEPD cookie guidance](https://www.aepd.es/guias/guia-cookies.pdf#page=12)

### Bounded public HTTP response-header observation — 30 December 2026

On the published Sites v41, responses from `/`, `/privacy/` and `/certifications/` included a `Set-Cookie` header for the Cloudflare `__cf_bm` cookie. On the primary GitHub Pages host, the same three checked responses did not include `Set-Cookie`. Only the cookie name and attributes were noted; values were not retained. [Official Cloudflare documentation](https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/#__cf_bm-cookie-for-cloudflare-bot-products) describes a bot-protection purpose and expiry following 30 minutes of continuous inactivity. This dated sample is distinct from application-code checks and does not establish other cookies, browser storage behavior or actual infrastructure retention. Provider documentation does not establish a legal exemption for this deployment. No hosting or consent settings were changed.
