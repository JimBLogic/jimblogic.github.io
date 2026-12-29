# Compatibility and mirror contract

The root is the GitHub Pages static export; `sites/` contains the complete Sites Worker source. All root application pages, helpers and public assets are mirrored byte for byte. The Sites-only authentication helper remains unused and is not a public route.

| Target | Runtime | Output |
|---|---|---|
| GitHub Pages | Next.js static export | `out/` |
| Docker / Nginx | The same static export | `out/` |
| ChatGPT Sites | Vinext / Cloudflare-compatible Worker | `sites/dist/` |

Run `npm ci` then `npm run verify:mirror`. To verify the Sites adapter, run `npm ci` and `npm run verify` in `sites/`. The two lockfiles and build configurations remain adapter-specific.

The intended canonical production origin is https://jimblogic.github.io/ on both build adapters. Sites is a public test/backup environment at https://portfolio.jimblogic.chatgpt.site/; do not promote candidate SEO metadata there before the new Pages release is live. The 29 December 2026 Pages release #120 and Sites v39 both expose the new canonical metadata; independently verify future releases. Each content route has its own canonical URL. The source snapshot preserves the existing Sites project identity; credentials and generated output are excluded. Forks must register their own Site identity.

A GitHub push updates the source mirror but does not publish Pages. The Pages workflow is explicit: manual dispatch or a reviewed change to the release-intent marker; a routine source merge never establishes production publication alone. Sites publication uses the native workflow. Test both adapters, promote the checked source to Pages, verify live release identity, then update the Sites backup and public recruiter links. The portfolio feed is a historical public snapshot; its source timestamp is preserved. Sites serves the feed via its own server with a bundled fallback, without browser calls to GitHub. Current daily intelligence is available on [CyberDailyLog](https://cyberdailylog.jimblogic.chatgpt.site/).

See [the privacy inventory and deployment procedure](PRIVACY_AUDIT.md).
