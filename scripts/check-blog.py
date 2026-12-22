"""Check the built blog or verify a published post against its generated HTML."""
from pathlib import Path
from xml.etree import ElementTree as ET
import json, re, sys, urllib.request
from urllib.parse import urlparse
base='https://yogeshaihub.in'
def get(path):
    if '--live' in sys.argv:
        with urllib.request.urlopen(base+path,timeout=20) as response:
            return response.read().decode()
    return Path('dist'+path+('index.html' if path.endswith('/') else '')).read_text()
locs=[e.text for e in ET.fromstring(get('/sitemap.xml')).findall('.//{*}loc')]
feed=ET.fromstring(get('/blog/feed.xml')).findall('./channel/item/link')
index=get('/blog/')
assert len(set(locs))==len(locs)
posts=list(Path('posts').glob('*.json'))
assert len(feed)==min(30,len(posts))
for p in posts:
    path='/blog/'+p.stem+'/'
    assert base+path in locs and path in index
    if '--live' in sys.argv and len(sys.argv)>2 and sys.argv[2]!=p.stem:continue
    page=get(path)
    schema=json.loads(re.search(r'ld\+json">(.+?)</script>',page,re.S)[1])
    assert schema['headline']==json.loads(p.read_text())['title'] and schema['url']==base+path
    assert 'href="'+base+path+'"' in page and page.count('<h1>')==1
for e in feed:assert e.text in locs
print('Verified',len(posts),'posts and',len(locs),'sitemap URLs')
