import assert from "node:assert/strict";
import test, { before, after } from "node:test";
import { Miniflare, convertV4MiniflareOptions } from "miniflare";
import path from "node:path";
import { readdirSync } from "node:fs";

const snapshot = { above_threshold: 2, generated_at: "2026-09-06T13:20:48Z", pipeline_status: "operational",
  qualified_developments: 4, source_health: { core: { healthy: 3, total: 3 } } };
const outboundRequests = [];
function createRuntime(outboundService = (request) => {
  outboundRequests.push({ url: request.url, headers: Object.fromEntries(request.headers) });
  return Response.json({ ...snapshot, private_extra: "must not be exposed" });
}) {
  return new Miniflare(convertV4MiniflareOptions({
  modules: ["index.js", ...readdirSync("dist/server", { recursive: true }).filter((p) => p.endsWith(".js") && p !== "index.js")]
    .map((file) => ({ type: "ESModule", path: path.resolve("dist/server", file) })),
  modulesRoot: path.resolve("dist/server"),
  compatibilityDate: "2026-10-23",
  compatibilityFlags: ["nodejs_compat"],
  serviceBindings: { ASSETS: () => new Response("Not found", { status: 404 }) },
  outboundService,
}));
}
const runtime = createRuntime();

before(async () => { await runtime.ready; });
after(async () => { await runtime.dispose(); });
const worker = { fetch: (request) => runtime.dispatchFetch(request.url, request) };


