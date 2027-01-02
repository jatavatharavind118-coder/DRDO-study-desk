import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {JSDOM} from 'jsdom';
const project=new URL('../../DRDO-Preparation-Website/',import.meta.url),dist=new URL('dist/',project);
const manifest=JSON.parse(await readFile(new URL('public-study-manifest.json',project),'utf8'));
const config=JSON.parse(await readFile(new URL('vercel.json',project),'utf8'));
const profile=JSON.parse(await readFile(new URL('public-study-profile.json',project),'utf8'));
const resolve=p=>p==='/'?'index.html':config.rewrites.find(r=>r.source===p)?.destination.slice(1)||p.slice(1);
const sitemap=await readFile(new URL('sitemap.xml',dist),'utf8');
const titles=new Set(),descriptions=new Set();let subjects=0;
assert.equal(manifest.pages.length,50);
for(const page of manifest.pages){
 const source=await readFile(new URL(page.file,dist),'utf8');
 const dom=new JSDOM(source,{url:manifest.origin+page.path}),d=dom.window.document;
 assert.equal(d.querySelectorAll('h1').length,1,page.path);
 assert.ok(d.querySelector('main h1').textContent.trim());
 assert.equal(d.querySelector('link[rel=canonical]').href,manifest.origin+page.path);
 assert.equal(d.querySelector('meta[property="og:url"]').content,manifest.origin+page.path);
 assert.ok(!titles.has(d.title),'Duplicate title '+page.path);titles.add(d.title);
 const description=d.querySelector('meta[name=description]').content;assert.ok(!descriptions.has(description));descriptions.add(description);
 assert.equal(d.querySelector('meta[name=robots]').content,'index,follow');
 assert.equal(d.querySelector('meta[name=keywords]'),null);
 assert.equal(d.querySelector('script[src]'),null,'Public preview must not require auth or curriculum JS');
 assert.equal(config.rewrites.find(r=>r.source===page.path)?.destination,'/'+page.file);
 assert.equal(config.redirects.find(r=>r.source===page.path+'/')?.destination,page.path);
 assert.ok(sitemap.includes('<loc>'+manifest.origin+page.path+'</loc>'));
 const graph=JSON.parse(d.querySelector('script[type="application/ld+json"]').textContent)['@graph'];
 assert.equal(graph[0].url,manifest.origin+page.path);
 assert.equal(graph[1].itemListElement.at(-1).item,manifest.origin+page.path);
 if(page.path.split('/').length===4){subjects++;assert.equal(d.querySelectorAll('.study-lesson').length,2);assert.ok(d.querySelector('.study-article').textContent.length>900);assert.ok(d.querySelectorAll('.study-topics li').length>=2);assert.ok(d.querySelector('#next'));}
 for(const a of d.querySelectorAll('a[href^="/"]')){const url=new URL(a.href);await assert.doesNotReject(readFile(new URL(resolve(url.pathname),dist)),page.path+' broken link '+a.href);if(url.pathname===page.path&&url.hash)assert.ok(d.getElementById(decodeURIComponent(url.hash.slice(1))));}
 for(const asset of d.querySelectorAll('link[rel=stylesheet],img'))await assert.doesNotReject(readFile(new URL((asset.getAttribute('href')||asset.getAttribute('src')).slice(1),dist)));
 if(profile.credit)assert.ok(d.querySelector('.study-credit').textContent.includes(profile.credit));
 assert.doesNotMatch(d.querySelector('main').textContent,/guaranteed rank|India.s No. ?1/i);
 dom.window.close();
}
assert.equal(subjects,46);
const home=new JSDOM(await readFile(new URL('index.html',dist),'utf8'));
assert.equal(home.window.document.querySelector('#public-study-intro blockquote').textContent,'“Your future is built by the effort you put in today.”');
assert.equal(home.window.document.querySelectorAll('meta[name="google-site-verification"]').length,2);
assert.equal(home.window.document.querySelector('link[rel=canonical]').href,manifest.origin+'/');
assert.equal(home.window.document.querySelectorAll('#main').length,1);
home.window.close();
console.log('PASS 50 public study pages: unique metadata, canonical/OG URLs, structured breadcrumbs, 46 subject previews, clean routes, sitemap, internal links/assets, no auth dependency, and both Google verification tags');
