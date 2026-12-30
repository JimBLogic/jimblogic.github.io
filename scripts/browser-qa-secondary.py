"""Secondary portfolio routes: local static browser regression only."""
from functools import partial
from http.server import ThreadingHTTPServer
from itertools import product
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit
import json
import runpy
from playwright.sync_api import sync_playwright, expect

helpers = runpy.run_path(str(Path(__file__).with_name('browser-qa.py')))
ROOT, Handler = helpers['ROOT'], helpers['Handler']
geometry, images = helpers['geometry'], helpers['images']
CERT_TITLE = {'en':'Credentials, without the badge wall.', 'es':'Credenciales, sin un muro de insignias.', 'ca':'Credencials, sense un mur d’insígnies.'}
PRIV_TITLE = {'en':'Privacy & local storage', 'es':'Privacidad y almacenamiento local', 'ca':'Privacitat i emmagatzematge local'}
CLEARED = {'en':'Local portfolio preferences deleted.', 'es':'Preferencias locales del portfolio borradas.', 'ca':'Preferències locals del portfolio esborrades.'}
ARCHIVE = {'en':'Read-only archive', 'es':'Archivo de solo lectura', 'ca':'Arxiu de només lectura'}
SUCCESSOR = {'en':'Open BrangeCycle public beta', 'es':'Abrir la beta pública de BrangeCycle', 'ca':'Obrir la beta pública de BrangeCycle'}

def choose(page, lang):
    page.locator('.languages').get_by_role('button', name=lang.upper(), exact=True).click()
    expect(page.locator('html')).to_have_attribute('lang', lang)
    assert page.evaluate("localStorage.getItem('jimblogic-language')") == lang

def cert(page, origin, lang):
    page.goto(origin+'/certifications/', wait_until='domcontentloaded')
    expect(page.locator('h1')).to_have_text(CERT_TITLE['en'])
    assert page.evaluate("localStorage.getItem('jimblogic-language')") is None
    choose(page, lang)
    expect(page.locator('h1')).to_have_text(CERT_TITLE[lang])
    cards = page.locator('.cert-grid .cert-card')
    expect(cards).to_have_count(37)
    expect(page.locator('.cert-card.featured')).to_have_count(5)
    expect(page.locator('.cert-controls select option')).to_have_count(8)
    expect(page.locator('.cert-provider-links a')).to_have_count(7)
    hrefs = cards.evaluate_all('(items) => items.map(el => el.getAttribute("href"))')
    assert len(set(hrefs)) == 37
    assert hrefs[0] == '/documents/UpgradeHub-Cert.pdf'
    assert len([h for h in hrefs if h.startswith('/documents/')]) == 1
    assert (ROOT/'documents/UpgradeHub-Cert.pdf').is_file()
    for h in hrefs:
        if h.startswith('/'):
            assert h == '/documents/UpgradeHub-Cert.pdf'
        else:
            u = urlsplit(h)
            assert u.scheme == 'https' and u.hostname in ('github.com','www.credly.com','students.mosse-institute.com')
            assert not u.username and not u.password and not u.fragment
    assert cards.evaluate_all('(items) => items.every(el => el.target === "_blank" && el.relList.contains("noopener") && el.relList.contains("noreferrer"))')
    aws = page.locator('.cert-controls select')
    query = page.locator('.cert-controls input[type=search]')
    aws.select_option('AWS')
    expect(cards).to_have_count(3)
    expect(cards.filter(has_text='AWS SimuLearn — Cloud Practitioner (training badge)')).to_have_count(1)
    query.fill('  simulearn  ')
    expect(cards).to_have_count(1)
    aws.select_option('Cisco')
    expect(cards).to_have_count(0)
    expect(page.locator('.cert-empty')).to_be_visible()
    query.fill('')
    aws.select_option('All')
    expect(cards).to_have_count(37)
    return geometry(page,'credentials'), images(page), 37

