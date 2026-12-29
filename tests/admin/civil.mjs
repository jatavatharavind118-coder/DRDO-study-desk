import assert from 'node:assert/strict';
import {readFile,writeFile,mkdtemp,readdir,copyFile,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {JSDOM} from 'jsdom';
const root=new URL('../../DRDO-Preparation-Website/dist/',import.meta.url),bank=JSON.parse(await readFile(new URL('ce-bank.json',root)));
assert.equal(bank.files.length,14);assert.equal(bank.papers.length,17);
for(const f of bank.files){const raw=await readFile(new URL('papers/civil/'+f.file,root));assert.equal(createHash('sha256').update(raw).digest('hex'),f.sha256);assert.equal(raw.length,f.bytes);assert.ok(raw.subarray(0,4).equals(Buffer.from('%PDF')));}
for(const p of bank.papers){assert.equal(p.questionCount,65);assert.equal(p.minutes,180);assert.ok(p.startPage>=1&&p.endPage<=p.pages);if(p.scoring==='source-key'){assert.deepEqual(p.keys.map(k=>k.number),Array.from({length:65},(_,i)=>i+1));assert.equal(p.keys.reduce((n,k)=>n+k.marks,0),100);assert.ok(p.keys.every(k=>k.sourcePage>=p.startPage&&k.sourcePage<=p.endPage));}else assert.equal(p.keys.length,0);}
const temp=await mkdtemp(join(tmpdir(),'gateblitzz-civil-'));
const intervals=[],originalInterval=globalThis.setInterval;
let dom;
try{
 await writeFile(join(temp,'package.json'),'{"type":"module"}');
 for(const name of await readdir(root))if(name.endsWith('.js'))await copyFile(new URL(name,root),join(temp,name));
 await writeFile(join(temp,'student-auth.js'),`export const getStudent=()=>({id:'civil-qa',user_metadata:{display_name:'Civil QA'}});export async function signOutStudent(){};export const getStudentClient=()=>{throw Error('Unexpected network auth');};`);
 dom=new JSDOM(await readFile(new URL('index.html',root),'utf8'),{url:'https://civil-test.invalid/#dashboard',pretendToBeVisual:true});
 const w=dom.window;w.document.querySelector('#public-study-intro')?.setAttribute('hidden','');w.scrollTo=()=>{};w.matchMedia=()=>({matches:false,addEventListener(){}});w.HTMLElement.prototype.scrollIntoView=function(){};
 Object.defineProperty(globalThis,'navigator',{value:w.navigator,configurable:true});
 Object.assign(globalThis,{window:w,document:w.document,location:w.location,localStorage:w.localStorage,sessionStorage:w.sessionStorage,NodeFilter:w.NodeFilter,HTMLElement:w.HTMLElement,Event:w.Event,FormData:w.FormData,MutationObserver:w.MutationObserver,matchMedia:w.matchMedia,requestAnimationFrame:cb=>cb(),alert:()=>{},confirm:()=>true});
 globalThis.setInterval=fn=>{intervals.push(fn);return 0;};
 sessionStorage.setItem('study-desk-session',JSON.stringify({profile:'student:civil-qa',branch:'ce'}));
 globalThis.fetch=async path=>{assert.ok(String(path).startsWith('./'),'Unexpected external request '+path);const data=await readFile(new URL(String(path).split('?')[0],root));return {ok:true,json:async()=>JSON.parse(data)};};
 const app=pathToFileURL(join(temp,'app.js')).href;
 await import(app);
 const main=document.querySelector('main');
 const until=async fn=>{for(let i=0;i<200;i++){if(fn())return;await new Promise(r=>setTimeout(r,5));}throw Error('Timed out: '+main.textContent.slice(0,150));};
 await until(()=>main.querySelector('.hero'));
 assert.match(document.querySelector('#breadcrumb').textContent,/GATE CE/);assert.ok(!document.querySelector('a[href="#isro"]'));assert.match(document.title,/CE/);
 assert.equal(document.querySelector('.profile-label').textContent,'Civil QA · CE');
 const route=async hash=>{location.hash=hash;await new Promise(r=>setTimeout(r,25));assert.ok(!main.querySelector('[role="alert"]'),main.textContent);};
 for(const [hash,expected]of [['#roadmap','Civil starter'],['#topic-lessons/ce-geotech/1','effective stress'],['#topic-quizzes/ce-geotech/1','150 kPa'],['#topic-matching/ce-geotech','Match'],['#topic-plan','What to study'],['#theory','Theory notes'],['#formulas','Formula revision'],['#practice','Additional practice'],['#revision','Revision session'],['#interview','Interview prep'],['#mock','Mock interview'],['#progress','Daily progress'],['#aptitude','Aptitude']]){await route(hash);assert.match(main.textContent,new RegExp(expected,'i'),hash);}
 await route('#gate');assert.equal(main.querySelectorAll('[data-ce-paper] option').length,17);assert.ok(main.querySelector('object[data*="CE12025.pdf"]'));assert.ok(main.querySelector('a[target="_blank"][href*="CE12025.pdf"]'));
 let note=main.querySelector('[data-ce-notes]');note.value='<script>unsafe()</script> exact civil note';note.dispatchEvent(new w.Event('input',{bubbles:true}));
 const stored=()=>JSON.parse(localStorage.getItem('gateblitzz:student:civil-qa:ce'));
 assert.match(stored().civilPapers.notes['ce-gate-2025-1'],/exact civil note/);
 await route('#gate-tests');assert.equal(main.querySelectorAll('[data-ce-action="start"]').length,17);
 const click=selector=>{const b=main.querySelector(selector);assert.ok(b,selector);b.click();};
 click('[data-ce-id="ce-gate-2017-2"][data-ce-action="start"]');assert.equal(main.querySelectorAll('[data-ce-jump]').length,65);
 let answer=main.querySelector('[data-ce-answer]');assert.equal(answer.value,'');answer.value='A';answer.dispatchEvent(new w.Event('input',{bubbles:true}));assert.equal(stored().civilPapers.attempts['ce-gate-2017-2'].answers['1'],'A');
 click('[data-ce-action="next"]');answer=main.querySelector('[data-ce-answer]');assert.equal(answer.dataset.ceNumber,'2');assert.equal(answer.value,'');
 click('[data-ce-action="previous"]');assert.equal(main.querySelector('[data-ce-answer]').value,'A');
 click('[data-ce-action="clear"]');assert.equal(main.querySelector('[data-ce-answer]').value,'');
 click('[data-ce-action="list"]');click('[data-ce-id="ce-gate-2025-1"][data-ce-action="start"]');assert.match(main.querySelector('h2').textContent,/2017/,'A second active test was started');
 click('[data-ce-action="finish"]');assert.ok(main.querySelector('table'));assert.equal(main.querySelectorAll('tbody tr').length,65);assert.match(main.querySelector('.ce-result').textContent,/3 \/ 100/,'2017 two MTA questions should award 3 marks with all answers blank');
 click('[data-ce-action="start"]');assert.equal(stored().civilPapers.attempts['ce-gate-2017-2'].history.length,1);assert.equal(main.querySelector('[data-ce-answer]').value,'');
 click('[data-ce-action="finish"]');click('[data-ce-action="list"]');click('[data-ce-id="ce-gate-2025-1"][data-ce-action="start"]');
 answer=main.querySelector('[data-ce-answer]');answer.value='B';answer.dispatchEvent(new w.Event('input',{bubbles:true}));click('[data-ce-action="finish"]');assert.ok(!main.querySelector('.ce-result'));assert.match(main.textContent,/No score is shown/);assert.match(main.textContent,/B/);
 const module=await import(pathToFileURL(join(temp,'ce-paper-study.js')).href+'?v=ce1');
 for(const p of bank.papers.filter(p=>p.keys.length)){
  const all=Object.fromEntries(p.keys.map(k=>[k.number,k.kind==='NAT'?k.key.split('|')[0].split(':')[0]:k.key.split('|')[0]]));const score=module.scoreCivil(p,all);assert.equal(score.score,100,p.id);
  const nat=p.keys.find(k=>k.kind==='NAT'&&k.key!=='MTA');assert.ok(nat);const outside={...all,[nat.number]:'-999999999'};assert.equal(module.scoreCivil(p,outside).rows[nat.number-1].score,0);
  const mcq=p.keys.find(k=>k.kind==='MCQ'&&k.key!=='MTA');const wrong=[...'ABCD'].find(x=>!mcq.key.split('|').includes(x));assert.ok(Math.abs(module.scoreCivil(p,{...all,[mcq.number]:wrong}).rows[mcq.number-1].score+mcq.marks/3)<1e-8);
 }
 await route('#gate');assert.ok(!main.querySelector('script'));assert.match(main.querySelector('[data-ce-notes]').value,/exact civil note/);
 if(process.argv[2]){for(const x of document.querySelectorAll('script'))x.remove();for(const x of document.querySelectorAll('link[rel=stylesheet]'))if(!x.href.startsWith('https://fonts.'))x.href=new URL(x.getAttribute('href'),root).href;for(const x of document.querySelectorAll('img'))x.src=new URL(x.getAttribute('src'),root).href;for(const x of document.querySelectorAll('object[data]'))x.data=new URL(x.getAttribute('data'),root).href;for(const x of document.querySelectorAll('a[href]'))if(x.getAttribute('href').startsWith('./papers/'))x.href=new URL(x.getAttribute('href'),root).href;await writeFile(process.argv[2],dom.serialize());}
 console.log('PASS Civil: 14 unchanged PDFs, 17 sessions, five complete 100-mark keys, all shared routes, branch isolation, PDF/full-size links, notes, blank/resume/clear, timed answer persistence, one local active attempt, manual results, MTA, negative marking, NAT ranges and retained history.');
}finally{globalThis.setInterval=originalInterval;dom?.window.close();await rm(temp,{recursive:true,force:true});}
