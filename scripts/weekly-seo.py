"""Repair only known public routes. Check the actual deployed site separately."""
import re
import sys
import subprocess
from pathlib import Path
import xml.etree.ElementTree as ET

BASE = 'https://yogeshaihub.in'
ROUTES = ['/', '/ai-coaching-surat/', '/software-development-surat/',
          '/guides/ai-enquiry-reply/', '/yogeshpatel/']


def ensure(condition, message):
    if not condition:
        raise ValueError(message)


def restore_metadata(page, source):
    # Recover accidentally removed tags only if visible page content has not changed.
    parts = source.split('</head>')
    ensure(len(parts) == 2, f'Review header on {page}')
    patterns = [r'<title\b[^>]*>.*?</title>',
                r"""<meta\b[^>]*\bname=["']description["'][^>]*>""",
                r"""<script\b[^>]*type=["']application/ld\+json["'][^>]*>.*?</script>"""]
    missing = [p for p in patterns if not re.search(p, parts[0], re.I | re.S)]
    if not missing:
        return source
    history = subprocess.check_output(['git', 'log', '-n', '8', '--format=%H', '--', str(page)], text=True)
    for revision in history.splitlines():
        previous = subprocess.check_output(['git', 'show', f'{revision}:{page}'], text=True)
        head, _, body = previous.partition('</head>')
        if body.strip() != parts[1].strip():
            continue
        for pattern in missing.copy():
            matches = re.findall(pattern, head, re.I | re.S)
            if len(matches) == 1:
                source = source.replace('</head>', matches[0]+'\n</head>')
                missing.remove(pattern)
                print('Restored matching metadata from history', page)
        if not missing:
            break
    ensure(not missing, f'No matching metadata in recent history for {page}')
    return source


def repair():
    sitemap = Path('public/sitemap.xml')
    robots = Path('public/robots.txt')
    xml = sitemap.read_text()
    txt = robots.read_text()
    for route in ROUTES:
        page = Path('index.html' if route == '/' else 'public'+route+'index.html')
        source = page.read_text()
        url = BASE + route
        ensure('noindex' not in source.lower(), f'Review indexing intent for {route}')
        original = source
        source = restore_metadata(page, source)
        for target in ROUTES + ['/blog/']:
            for alias in ('https://www.yogeshaihub.in', 'http://www.yogeshaihub.in', 'http://yogeshaihub.in'):
                source = source.replace(f'href="{alias}{target}"', f'href="{BASE}{target}"')
        tag = f'<link rel="canonical" href="{url}">'
        if tag not in source:
            ensure('canonical' not in source.lower() and source.count('</head>') == 1,
                   f'Review conflicting canonical on {route}')
            source = source.replace('</head>', tag+'\n</head>')
            print('Restored canonical', route)
        if source != original:
            page.write_text(source)
        if url not in [n.text for n in ET.fromstring(xml).findall('.//{*}loc')]:
            ensure(xml.count('</urlset>') == 1, 'Check sitemap structure')
            xml = xml.replace('</urlset>', f'  <url><loc>{url}</loc></url>\n</urlset>')
            print('Restored sitemap entry', route)
    if BASE+'/sitemap.xml' not in txt.splitlines() and not re.search(
            r'(?im)^\s*sitemap:\s*https://yogeshaihub\.in/sitemap\.xml\s*$', txt):
        robots.write_text(txt.rstrip()+'\n\nSitemap: '+BASE+'/sitemap.xml\n')
        print('Restored sitemap directive')
    if xml != sitemap.read_text():
        sitemap.write_text(xml)


def fetch(url, headers=False):
    args = ['curl', '-fsS', '--max-time', '25', '--retry', '2']
    if headers:
        args.append('-I')
    return subprocess.check_output(args+[url], text=True)


def audit():
    local = ET.parse('dist/sitemap.xml')
    remote = ET.fromstring(fetch(BASE+'/sitemap.xml'))
    urls = [n.text for n in remote.findall('.//{*}loc')]
    ensure(set(urls) == {n.text for n in local.findall('.//{*}loc')} and
           len(urls) == len(set(urls)), 'Live sitemap differs from build')
    ensure('Sitemap: '+BASE+'/sitemap.xml' in fetch(BASE+'/robots.txt'), 'Missing sitemap directive')
    for url in urls:
        ensure(re.fullmatch(r'https://yogeshaihub\.in/[a-z0-9/-]*',url), 'Unexpected URL')
        page = fetch(url)
        ensure('rel="canonical" href="'+url+'"' in page and 'noindex' not in page.lower(),url)
        ensure(page.count('<h1') == 1 and '<title>' in page and 'name="description"' in page,url)
        headers = fetch(url.replace('https://','https://www.'), True)
        ensure(' 301' in headers.splitlines()[0] and 'location: '+url in headers.lower().splitlines(),url)
        print('PASS',url)
    print('Live pages verified:',len(urls))


if __name__ == '__main__':
    {'repair': repair, 'audit': audit}[sys.argv[1]]()