def privacy(page, origin, lang):
    page.goto(origin+'/privacy/', wait_until='domcontentloaded')
    expect(page.locator('html')).to_have_attribute('lang',lang)
    expect(page.locator('h1')).to_have_text(PRIV_TITLE[lang])
    assert page.evaluate("localStorage.getItem('jimblogic-language')") == lang
    page.evaluate("""() => {
      localStorage.setItem('qa-unrelated-local','retain-local');
      sessionStorage.setItem('qa-unrelated-session','retain-session');
      sessionStorage.setItem('jimblogic-cyberdailylog-snapshot','fictional-test-value');
    }""")
    button = page.locator('.privacy-clear')
    expect(button).to_be_visible()
    button.click()
    expect(page.locator('.privacy-result')).to_have_text(CLEARED[lang])
    assert page.evaluate("""() => [localStorage.getItem('jimblogic-language'),
      sessionStorage.getItem('jimblogic-cyberdailylog-snapshot'),
      localStorage.getItem('qa-unrelated-local'),sessionStorage.getItem('qa-unrelated-session')]""") == [None,None,'retain-local','retain-session']
    assert page.evaluate('document.cookie') == ''
    assert page.locator('a[href="/third-party-notices.txt"]').count() == 1
    result = geometry(page,'privacy'), images(page)
    page.reload(wait_until='domcontentloaded')
    expect(page.locator('html')).to_have_attribute('lang','en')
    expect(page.locator('h1')).to_have_text(PRIV_TITLE['en'])
    assert page.evaluate("localStorage.getItem('jimblogic-language')") is None
    choose(page,lang)
    return result

def archive(page,origin,lang):
    page.goto(origin+'/labs/austrian-monitor/',wait_until='domcontentloaded')
    expect(page.locator('html')).to_have_attribute('lang',lang)
    expect(page.locator('#lab-title')).to_have_text('Austrian Business Cycle Monitor')
    expect(page.locator('.lab-status-line')).to_have_text(ARCHIVE[lang])
    expect(page.locator('.lab-live-launch')).to_have_attribute('href','https://austrian-business-cycle-monitor.jimblogic.chatgpt.site')
    successor = page.get_by_role('link', name=SUCCESSOR[lang],exact=True)
    expect(successor).to_have_attribute('href','https://brangecycle.jimblogic.chatgpt.site/')
    expect(successor).to_be_visible()
    assert successor.get_attribute('target') == '_blank'
    assert successor.get_attribute('rel') == 'noopener noreferrer'
    expect(page.locator('.lab-access-card')).to_contain_text(ARCHIVE[lang])
    assert page.locator('.cdl-proof').count() == 0
    return geometry(page,'archive'), images(page)

def main():
    server = ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=ROOT))
    thread = Thread(target=server.serve_forever,daemon=True)
    thread.start()
    origin = f'http://127.0.0.1:{server.server_port}'
    results = []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            try:
                for width,lang in product([320,360,768,1440],['en','es','ca']):
                    print(f'RUN secondary width={width} lang={lang}',flush=True)
                    context = browser.new_context(viewport={'width':width,'height':900 if width>768 else 740},reduced_motion='reduce',service_workers='block')
                    blocked, errors, bad = [],[],[]
                    def route(r):
                        u=urlsplit(r.request.url)
                        if f'{u.scheme}://{u.netloc}'==origin: r.continue_()
                        else: blocked.append(u.hostname or u.scheme); r.abort()
                    context.route('**/*',route)
                    page=context.new_page()
                    page.on('pageerror',lambda _:errors.append('pageerror'))
                    page.on('response',lambda r:bad.append(r.status) if r.url.startswith(origin+'/') and r.status>=400 else None)
                    try:
                        c,ci,links=cert(page,origin,lang)
                        p,pi=privacy(page,origin,lang)
                        a,ai=archive(page,origin,lang)
                        assert len(context.pages)==1
                        assert not blocked and not errors and not bad,(blocked,errors,bad)
                        row={'width':width,'language':lang,'layouts':[c,p,a],'visibleImages':ci+pi+ai,'credentialHrefChecks':links,'externalRequests':0,'pageErrors':0,'localHttpErrors':0}
                        results.append(row); print(json.dumps(row),flush=True)
                    finally:
                        context.close()
            finally:
                browser.close()
    finally:
        server.shutdown(); server.server_close(); thread.join()
    assert len(results)==12
    print(json.dumps({'status':'PASS','contexts':12,'routeChecks':36,'credentialHrefChecks':sum(r['credentialHrefChecks'] for r in results),'visibleImageChecks':sum(r['visibleImages'] for r in results),'limits':'Static local Chromium; external hrefs inspected, not opened; no hosting-cookie assertions.'}))

if __name__=='__main__': main()
