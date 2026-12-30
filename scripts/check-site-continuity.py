"""Dependency-free parity check for Story Lab's primary navigation and stylesheet."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
ORDER = [('story', 'Story'), ('make-your-project', 'For filmmakers'), ('sound', 'Music'), ('decks', 'Decks'), ('source-trace', 'Research')]

class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.primary = 0; self.inside = False; self.styles = []; self.links = []; self.ids = set(); self.current = None
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get('id'): self.ids.add(attrs['id'])
        if tag == 'link' and attrs.get('rel') == 'stylesheet': self.styles.append(attrs['href'])
        if tag == 'nav' and attrs.get('aria-label') == 'Primary':
            self.primary += 1; self.inside = True
            assert 'lab-primary-nav' in attrs.get('class','').split()
        if self.inside and tag == 'a': self.current = [attrs['href'], '']
    def handle_data(self, data):
        if self.current is not None: self.current[1] += data
    def handle_endtag(self, tag):
        if tag == 'a' and self.current is not None: self.links.append(self.current); self.current = None
        if tag == 'nav': self.inside = False

def load(path):
    p=Page(); p.feed(path.read_text(encoding='utf-8')); return p

home=load(ROOT/'index.html')
assert len(home.styles) == 1 and "?v=" in home.styles[0]
revision = urlsplit(home.styles[0]).query
assert revision.startswith("v=") and revision[2:].isdigit()
assert all(name in home.ids for name, _ in ORDER)
for path in sorted(ROOT.rglob('*.html')):
    if any(part.startswith('.') for part in path.relative_to(ROOT).parts): continue
    page=load(path)
    assert page.primary == 1, (path, page.primary)
    assert len(page.styles) == 1 and urlsplit(page.styles[0]).query == revision and 'story-lab.css' in page.styles[0], (path,page.styles)
    assert [(urlsplit(href).fragment, label.strip()) for href,label in page.links] == ORDER, (path,page.links)
    if path.parent.name == '_layouts':
        assert all(href.startswith("{{ '/' | relative_url }}#") for href,_ in page.links), path
    else:
        for href,_ in page.links:
            prefix=href.split('#',1)[0]
            target=(path.parent/prefix).resolve() if prefix else path.parent.resolve()
            assert target == ROOT, (path,href)
    print('PASS', path.relative_to(ROOT))

# Static route/index metadata checks for both authored HTML and Jekyll readers.
# This checks source contracts, not remote HTTP responses or Jekyll rendering.
from urllib.parse import unquote
import re
import xml.etree.ElementTree as ET

ORIGIN = 'https://mreazy.loptrlab.com'
META = ('description','og:title','og:description','og:url','og:image','twitter:card',
        'twitter:title','twitter:description','twitter:image')

class Route(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs, self.ids, self.meta = [], set(), {}
        self.canonical = None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get('id'): self.ids.add(a['id'])
        if tag == 'meta': self.meta[a.get('name', a.get('property'))] = a.get('content')
        if tag == 'link' and a.get('rel') == 'canonical': self.canonical = a.get('href')
        for k in ('href','src','poster'):
            if a.get(k): self.refs.append(a[k])

def route_file(path):
    if path.is_dir():
        index = path / 'index.html'
        return index if index.is_file() else path / 'README.md'
    if path.suffix == '.html' and not path.is_file():
        return path.with_suffix('.md')
    return path

def markdown_ids(path):
    raw = path.read_text(encoding='utf-8')
    ids = set(re.findall(r'\bid=["\']([^"\']+)["\']',raw))
    for heading in re.findall(r'^#{1,6}\s+(.+)$',raw,re.M):
        ids.add(re.sub(r'[^\w-]','',re.sub(r'\s+','-',heading.lower())))
    return ids

route_pages = {}
for path in sorted(ROOT.rglob('*.html')):
    if any(part.startswith('.') or part.startswith('_') for part in path.relative_to(ROOT).parts): continue
    page=Route();page.feed(path.read_text(encoding='utf-8'));route_pages[path.resolve()]=page

index_urls=set()
for path,page in route_pages.items():
    if 'noindex' in (page.meta.get('robots') or '').lower(): continue
    expected=ORIGIN + ('/' if path==ROOT/'index.html' else '/'+path.relative_to(ROOT).as_posix())
    assert page.canonical==expected and page.meta.get('og:url')==expected, (path,'canonical or OG URL')
    assert all(page.meta.get(name) for name in META), (path,'missing metadata')
    index_urls.add(expected)
    for name in ('og:image','twitter:image'):
        image=urlsplit(page.meta[name])
        assert image.scheme=='https' and image.netloc==urlsplit(ORIGIN).netloc, (path,name)
        assert (ROOT/unquote(image.path.lstrip('/'))).is_file(), (path,name,'missing asset')

for path,page in route_pages.items():
    for ref in page.refs:
        u=urlsplit(ref)
        if u.scheme and (u.scheme!='https' or u.netloc!=urlsplit(ORIGIN).netloc): continue
        if u.netloc and u.netloc!=urlsplit(ORIGIN).netloc: continue
        if not u.path: target=path
        elif u.path.startswith('/'): target=ROOT/unquote(u.path.lstrip('/'))
        else: target=path.parent/unquote(u.path)
        target=route_file(target.resolve())
        assert target.is_file(), (path,'broken local route or asset',ref)
        if u.fragment and target in route_pages:
            assert unquote(u.fragment) in route_pages[target].ids,(path,'missing fragment',ref)
        elif u.fragment and target.suffix=='.md':
            assert unquote(u.fragment) in markdown_ids(target),(path,'missing Markdown fragment',ref)

sitemap=ET.parse(ROOT/'sitemap.xml')
locs=[e.text for e in sitemap.findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
assert len(locs)==len(set(locs)), 'duplicate sitemap URLs'
assert index_urls <= set(locs), ('missing indexable authored routes',index_urls-set(locs))
for url in locs:
    u=urlsplit(url)
    assert u.scheme=='https' and u.netloc==urlsplit(ORIGIN).netloc and not u.fragment and not u.query,url
    target=route_file((ROOT/unquote(u.path.lstrip('/'))).resolve())
    assert target.is_file(), ('sitemap target missing',url)
    if target in route_pages:
        assert 'noindex' not in (route_pages[target].meta.get('robots') or '').lower(), ('noindex in sitemap',url)
assert 'Sitemap: '+ORIGIN+'/sitemap.xml' in (ROOT/'robots.txt').read_text()
home_refs=set(route_pages[ROOT/'index.html'].refs)
assert {'GERRYLAND-PLAY.html#guest-mode','GERRYLAND-PLAY.html#original-game','GERRYLAND-CASES.html#dispatch','GERRYLAND-NYE.html#birthday-bash','GERRYLAND-PHUCK-PITCH.html','GERRYLAND-PITCH.html','jupiter-lenormand.html','g-eazy-solo-oracle.html','gemini-shadow-oracle.html'} <= home_refs
print('PASS authored routes, local assets/fragments, metadata, sitemap and audience entry points')

# Equipment PNGs can exist at valid URLs yet fail to decode when corrupt.
# Check the PNG signature, complete chunks, CRCs and terminator without new dependencies.
import struct
import zlib

for path in sorted((ROOT / 'assets/gerryland/equipment').glob('*.png')):
    data = path.read_bytes()
    assert data.startswith(b'\x89PNG\r\n\x1a\n'), (path, 'invalid PNG signature')
    pos = 8
    ended = False
    while pos < len(data):
        assert pos + 12 <= len(data), (path, 'truncated PNG chunk')
        length, kind = struct.unpack_from('>I4s', data, pos)
        end = pos + 12 + length
        assert end <= len(data), (path, 'truncated PNG chunk data', kind)
        expected, = struct.unpack_from('>I', data, end - 4)
        assert zlib.crc32(data[pos+4:end-4]) == expected, (path, 'bad PNG chunk CRC', kind)
        pos = end
        if kind == b'IEND':
            assert length == 0 and pos == len(data), (path, 'invalid PNG terminator')
            ended = True
            break
    assert ended, (path, 'missing PNG terminator')
    print('PASS equipment PNG integrity', path.name)
