"""Offline-browser QA for the static portfolio; run only on a trusted CI artifact."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from itertools import product
from pathlib import Path
from threading import Thread
import json
import re
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

ROOT = Path("out").resolve()
assert (ROOT / "index.html").is_file(), "Build the static artifact first"
assert (ROOT / "labs/cyberdailylog/index.html").is_file()
assert (ROOT / "documents/Jaime-Ramsden-de-Frutos-CV.pdf").is_file()
PROOF = "https://github.com/JimBLogic/CyberDailyLog/blob/0e90b93f9122a352812c462317f3fc82ecfb8371/docs/sites-release-2026-12-30-v72"
LIVE = "https://cyberdailylog.jimblogic.chatgpt.site/"
TITLE = {
    "en": "Defensive vulnerability triage",
    "es": "Triaje defensivo de vulnerabilidades",
    "ca": "Triatge defensiu de vulnerabilitats",
}

class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

def geometry(page, label):
    width = page.evaluate("document.documentElement.clientWidth")
    scroll = page.evaluate("document.documentElement.scrollWidth")
    assert scroll <= width + 1, (label, scroll, width)
    return {"viewport": width, "scrollWidth": scroll}

def images(page):
    count = 0
    for image in page.locator("img").all():
        if image.is_visible():
            image.scroll_into_view_if_needed()
            expect(image).to_have_js_property("complete", True)
            assert image.evaluate("(el) => el.naturalWidth > 0"), "Broken displayed image"
            count += 1
    return count

def proof_case(page, container, lang):
    expect(container.locator("#cdl-proof-title")).to_have_text(TITLE[lang])
    expect(container.locator("dl > div")).to_have_count(3)
    expect(container.locator("dl")).to_contain_text(re.compile("v72: 211 .* 20 .*Chromium"))
    expect(container.locator(".cdl-proof-actions a").nth(0)).to_have_attribute("href", LIVE)
    expect(container.locator(".cdl-proof-actions a").nth(1)).to_have_attribute(
        "href", PROOF + (".es.md" if lang == "es" else ".md")
    )
    for element in container.locator(".cdl-proof-actions a, summary").all():
        rect = element.bounding_box()
        assert rect and rect["height"] >= 44 and rect["width"] >= 24, "Proof control too small"
    # Computed foreground and composited ancestor backgrounds: selected text pairs,
    # not a full contrast/accessibility certification (images and pseudo backgrounds excluded).
    ratios = container.locator("dt, dd, .cdl-proof-actions a, summary").evaluate_all(r"""els => {
      const channels = c => (c.match(/[\d.]+/g) || []).map(Number);
      const blend = (front, back) => {const a=front[3] ?? 1; return front.slice(0,3).map((v,i)=>v*a+back[i]*(1-a));};
      const lum = rgb => rgb.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
      return els.map(el=>{let chain=[]; for(let n=el;n;n=n.parentElement) chain.unshift(channels(getComputedStyle(n).backgroundColor));
        let bg=[255,255,255]; for(const c of chain) if(c.length>=3) bg=blend(c,bg);
        const fg=blend(channels(getComputedStyle(el).color),bg), l1=lum(fg),l2=lum(bg);
        return (Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);});
    }""")
    assert ratios and min(ratios) >= 4.5, (lang, ratios)
    detail = container.locator("details")
    assert detail.count() == 1
    assert detail.evaluate("(el) => !el.open"), "Advanced must start closed"
    summary = detail.locator("summary")
    summary.focus()
    page.keyboard.press("Enter")
    expect(detail.locator("p")).to_be_visible()
    assert detail.evaluate("(el) => el.open")
    expect(summary).to_be_focused()
    assert summary.evaluate("(e)=>getComputedStyle(e).outlineStyle !== 'none' && parseFloat(getComputedStyle(e).outlineWidth)>=2"), "Keyboard focus outline missing"
    geometry(page, "Advanced open")
    page.keyboard.press("Space")
    assert detail.evaluate("(el) => !el.open")
    expect(detail.locator("p")).not_to_be_visible()
    return min(ratios)

def journey(browser, origin, width, lang, scheme):
    height = 900 if width > 768 else 740
    context = browser.new_context(
        viewport={"width": width, "height": height},
        color_scheme=scheme,
        reduced_motion="reduce",
        service_workers="block",
    )
    blocked = []
    bad_local = []
    errors = []
    def route(request_route):
        u = urlsplit(request_route.request.url)
        if f"{u.scheme}://{u.netloc}" != origin:
            blocked.append(u.hostname or u.scheme)
            request_route.abort()
        else:
            request_route.continue_()
    context.route("**/*", route)
    page = context.new_page()
    page.set_default_timeout(10000)
    page.on("pageerror", lambda _: errors.append("pageerror"))
    page.on("response", lambda r: bad_local.append(r.status)
            if r.url.startswith(origin + "/") and r.status >= 400 else None)
    try:
        page.goto(origin + "/", wait_until="domcontentloaded")
        expect(page.locator("html")).to_have_attribute("lang", "en")
        assert not context.cookies(), "Unexpected cookie in fresh static context"
        assert page.evaluate("Object.keys(localStorage)") == [], "Unexpected initial storage"
        menu = page.locator(".menu-toggle")
        if menu.is_visible():
            menu.click()
        language = page.locator(".languages").get_by_role("button", name=lang.upper(), exact=True)
        expect(language).to_be_visible()
        language.click()
        expect(page.locator("html")).to_have_attribute("lang", lang)
        expect(page.locator(".hero-intro")).to_contain_text("SOC / Blue Team")
        expect(page.locator(".hero .identity span")).to_contain_text(re.compile("j[uú]nior", re.I))
        expect(page.locator(".hero .identity span")).to_contain_text(re.compile("SOC(?: j[uú]nior)? / Blue Team",re.I))
        assert page.evaluate("Object.keys(localStorage)") == ["jimblogic-language"]
        assert page.evaluate("localStorage.getItem('jimblogic-language')") == lang
        cv = page.locator(".hero-actions a").nth(1)
        expect(cv).to_have_attribute("href", "/documents/Jaime-Ramsden-de-Frutos-CV.pdf")
        expect(cv).to_be_visible()
        cta = page.locator(".hero-actions a").nth(0)
        expect(cta).to_have_attribute("href", "#flagship-case")
        assert cta.get_attribute("target") in (None, "_self")
        expect(cta).to_be_visible()
        page.evaluate("window.scrollTo(0,0)")
        top_positions = page.locator(".hero-actions a, .proof-path").evaluate_all(
            "(els) => els.map(e => Math.round(e.getBoundingClientRect().top + scrollY))"
        )
        action_rects = page.locator(".hero-actions a").evaluate_all(
            "(els) => els.map(e => {const r=e.getBoundingClientRect();return {top:Math.round(r.top+scrollY),bottom:Math.round(r.bottom+scrollY),height:Math.round(r.height)};})"
        )
        assert all(r["height"] >= 44 for r in action_rects), action_rects
        if width >= 360:
            role_bottom = page.locator(".hero .identity span").evaluate("(e)=>e.getBoundingClientRect().bottom+scrollY")
            assert role_bottom <= height, (width,lang,role_bottom)
        if width >= 360:
            assert all(r["bottom"] <= height for r in action_rects), ("CTA or CV below first viewport", width, lang, action_rects)
            assert top_positions[2] <= height * (1.5 if width >= 1000 else 2.5), ("proof path too low", width, lang, top_positions)
        start = geometry(page, "home")
        background = page.locator("body").evaluate("(el) => getComputedStyle(el).backgroundColor")
        cta.focus()
        page.keyboard.press("Enter")
        expect(page).to_have_url(origin + "/#flagship-case")
        assert len(context.pages) == 1
        project = page.locator("#flagship-case")
        expect(project).to_be_in_viewport()
        expect(project).to_have_attribute("tabindex", "-1")
        expect(project).to_be_focused()
        home_contrast = proof_case(page, project.locator(".cdl-proof"), lang)
        anchor = page.locator(".proof-path ol li").nth(0).locator("a")
        expect(anchor).to_have_attribute("href", "#flagship-case")
        assert anchor.get_attribute("target") in (None, "_self")
        assert page.locator(".professional-evidence > details").evaluate("(el) => !el.open")
        home_images = images(page)
        assert home_images >= 2, "Expected public profile and homelab illustrations"
        end = geometry(page, "home after images")
        assert not blocked and not bad_local and not errors, (blocked, bad_local, errors)
        page.goto(origin + "/labs/cyberdailylog/", wait_until="domcontentloaded")
        expect(page.locator("html")).to_have_attribute("lang", lang)
        expect(page.locator("#lab-title")).to_have_text("CyberDailyLog")
        lab_contrast = proof_case(page, page.locator(".cdl-proof"), lang)
        lab_size = geometry(page, "case-study route")
        lab_images = images(page)
        assert not blocked and not bad_local and not errors, (blocked, bad_local, errors)
        assert not context.cookies()
        assert page.evaluate("Object.keys(localStorage)") == ["jimblogic-language"]
        return {"width": width, "height": height, "language": lang, "osColorScheme": scheme,
                "bodyBackground": background, "layouts": [start, end, lab_size],
                "ctaCvPathTopPx": top_positions, "actionRects": action_rects,
                "visibleImages": home_images + lab_images, "minSelectedContrast": round(min(home_contrast,lab_contrast), 2),
                "externalRequests": 0, "localHttpErrors": 0, "pageErrors": 0}
    finally:
        context.close()

def main():
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=ROOT))
    thread = Thread(target=server.serve_forever, daemon=True)
    thread.start()
    results = []
    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch()
            try:
                for width, lang, scheme in product(
                        [320, 360, 390, 768, 1440], ["en", "es", "ca"], ["light", "dark"]):
                    print(f"RUN width={width} lang={lang} osColorScheme={scheme}", flush=True)
                    record = journey(browser, f"http://127.0.0.1:{server.server_port}",
                                     width, lang, scheme)
                    results.append(record)
                    print(json.dumps(record), flush=True)
            finally:
                browser.close()
    finally:
        server.shutdown()
        server.server_close()
        thread.join()
    assert len(results) == 30
    print(json.dumps({"status": "PASS", "journeys": len(results),
                      "layoutChecks": sum(len(r["layouts"]) for r in results),
                      "visibleImageChecks": sum(r["visibleImages"] for r in results),
                      "osPreferences": ["light", "dark"],
                      "limits": "Chromium viewport emulation, not physical-device or accessibility certification; OS preference is not a site theme toggle; external destinations were not opened."}))

if __name__ == "__main__":
    main()