test("renders production portfolio metadata and content", async () => {

  const response = await worker.fetch(
    new Request("https://portfolio.jimblogic.chatgpt.site/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.match(response.headers.get("content-security-policy") ?? "", /frame-ancestors 'none'/);
  assert.match(response.headers.get("permissions-policy") ?? "", /camera=\(\)/);

  const html = await response.text();
  assert.doesNotMatch(html, /codex-preview/i);
  assert.match(html, /Experience that transfers into security work\./);
  assert.match(html, /Blue Team Junior Analyst Pathway/);
  assert.match(html, /EU \+ UK work rights/);
  assert.match(html, /first exam attempt on 29 September 2026/);
  assert.match(html, /GitHub main mirror/);
  assert.match(html, /<h3>BrangeCycle<\/h3>/);
  assert.match(html, /<h3>SatsIsfactory<\/h3>/);
  assert.ok(html.indexOf("<h3>BrangeCycle</h3>") < html.indexOf("<h3>SatsIsfactory</h3>"));
  assert.match(html, /No real funds, product deployment/);
  for (const pathname of ["/certifications", "/labs/cyberdailylog", "/labs/austrian-monitor"]) {
    assert.ok(html.includes(`href="${pathname}"`), pathname);
  }
  assert.ok(html.includes('href="/documents/Jaime-Ramsden-de-Frutos-CV.pdf"'));

  assert.match(html, /https:\/\/lab\.jimblogic\.chatgpt\.site\//);
  assert.match(html, /defensive-homelab-blue-team\/pull\/18/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /ProfilePage/);
  assert.match(html, /<link[^>]+rel="canonical"[^>]+href="https:\/\/jimblogic\.github\.io\/?"/);
  assert.match(html, /SoftwareSourceCode/);
  const scripts = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 1, "one JSON-LD script");
  const graph = JSON.parse(scripts[0][1])["@graph"];
  const entity = (name) => {
    const matches = graph.filter((item) => item.name === name);
    assert.equal(matches.length, 1, name);
    return matches[0];
  };
  assert.equal(graph.find((item) => item["@type"] === "ProfilePage").dateModified, "2026-12-30");
  assert.deepEqual(entity("CyberDailyLog").programmingLanguage, ["Python", "TypeScript"]);
  const fib = entity("Firmware Integrity Baseline");
  assert.equal(fib.codeRepository, "https://github.com/JimBLogic/firmware-integrity-baseline");
  assert.match(fib.description, /Synthetic data only; no device data is collected.*pending/);
  const brange = entity("BrangeCycle");
  assert.equal(brange.url, "https://brangecycle.jimblogic.chatgpt.site/");
  assert.match(brange.description, /Public beta.*not investment advice/);
  assert.equal(brange.codeRepository, undefined);
  assert.match(entity("Austrian Business Cycle Monitor").description, /Read-only historical archive/);
  assert.match(entity("SatsIsfactory").description, /No real funds, product deployment, independent human arbitration or economic viability demonstrated/);

  assert.match(html, /JimBLogic Portfolio/);
  assert.match(html, /href="https:\/\/jimblogic\.github\.io\/"/);
  assert.match(html, /href="https:\/\/portfolio\.jimblogic\.chatgpt\.site\/"/);
  assert.match(html, /Backup \/ preview \(Sites\)/);
  assert.match(html, /sitemap\.xml|manifest\.webmanifest/);
  assert.match(html, /src="\/images\/jaime-ramsden\.webp"/);
  assert.match(html, /src="\/images\/generic-sbc-homelab\.webp"/);
  assert.doesNotMatch(html, /_vinext\/image/);
  assert.doesNotMatch(html, /419 items assessed/);
});

test("renders every public portfolio route from the same production worker", async () => {
  const env = {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  };
  const ctx = { waitUntil() {}, passThroughOnException() {} };
  const routes = [
    ["/certifications", /Credentials, without the badge wall\./],
    ["/privacy", /Privacy &amp; local storage|Privacy &amp; Local Storage|Privacy &amp;|Privacy & local storage/],
    ["/labs/cyberdailylog", /Advanced · review process and historical evidence/],
    ["/labs/austrian-monitor", /Austrian Business Cycle Monitor/],
  ];

  for (const [pathname, expected] of routes) {
    const response = await worker.fetch(
      new Request(`https://portfolio.jimblogic.chatgpt.site${pathname}`),
      env,
      ctx,
    );
    assert.equal(response.status, 200, pathname);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    const html = await response.text();
    assert.match(html, expected);
    const canonicals = html.match(/<link[^>]+rel="canonical"[^>]*>/g) ?? [];
    assert.equal(canonicals.length, 1, pathname);
    const expectedUrl = `https://jimblogic.github.io${pathname}/`;
    assert.ok(canonicals[0].includes(`href="${expectedUrl}"`), pathname);
    if (pathname !== "/privacy") {
      const openGraph = html.match(/<meta[^>]+property="og:url"[^>]+>/g) ?? [];
      assert.equal(openGraph.length, 1, pathname);
      assert.ok(openGraph[0].includes(`content="${expectedUrl}"`), pathname);
    }
    assert.equal(response.headers.get("set-cookie"), null);
    if (pathname === "/labs/austrian-monitor") {
      assert.match(html, /read-only archive/i);
      assert.match(html, /originally automated with GitHub Actions/);
      assert.match(html, /BrangeCycle is its successor and is available as a public beta/);
      assert.match(html, /https:\/\/austrian-business-cycle-monitor\.jimblogic\.chatgpt\.site/);
      assert.match(html, /href="https:\/\/brangecycle\.jimblogic\.chatgpt\.site\/" target="_blank" rel="noopener noreferrer"/);
    }
    if (pathname === "/labs/cyberdailylog") {
      assert.match(html, /Historical example: a verifiable closure/);
      assert.match(html, /05:02:45/);
      assert.match(html, /Defensive vulnerability triage/);
      assert.match(html, /211 dashboard tests and 20 Chromium journeys passed/);
      assert.match(html, /0e90b93f9122a352812c462317f3fc82ecfb8371\/docs\/sites-release-2026-12-30-v72\.md/);
      assert.match(html, /cyberdailylog\.jimblogic\.chatgpt\.site\/api\/health/);
      assert.match(html, /https:\/\/cyberdailylog\.jimblogic\.chatgpt\.site/);
      assert.doesNotMatch(
        html,
        /cyberdailylog-dashboard\.jimblogic\.chatgpt\.site/,
      );
    }
  }
});

test("serves crawl discovery routes", async () => {
  const env = {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  };
  const ctx = { waitUntil() {}, passThroughOnException() {} };

  const robots = await worker.fetch(
    new Request("https://portfolio.jimblogic.chatgpt.site/robots.txt"),
    env,
    ctx,
  );
  assert.equal(robots.status, 200);
  const robotsText = await robots.text();
  assert.match(robotsText, /User-Agent: \*/);
  assert.match(robotsText, /User-Agent: Googlebot/);
  assert.match(robotsText, /Sitemap: https:\/\/jimblogic\.github\.io\/sitemap\.xml/);

  const sitemap = await worker.fetch(
    new Request("https://portfolio.jimblogic.chatgpt.site/sitemap.xml"),
    env,
    ctx,
  );
  assert.equal(sitemap.status, 200);
  const xml = await sitemap.text();
  for (const pathname of ["/certifications", "/labs/cyberdailylog", "/labs/austrian-monitor"]) {
    const expectedUrl = `https://jimblogic.github.io${pathname}/`;
    assert.ok(xml.includes(`<loc>${expectedUrl}</loc>`), pathname);
    assert.ok(!xml.includes(`<loc>https://jimblogic.github.io${pathname}</loc>`), pathname);
    const direct = await worker.fetch(new Request(`https://portfolio.jimblogic.chatgpt.site${pathname}`), env, ctx);
    assert.equal(direct.status, 200, pathname);
    assert.equal(direct.headers.get("location"), null, pathname);
  }
  assert.match(xml, /<loc>https:\/\/jimblogic\.github\.io\/<\/loc>\s*<lastmod>2026-12-30/);
  assert.match(xml, /austrian-monitor\/<\/loc>\s*<lastmod>2026-12-10/);
  assert.doesNotMatch(xml, /portfolio\.jimblogic\.chatgpt\.site/);
  assert.match(xml, /certifications\/<\/loc>\s*<lastmod>2026-12-07/);
  assert.match(xml, /labs\/cyberdailylog\/<\/loc>\s*<lastmod>2026-12-30/);
  assert.match(xml, /<loc>https:\/\/jimblogic\.github\.io\/privacy\/<\/loc>\s*<lastmod>2026-12-30/);

  const manifest = await worker.fetch(
    new Request("https://portfolio.jimblogic.chatgpt.site/manifest.webmanifest"),
    env,
    ctx,
  );
  assert.equal(manifest.status, 200);
  const manifestJson = await manifest.json();
  assert.deepEqual(
    manifestJson.icons.map((icon) => icon.src),
    ["/favicon.svg", "/icon-192.png", "/icon-512.png"],
  );
});

test("serves the public feed without forwarding visitor headers or upstream extra fields", async () => {
  const response = await worker.fetch(new Request("https://portfolio.jimblogic.chatgpt.site/data/cyberdailylog.json", {
    headers: { Cookie: "visitor=secret", Authorization: "Bearer not-forwarded", "X-Forwarded-For": "192.0.2.1" },
  }), { ASSETS: { fetch: async () => new Response("missing", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
  assert.equal(response.status, 200, JSON.stringify(outboundRequests));
  assert.equal(response.headers.get("set-cookie"), null);
  assert.deepEqual(await response.json(), snapshot);
  assert.equal(outboundRequests.length, 1);
  assert.equal(outboundRequests[0].url, "https://jimblogic.github.io/data/cyberdailylog.json");
  assert.equal(outboundRequests[0].headers.accept, "application/json");
  for (const name of ["cookie", "authorization", "x-forwarded-for"]) {
    assert.equal(outboundRequests[0].headers[name], undefined, `${name} must not leave the Worker`);
  }
  assert.match(response.headers.get("content-security-policy"), /connect-src 'self'/);
});


test("does not follow an upstream redirect to a different destination", async () => {
  const requested = [];
  const redirected = createRuntime((request) => {
    requested.push(request.url);
    return new Response(null, { status: 302, headers: { location: "https://example.invalid/private" } });
  });
  try {
    await redirected.ready;
    const response = await redirected.dispatchFetch("https://portfolio.jimblogic.chatgpt.site/data/cyberdailylog.json");
    assert.equal(response.status, 404); // Controlled missing-asset fallback.
    assert.deepEqual(requested, ["https://jimblogic.github.io/data/cyberdailylog.json"]);
  } finally {
    await redirected.dispose();
  }
});
