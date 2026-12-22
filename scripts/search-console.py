"""Private weekly Search Console report. Never print search data in CI."""
from datetime import datetime, timedelta
import json
import os
import time
import subprocess
from urllib.request import Request, urlopen
from urllib.parse import quote
from urllib.error import HTTPError
from zoneinfo import ZoneInfo
from xml.etree import ElementTree as ET

SITE = 'https://yogeshaihub.in/'
PROJECT = 'yogeshaihub-seo-1210126412'
API = 'https://www.googleapis.com/webmasters/v3/sites/' + quote(SITE, safe='')
INSPECT = 'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect'
LOG = 'https://logging.googleapis.com/v2/entries:write'
SITEMAP = SITE+'sitemap.xml'
KEYWORDS = ['ai coach in surat', 'software developer in surat']
today = datetime.now(ZoneInfo('America/Los_Angeles')).date()


def call(url, data=None, method=None):
    request = Request(url, json.dumps(data).encode() if data else None, method=method,
                      headers={'Authorization': 'Bearer '+os.environ['GSC_TOKEN'],
                               'Content-Type': 'application/json'})
    for attempt in range(4):
        try:
            with urlopen(request, timeout=45) as response:
                return json.loads(response.read() or '{}')
        except HTTPError as error:
            if error.code not in (429, 500, 502, 503, 504) or attempt == 3:
                raise RuntimeError(f'Google API returned {error.code} for {url.split("/")[2]}') from None
            time.sleep(3**attempt)


def analytics(start, end, dimensions, filters=()):
    query = dict(startDate=str(start), endDate=str(end), type='web', dataState='final',
                 dimensions=dimensions, rowLimit=100)
    if filters:
        query['dimensionFilterGroups'] = [{'filters': list(filters)}]
    return call(API+'/searchAnalytics/query', query).get('rows', [])


def period(end):
    start = end-timedelta(days=6)
    india = dict(dimension='country', operator='equals', expression='ind')
    def rows(dimensions, *filters):
        return analytics(start, end, dimensions, filters)
    return dict(start=str(start), end=str(end), overall=rows([]), india=rows([], india),
                pages=rows(['page'], india), devices=rows(['device'], india),
                topQueries=rows(['query'], india)[:20],
                keywords={k: rows([], india, dict(dimension='query', operator='equals',
                                                  expression=k)) for k in KEYWORDS})


def log(payload):
    call(LOG, dict(logName='projects/'+PROJECT+'/logs/weekly-seo',
                   resource={'type':'global','labels':{'project_id':PROJECT}},
                   entries=[{'jsonPayload': payload}]))


def main():
    prop = call(API)
    assert prop['siteUrl'] == SITE
    maps = call(API+'/sitemaps').get('sitemap', [])
    info = next((item for item in maps if item['path']==SITEMAP), None)
    xml = subprocess.check_output(['curl','-fsS','--max-time','30','--retry','2',SITEMAP])
    urls = [node.text for node in ET.fromstring(xml).findall('.//{*}loc')]
    assert urls and all(url.startswith(SITE) for url in urls)
    resubmit = not info or (not info.get('isPending') and int(info.get('errors',0)) > 0)
    if resubmit:
        call(API+'/sitemaps/'+quote(SITEMAP, safe=''), method='PUT')
    print('Google property and sitemap checked')
    dates = analytics(today-timedelta(days=20), today, ['date'])
    end = today-timedelta(days=4)
    current, prior = period(end), period(end-timedelta(days=7))
    print('Compared two seven-day windows')
    pages = []
    for url in urls[:1900]:
        result = call(INSPECT, dict(inspectionUrl=url,siteUrl=SITE,languageCode='en-US'))['inspectionResult']
        status = result.get('indexStatusResult',{})
        pages.append(dict(url=url, index={k:status.get(k) for k in (
            'verdict','coverageState','robotsTxtState','indexingState','lastCrawlTime',
            'pageFetchState','googleCanonical','userCanonical')},
            richResults=result.get('richResultsResult',{}).get('verdict')))
        time.sleep(.15)
    for offset in range(0,len(pages),100):
        log(dict(kind='pages', checked=pages[offset:offset+100]))
    problems = [p['url'] for p in pages if p['index']['verdict']!='PASS']
    log(dict(kind='weekly',current=current,previous=prior,
             latestReportedDay=max((d['keys'][0] for d in dates),default='No data'),
             sitemap=info or {},resubmitted=resubmit, inspected=len(pages),
             attention=problems[:100],remaining=len(urls)-len(pages)))
    print('Private audit saved. Inspected pages:',len(pages))
    if len(urls)>len(pages):
        raise RuntimeError('Inspection capacity exceeded')


if __name__ == '__main__':
    main()

