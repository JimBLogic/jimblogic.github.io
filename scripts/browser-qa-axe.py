"""Report-only axe-core rule audit of a trusted local static artifact."""
import base64, hashlib, io, json, tarfile, urllib.request
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from itertools import product
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

ROOT=Path('out').resolve()
AXE_URL='https://registry.npmjs.org/axe-core/-/axe-core-4.11.0.tgz'
AXE_TAR_SRI='sha512-ilYanEU8vxxBexpJd8cWM4ElSQq4QctCLKih0TSfjIfCQTeyH/6zVrmIJfLPrKTKJRbiG+cfnZbQIjAlJmF1jQ=='
AXE_JS_SHA='e9e5863c33a874f09bc01acd9234b7e3c871479f5eef8802fa582544465e6d01'
ROUTES=['/','/certifications/','/privacy/','/labs/cyberdailylog/','/labs/austrian-monitor/']
assert all((ROOT / route.strip('/') / 'index.html').is_file() for route in ROUTES)

class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*_): pass

def verified_axe(directory):
    # Fetch only the exact pinned public package; never execute install hooks or
    # extract archive paths. Verify both whole tarball and selected JS bytes.
    with urllib.request.urlopen(AXE_URL,timeout=40) as response:
        assert response.geturl()==AXE_URL
        raw=response.read(12*1024*1024+1)
    assert len(raw)<=12*1024*1024
    sri='sha512-'+base64.b64encode(hashlib.sha512(raw).digest()).decode()
    assert sri==AXE_TAR_SRI
    with tarfile.open(fileobj=io.BytesIO(raw)) as archive:
        member=archive.getmember('package/axe.min.js')
        assert member.isfile() and member.size==559816
        js=archive.extractfile(member).read()
    assert hashlib.sha256(js).hexdigest()==AXE_JS_SHA
    path=Path(directory)/'axe.min.js'
    path.write_bytes(js)
    print(json.dumps({'axeVersion':'4.11.0','tarballIntegrity':sri,'scriptSha256':AXE_JS_SHA}),flush=True)
    return path

def scan(page,route,w,lang,mode,results):
    r=page.evaluate('async () => await window.axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa","best-practice"]}})')
    assert r['testEngine']['version']=='4.11.0'
    def summarize(items):
        return [{'id':x['id'],'impact':x.get('impact'),'nodes':len(x['nodes']),'sampleTargets':[n['target'] for n in x['nodes'][:8]]} for x in items]
    row={'route':route,'viewport':w,'language':lang,'mode':mode,'passes':len(r['passes']),'inapplicable':len(r['inapplicable']),'violations':summarize(r['violations']),'incomplete':summarize(r['incomplete'])}
    results.append(row); print(json.dumps(row),flush=True)

def main():
    with TemporaryDirectory(prefix='portfolio-pinned-axe-') as tmp:
        axe=verified_axe(tmp)
        server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=ROOT)); thread=Thread(target=server.serve_forever,daemon=True); thread.start(); origin=f'http://127.0.0.1:{server.server_port}'; results=[]
        try:
            with sync_playwright() as pw:
                browser=pw.chromium.launch()
                try:
                    for route,w,lang in product(ROUTES,[320,1440],['en','es','ca']):
                        ctx=browser.new_context(viewport={'width':w,'height':740 if w==320 else 900},reduced_motion='reduce',service_workers='block'); blocked=[]; errors=[]
                        def intercept(req):
                            u=urlsplit(req.request.url)
                            if f'{u.scheme}://{u.netloc}'!=origin: blocked.append(u.hostname or u.scheme); req.abort()
                            else: req.continue_()
                        ctx.route('**/*',intercept); ctx.add_init_script(path=str(axe)); page=ctx.new_page(); page.on('pageerror',lambda _: errors.append('pageerror')); page.set_default_timeout(10000)
                        try:
                            page.goto(origin+route,wait_until='domcontentloaded'); menu=page.locator('.menu-toggle'); menu_open=menu.count()>0 and menu.is_visible()
                            if menu_open: menu.click()
                            page.locator('.languages').get_by_role('button',name=lang.upper(),exact=True).click(); expect(page.locator('html')).to_have_attribute('lang',lang)
                            if menu_open and menu.get_attribute('aria-expanded')=='true': menu.click()
                            page.wait_for_load_state('load'); page.evaluate('async () => {await document.fonts.ready; return true;}')
                            scan(page,route,w,lang,'simple',results)
                            if route in ['/','/labs/cyberdailylog/'] and lang=='en':
                                page.locator('.cdl-proof summary').first.press('Enter'); assert page.locator('.cdl-proof details').first.evaluate('(d)=>d.open'); scan(page,route,w,lang,'advanced',results)
                            assert not blocked and not errors,(route,w,lang,blocked,errors)
                        finally:ctx.close()
                finally:browser.close()
        finally:server.shutdown(); server.server_close(); thread.join()
    assert len(results)==34
    print(json.dumps({'status':'AUDIT_COMPLETE','scans':len(results),'violation_rule_occurrences':sum(len(r['violations']) for r in results),'violation_node_occurrences':sum(x['nodes'] for r in results for x in r['violations']),'incomplete_rule_occurrences':sum(len(r['incomplete']) for r in results),'incomplete_node_occurrences':sum(x['nodes'] for r in results for x in r['incomplete']),'limits':'Automated local Chromium rule checks only; repeats across locales/viewports, not unique defects or full accessibility certification.'}))

if __name__=='__main__': main()
