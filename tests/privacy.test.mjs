import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { readSavedLanguage, rememberLanguage, clearLocalPreferences } from "../lib/local-preferences.ts";
import { isCyberDailySnapshot } from "../lib/feed.ts";

function storage(initial = {}) {
  const values = new Map(Object.entries(initial));
  const writes = [];
  return { values, writes, getItem: k => values.get(k) ?? null,
    setItem(k, v) { writes.push([k, v]); values.set(k, v); }, removeItem: k => values.delete(k) };
}

test("initial visits read preferences without writes; only explicit valid language selections persist", () => {
  const localStorage = storage();
  const browser = { localStorage };
  assert.equal(readSavedLanguage(browser), null);
  assert.deepEqual(localStorage.writes, []);
  assert.equal(rememberLanguage(browser, "es"), true);
  assert.equal(readSavedLanguage(browser), "es");
  assert.equal(rememberLanguage(browser, "constructor"), false);
  assert.deepEqual(localStorage.writes, [["jimblogic-language", "es"]]);
  localStorage.values.set("jimblogic-language", "constructor");
  assert.equal(readSavedLanguage(browser), null);
});

test("deletion removes only portfolio keys, including the legacy session cache", () => {
  const browser = { localStorage: storage({ "jimblogic-language": "ca", unrelated: "keep" }),
    sessionStorage: storage({ "jimblogic-cyberdailylog-snapshot": "old", unrelated: "keep" }) };
  assert.equal(clearLocalPreferences(browser), true);
  assert.deepEqual([...browser.localStorage.values], [["unrelated", "keep"]]);
  assert.deepEqual([...browser.sessionStorage.values], [["unrelated", "keep"]]);
  assert.deepEqual(browser.localStorage.writes, []);
});

test("blocked storage remains usable and deletion never reports false success", () => {
  const browser = { get localStorage() { throw new Error("blocked"); }, get sessionStorage() { throw new Error("blocked"); } };
  assert.equal(readSavedLanguage(browser), null);
  assert.equal(rememberLanguage(browser, "en"), false);
  assert.equal(clearLocalPreferences(browser), false);
});

test("feed validation rejects invalid dates and non-numeric counts before rendering", () => {
  const data = { generated_at: "2026-09-04T13:55:37Z", pipeline_status: "operational", above_threshold: 2,
    qualified_developments: 4, source_health: { core: { healthy: 3, total: 3 } } };
  assert.equal(isCyberDailySnapshot(data), true);
  assert.equal(isCyberDailySnapshot({ ...data, generated_at: "not a date" }), false);
  assert.equal(isCyberDailySnapshot({ ...data, above_threshold: -1 }), false);
  assert.equal(isCyberDailySnapshot(null), false);
});

test("each language distinguishes the primary host, automatic mirror analytics and scoped local preference", () => {
  const page = readFileSync(new URL("../app/privacy/page.tsx", import.meta.url), "utf8");
  const requirements = {
    en: ["IP addresses are logged", "automatically measures traffic", "unique visitors and page views", "does not determine whether hosting analytics needs consent", "do not disable platform analytics", "Sites sent a Cloudflare cookie named __cf_bm", "Pages sent no Set-Cookie header", "30 minutes of inactivity", "not a complete cookie inventory or a legal exemption"],
    es: ["registra las direcciones IP", "mide el tráfico automáticamente", "visitantes únicos y páginas vistas", "no determina si la analítica del alojamiento requiere consentimiento", "no desactivan la analítica", "Sites envió una cookie de Cloudflare llamada __cf_bm", "Pages no envió cabecera Set-Cookie", "30 minutos de inactividad", "no es un inventario completo de cookies ni una exención jurídica"],
    ca: ["registra les adreces IP", "mesura el trànsit automàticament", "visitants únics i pàgines vistes", "no determina si l’analítica de l’allotjament requereix consentiment", "no desactiven l’analítica", "Sites va enviar una galeta de Cloudflare anomenada __cf_bm", "Pages no va enviar cap capçalera Set-Cookie", "30 minuts d’inactivitat", "no és un inventari complet de galetes ni una exempció jurídica"],
  };
  for (const [language, phrases] of Object.entries(requirements)) {
    const start = page.indexOf(`  ${language}: {`);
    const end = page.indexOf("\n  },", start);
    assert.ok(start >= 0 && end > start, language);
    const copy = page.slice(start, end);
    for (const phrase of ["jimblogic.github.io", "portfolio.jimblogic.chatgpt.site", ...phrases]) {
      assert.ok(copy.includes(phrase), `${language}: ${phrase}`);
    }
  }
  assert.ok(page.includes("what-is-github-pages#data-collection"));
  assert.ok(page.includes("managing-a-site#review-site-analytics"));
  assert.ok(page.includes("cloudflare-cookies/#__cf_bm-cookie-for-cloudflare-bot-products"));
});
test("privacy clear control has readable text and a visible keyboard focus ring", () => {
  const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
  const rule = selector => {
    const start = css.indexOf(selector + " {");
    assert.ok(start >= 0, selector);
    return css.slice(start, css.indexOf("}", start) + 1);
  };
  const color = (block, prop) => {
    const value = block.match(new RegExp("(?:^|[;{]\\s*)" + prop + ":\\s*([^;]+);"))?.[1].trim();
    assert.ok(value, prop);
    const variable = value.match(/^var\((--[\w-]+)\)$/)?.[1];
    const hex = variable ? rule(":root").match(new RegExp(variable + ":\\s*(#[0-9a-f]{6});", "i"))?.[1] : value;
    assert.match(hex ?? "", /^#[0-9a-f]{6}$/i);
    return hex;
  };
  const luminance = hex => hex.slice(1).match(/../g).map(x => parseInt(x, 16) / 255)
    .map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  const contrast = (a, b) => (Math.max(luminance(a), luminance(b)) + 0.05) /
    (Math.min(luminance(a), luminance(b)) + 0.05);
  const base = rule(".privacy-clear");
  assert.ok(contrast(color(base, "color"), color(base, "background")) >= 4.5);
  assert.ok(contrast(color(base, "color"), color(rule(".privacy-clear:hover"), "background")) >= 4.5);
  assert.match(rule(".privacy-clear:focus-visible"), /outline: 2px solid var\(--paper\);/);
  assert.match(rule(".privacy-page button"), /min-height: 44px;/);
});
