import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const root='https://yogeshaihub.in', services={ai:['AI Coach in Surat','/ai-coaching-surat/'],software:['Software Developer in Surat','/software-development-surat/']}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const posts=readdirSync('posts').filter(f=>f.endsWith('.json')).map(f=>{
 const p=JSON.parse(read('posts/'+f,'utf8')), slug=f.slice(0,-5)
 assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)&&Object.hasOwn(services,p.topic),f)
 assert(/^\d{4}-\d\d-\d\d$/.test(p.date)&&new Date(p.date).toISOString().startsWith(p.date)&&p.date<=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format(new Date()),f)
 assert(p.sections.length>=3&&p.sections.every(s=>Array.isArray(s)&&s.length>=2)&&[p.title,p.summary,...p.sections.flat()].every(s=>typeof s==='string'&&s.trim()),f)
 return {...p,path:'/blog/'+slug+'/'}
}).sort((a,b)=>b.date.localeCompare(a.date))
for(const field of ['title','sections'])assert(new Set(posts.map(p=>JSON.stringify(p[field]))).size===posts.length,'Duplicate '+field)
const urls=[]
const page=(path,title,summary,body,data)=>{
 mkdirSync('dist'+path,{recursive:true})
 urls.push(root+path)
 write('dist'+path+'index.html',`<!doctype html><html lang="gu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Yogesh AI Hub</title><meta name="description" content="${esc(summary)}">
<link rel="canonical" href="${root+path}"><link rel="stylesheet" href="/surat.css"><link rel="alternate" type="application/rss+xml" href="/blog/feed.xml">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(summary)}"><meta property="og:url" content="${root+path}">
<style>main{max-width:780px}h1,h2,h3{letter-spacing:0;line-height:1.45}h1{font-size:clamp(31px,4.3vw,50px);max-width:none}h2{font-size:clamp(23px,3vw,30px)}p{line-height:1.95;font-size:19px}section{padding:26px 0}h2 a{text-decoration:none;color:#20211f}h2 a:hover{text-decoration:underline}time{color:#64635d}</style>
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org',url:root+path,inLanguage:'gu',...data}).replaceAll('<','\\u003c')}</script>
</head><body><header><a class="brand" href="/">Yogesh AI Hub</a><a href="/blog/">બધા લેખો</a></header><main>${body}</main><footer><a href="/ai-coaching-surat/">AI Coach in Surat</a><a href="/software-development-surat/">Software Developer in Surat</a><a href="/blog/feed.xml">RSS</a></footer></body></html>`)
}
const card=p=>`<section><small>${services[p.topic][0]} · <time>${p.date}</time></small><h2><a href="${p.path}">${esc(p.title)}</a></h2><p>${esc(p.summary)}</p><a href="${p.path}">લેખ વાંચો →</a></section>`
for(const p of posts){
 const [label,href]=services[p.topic]
 const body=p.sections.map(([heading,...pars])=>`<section><h2>${esc(heading)}</h2>${pars.map(s=>'<p>'+esc(s)+'</p>').join('')}</section>`).join('')
 page(p.path,p.title,p.summary,`<section><a href="${href}">${label}</a><h1>${esc(p.title)}</h1><small>Yogesh AI Hub · <time>${p.date}</time></small><p>${esc(p.summary)}</p></section>${body}<section><a class="cta" href="${href}">${p.topic==='ai'?'યોગેશ પટેલ સાથે AI શીખો':'તમારા સોફ્ટવેર વિશે વાત કરો'} →</a></section>`,{'@type':'BlogPosting',headline:p.title,description:p.summary,datePublished:p.date,author:{'@type':'Organization',name:'Yogesh AI Hub',url:root+'/'},mainEntityOfPage:root+p.path})
}
page('/blog/','AI અને સોફ્ટવેર બ્લોગ','સુરતના વ્યવસાય માટે ગુજરાતી માર્ગદર્શિકા. AI વડે વેચાણના આંકડા કેવી રીતે ચકાસવા અને CRMમાં ડુપ્લિકેટ લીડ કેવી રીતે શોધવી તે ઉદાહરણ સાથે શીખો.','<section><h1>AI અને સોફ્ટવેર બ્લોગ</h1><p>સુરતના વ્યવસાય માટે કામનાં ઉદાહરણો અને જાતે કરી શકાય તેવી કસોટીઓ.</p></section>'+posts.map(card).join(''),{'@type':'Blog',name:'Yogesh AI Hub Blog'})
write('dist/blog/feed.xml',`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Yogesh AI Hub</title><link>${root}/blog/</link><description>AI અને સોફ્ટવેર</description>${posts.slice(0,30).map(p=>`<item><title>${esc(p.title)}</title><link>${root+p.path}</link><guid>${root+p.path}</guid><description>${esc(p.summary)}</description></item>`).join('')}</channel></rss>`)
write('dist/sitemap.xml',read('public/sitemap.xml','utf8').replace('</urlset>',urls.map(u=>'  <url><loc>'+u+'</loc></url>').join('\n')+'\n</urlset>'))
for(const [topic,[,path]] of Object.entries(services)){
 const f='dist'+path+'index.html'
 write(f,read(f,'utf8').replace('</main>', '<section lang="gu"><h2>ગુજરાતી લેખો</h2>'+posts.filter(p=>p.topic===topic).slice(0,3).map(p=>'<p><a href="'+p.path+'">'+esc(p.title)+'</a></p>').join('')+'<a href="/blog/">બધા લેખો →</a></section></main>'))
}
