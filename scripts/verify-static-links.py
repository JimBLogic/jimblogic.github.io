"""Check HTML-declared local routes, assets and fragments in five exported pages.
External URL availability, CSS url(), JavaScript-generated links at runtime,
non-HTML fragments and PDF contents are outside the scope of this check.
"""
from argparse import ArgumentParser
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import urljoin, urlsplit, unquote
import json

ORIGIN = 'https://jimblogic.github.io'
HOST = 'jimblogic.github.io'
ROUTES = ('/', '/certifications/', '/privacy/', '/labs/cyberdailylog/', '/labs/austrian-monitor/')

class Page(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.ids = Counter()
        self.refs = []
        self.feed(path.read_text(encoding='utf-8'))
        self.close()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get('id'):
            self.ids[a['id']] += 1
        keys = ['href','src','poster','action']
        if tag == 'object': keys.append('data')
        for k in keys:
            if a.get(k): self.refs.append((self.getpos()[0], k, a[k]))
        for k in ('srcset','imagesrcset'):
            if a.get(k):
                if 'data:' in a[k]:
                    self.refs.append((self.getpos()[0], 'unsupported-srcset', ''))
                    continue
                for item in a[k].split(','):
                    if item.strip():
                        self.refs.append((self.getpos()[0], k, item.strip().split()[0]))
        if tag == 'meta' and a.get('content') and (a.get('property') or a.get('name')) in {
            'og:url','og:image','og:image:url','og:image:secure_url','twitter:image','twitter:image:src'
        }:
            self.refs.append((self.getpos()[0], 'meta-content', a['content']))
        if tag == 'base': self.refs.append((self.getpos()[0], 'unsupported-base', ''))

    handle_startendtag = handle_starttag

def resolve_local(root, path):
    raw = unquote(path, errors='strict')
    if not raw.startswith('/') or '\\' in raw or '\x00' in raw or '..' in raw.split('/'):
        raise ValueError('invalid local path')
    rel = raw.lstrip('/')
    p = (root/rel).resolve()
    if not p.is_relative_to(root): raise ValueError('local path escapes artifact')
    if raw.endswith('/') or p.is_dir(): p = (p/'index.html').resolve()
    if not p.is_relative_to(root): raise ValueError('local target escapes artifact')
    return p

def audit(root, routes=ROUTES):
    root = root.resolve()
    pages = {}
    counts = Counter()
    failures = []
    def parse(path):
        if path not in pages:
            pages[path] = Page(path)
        return pages[path]
    for route in routes:
        source = resolve_local(root, route)
        if not source.is_file():
            failures.append(f'{route}: missing exported HTML')
            continue
        page = parse(source)
        counts['pages'] += 1
        for name,n in page.ids.items():
            if n>1: failures.append(f'{route}: duplicate id {name!r}')
        counts['ids'] += len(page.ids)
        for line,kind,value in page.refs:
            counts['references'] += 1
            context=f'{route}:{line} {kind}'
            if kind.startswith('unsupported-'):
                failures.append(f'{context}: URL resolution not covered')
                continue
            try:
                u=urlsplit(urljoin(ORIGIN+route,value))
                if u.scheme in ('mailto','tel','data'):
                    counts['non_http'] += 1
                    continue
                if u.scheme not in ('http','https'):
                    failures.append(f'{context}: unsupported URL scheme {u.scheme}')
                    continue
                if u.hostname != HOST:
                    counts['external_not_fetched'] += 1
                    continue
                if u.scheme!='https' or u.netloc!=HOST:
                    failures.append(f'{context}: noncanonical local origin')
                    continue
                target=resolve_local(root,u.path or '/')
                counts['local'] += 1
                if not target.is_file():
                    failures.append(f'{context}: missing {u.path}')
                    continue
                if target.suffix.lower() not in ('.html','.htm'):
                    counts['local_asset'] += 1
                    if u.fragment: counts['non_html_fragment_not_read'] += 1
                    continue
                counts['local_html'] += 1
                if u.fragment:
                    counts['fragment'] += 1
                    fid=unquote(u.fragment,errors='strict')
                    if not parse(target).ids.get(fid):
                        failures.append(f'{context}: missing #fragment {fid!r} in {u.path}')
            except (ValueError,UnicodeError,OSError) as exc:
                failures.append(f'{context}: invalid or unreadable local reference ({type(exc).__name__})')
    return dict(counts), failures

def self_test():
    with TemporaryDirectory(prefix='portfolio-static-link-fixture-') as name:
        root=Path(name)
        (root/'next').mkdir()
        (root/'next'/'index.html').write_text('<h1 id="café">Fixture</h1>',encoding='utf-8')
        (root/'dummy.pdf').write_bytes(b'Not a real PDF')
        page=root/'index.html'
        valid='<p id="top"></p><a href="#top">x</a><a href="/next#caf%C3%A9">x</a><a href="https://jimblogic.github.io/next/#caf%C3%A9">x</a><a href="/dummy.pdf#page=1">x</a><a href="https://example.invalid/x">x</a>'
        page.write_text(valid,encoding='utf-8')
        counts,failures=audit(root,('/', '/next/'))
        assert not failures,failures
        assert counts['fragment']==3 and counts['non_html_fragment_not_read']==1 and counts['external_not_fetched']==1
        for invalid, match in [('<a href="/missing">x</a>','missing /missing'),('<a href="/next/#gone">x</a>','missing #fragment'),('<p id="top"></p>','duplicate id'),('<img src="/%2E%2E/outside.png">','invalid or unreadable'),('<base href="/next/">','URL resolution not covered')]:
            page.write_text(valid+invalid,encoding='utf-8')
            _,failures=audit(root,('/', '/next/'))
            assert any(match in f for f in failures),(match,failures)
    print('PASS: valid local links, 5 negative fixture cases')

def main():
    parser=ArgumentParser(description=__doc__)
    parser.add_argument('--out',type=Path,default=Path('out'))
    parser.add_argument('--self-test',action='store_true')
    args=parser.parse_args()
    if args.self_test: self_test()
    counts,failures=audit(args.out)
    print(json.dumps({'status':'FAIL' if failures else 'PASS','counts':counts,'failures':failures},ensure_ascii=False,indent=2))
    if failures: raise SystemExit(1)

if __name__=='__main__': main()
