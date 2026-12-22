import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import assert from 'node:assert/strict'

const home = 'https://yogeshaihub.in/'
const urls = [...readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
const titles = new Set()
const descriptions = new Set()
assert(urls.includes(home))
for (const url of urls) {
  assert(url.startsWith(home) && url.endsWith('/'))
  const path = new URL(url).pathname
  const file = 'dist'+path+'index.html'
  const html = readFileSync(file,'utf8')
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1]
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1]
  assert(title && description && !titles.has(title) && !descriptions.has(description),file)
  titles.add(title)
  descriptions.add(description)
  assert(html.includes('rel="canonical" href="'+url+'"') && !/noindex/i.test(html),file)
  assert.equal(html.match(/<h1\b/g)?.length,1,file)
  for (const [,href] of html.matchAll(/href="(\/[^"#?]*)/g)) {
    assert(existsSync('dist'+href),file+' broken link '+href)
  }
  const tags=[]
  const add=(key,value)=>{
    if (!html.includes('property="og:'+key+'"')) tags.push('<meta property="og:'+key+'" content="'+value+'">')
  }
  add('site_name','Yogesh AI Hub')
  add('title',title)
  add('description',description)
  add('url',url)
  add('type',path.startsWith('/guides/') || /^\/blog\/.+/.test(path)?'article':'website')
  add('image',home+'yogeshpatel/yogesh-patel.jpg')
  add('image:alt','Yogesh Patel')
  if(url===home) tags.push('<script type="application/ld+json">'+JSON.stringify({
    '@context':'https://schema.org','@type':'WebSite','@id':home+'#website',
    name:'Yogesh AI Hub',url:home,publisher:{'@id':home+'#organization'}
  })+'</script>')
  const result=html.replace('</head>',()=>tags.join('\n')+'\n</head>')
  for (const [,json] of result.matchAll(/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(json)
  writeFileSync(file,result)
}
console.log('Verified SEO metadata for',urls.length,'pages')
