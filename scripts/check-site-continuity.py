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
