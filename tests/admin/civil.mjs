import assert from 'node:assert/strict';
import {readFile,writeFile,mkdtemp,readdir,copyFile,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {JSDOM} from 'jsdom';
import {gunzipSync} from 'node:zlib';
const root=new URL('../../DRDO-Preparation-Website/dist/',import.meta.url),bank=JSON.parse(await readFile(new URL('ce-bank.json',root)));
assert.equal(bank.files.length,14);assert.equal(bank.papers.length,17);
for(const f of bank.files){const raw=await readFile(new URL('papers/civil/'+f.file,root));assert.equal(createHash('sha256').update(raw).digest('hex'),f.sha256);assert.equal(raw.length,f.bytes);assert.ok(raw.subarray(0,4).equals(Buffer.from('%PDF')));}
for(const p of bank.papers){assert.equal(p.questionCount,65);assert.equal(p.minutes,180);assert.ok(p.startPage>=1&&p.endPage<=p.pages);if(p.scoring==='source-key'){assert.deepEqual(p.keys.map(k=>k.number),Array.from({length:65},(_,i)=>i+1));assert.equal(p.keys.reduce((n,k)=>n+k.marks,0),100);assert.ok(p.keys.every(k=>k.sourceURL?/^https:\/\//.test(k.sourceURL):k.sourcePage>=p.startPage&&k.sourcePage<=p.pages));}else assert.equal(p.keys.length,0);}
const allQuestions=[],artPacks=new Map();
for(const p of bank.papers){
 const rows=JSON.parse(await readFile(new URL('ce-bank/'+p.id+'.json',root)));
 assert.equal(rows.length,65,p.id);assert.equal(rows.filter(q=>q.solution).length,p.workedCount);
 for(const [i,q]of rows.entries()){
  assert.equal(q.id,p.id+'-q'+(i+1));assert.equal(q.number,i+1);assert.equal(q.file,p.file);
  assert.equal(q.solutionStatus,q.solution?'worked':'pending_review');
  if(q.solution){assert.ok(q.solution.answer&&q.solution.title);assert.ok(q.solution.steps.length>=2);assert.ok(q.solution.steps.every(x=>typeof x==='string'&&x.trim().length>20));}
  for(const r of q.regions){
   assert.match(r.pack,new RegExp('^ce-source-pages/'+p.id+'-\\d+\\.json\\.gz$'));
   if(!artPacks.has(r.pack))artPacks.set(r.pack,JSON.parse(gunzipSync(await readFile(new URL(r.pack,root)))));
   const svg=artPacks.get(r.pack)[r.page];assert.match(svg,/<svg\b/);assert.ok(!/<script\b|<foreignObject\b/i.test(svg));
   assert.ok(Number(r.page)>=p.startPage&&Number(r.page)<=p.endPage);
   assert.ok(r.box.every(Number.isFinite)&&r.box[1]>=0&&r.box[2]>0&&r.box[3]>0);
  }
 }
 allQuestions.push(...rows);
}
assert.equal(allQuestions.length,1105);assert.equal(new Set(allQuestions.map(q=>q.id)).size,1105);
// Visually verified table rows: number labels are centred below the stem's first line.
for(const [n,top]of [[25,72.48],[26,72.48],[31,548.24],[36,95.42],[54,361.97],[56,496.99],[60,243.866]]){
 const q=allQuestions.find(q=>q.id==='ce-gate-2023-2-q'+n);assert.ok(Math.abs(q.regions[0].box[1]-top)<1,'Clipped question opening: '+q.id);
}
// Keep continuation stems and scanned table-row openings above centred labels.
for(const n of [4,6,12,16,21,26,31,37]){
 const q=allQuestions.find(q=>q.id==='ce-gate-2020-2-q'+n);
 assert.equal(q.regions[1].box[1],0,'Continuation clipped: '+q.id);
}
for(const [n,top]of [[1,192],[2,101],[4,357],[5,96],[7,441],[8,96],[10,531],[12,360]]){
 const q=allQuestions.find(q=>q.id==='ce-gate-2021-2-q'+n);
 assert.equal(q.regions[0].box[1],top,'Scanned opening clipped: '+q.id);
}
assert.equal(allQuestions.filter(q=>q.solutionStatus==='worked').length,1105);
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
 globalThis.fetch=async path=>{assert.ok(String(path).startsWith('./'),'Unexpected external request '+path);const data=await readFile(new URL(String(path).split('?')[0],root));return {ok:true,json:async()=>JSON.parse(data),arrayBuffer:async()=>data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength)};};
 const app=pathToFileURL(join(temp,'app.js')).href;
 const extra=await import(pathToFileURL(join(temp,'ce-additional-practice.js')).href+'?v=ce2');
 assert.equal(extra.civilAdditionalPractice.length,300);assert.equal(new Set(extra.civilAdditionalPractice.map(q=>q.id)).size,300);assert.equal(new Set(extra.civilAdditionalPractice.map(q=>q.prompt)).size,300);
 for(const q of extra.civilAdditionalPractice){assert.equal(new Set(q.choices).size,4);assert.ok(Number.isFinite(q.value));assert.ok(q.choices[q.key].startsWith(String(Math.round((q.value+Number.EPSILON)*100)/100))||Number.parseFloat(q.choices[q.key])===Number(q.value.toFixed(2)));}
 const resources=await import(pathToFileURL(join(temp,'ce-exam-resources.js')).href);
 const originalTests=Object.values(resources.civilOriginalTests).flat();assert.equal(originalTests.length,9);assert.equal(new Set(originalTests.flatMap(t=>t.items.map(q=>q.prompt))).size,270);
 for(const t of originalTests){assert.equal(t.items.length,30);assert.equal(t.minutes,45);assert.match(t.notice,/not a previous-year paper/);}
 await import(app);
 const main=document.querySelector('main');
 const {setupCivilQuestions}=await import(pathToFileURL(join(temp,'ce-question-study.js')).href);
 const renderHost=document.createElement('main');
 const renderState={civilPapers:{},saved:{},solved:{}};
 const renderer=setupCivilQuestions(renderHost,{state:renderState,save(){},draw(){},escape:v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),today:()=> '2026-12-30'});
 for(const q of allQuestions){
  renderHost.innerHTML=renderer.questionCard(q);
  assert.equal(renderHost.querySelectorAll('.solution-section').length,q.solution.steps.length,q.id);
  assert.equal(renderHost.querySelectorAll('script,iframe,object').length,0,q.id);
  assert.equal(renderHost.querySelector('.question-solution').open,false,q.id);
  assert.equal(renderHost.querySelector('.boxed-final-answer span').textContent.length>0,true,q.id);
  assert.ok(renderHost.querySelector('footer a[target="_blank"]').href.includes('/papers/civil/'),q.id);
 }

 const until=async fn=>{for(let i=0;i<200;i++){if(fn())return;await new Promise(r=>setTimeout(r,5));}throw Error('Timed out: '+main.textContent.slice(0,150));};
 await until(()=>main.querySelector('.hero'));
 assert.match(document.querySelector('#breadcrumb').textContent,/GATE CE/);assert.ok(document.querySelector('a[href="#isro"]'));assert.match(document.title,/CE/);
 assert.equal(document.querySelector('.profile-label').textContent,'Civil QA · CE');
 const clickApt=async selector=>{const b=main.querySelector(selector);assert.ok(b,selector);b.click();await new Promise(r=>setTimeout(r,25));};
 const route=async hash=>{location.hash=hash;await new Promise(r=>setTimeout(r,25));assert.ok(!main.querySelector('[role="alert"]'),main.textContent);};
 for(const [hash,expected]of [['#roadmap','Civil collection'],['#topic-lessons/ce-geotech/1','effective stress'],['#topic-quizzes/ce-geotech/1','150 kPa'],['#topic-matching/ce-geotech','Match'],['#topic-plan','What to study'],['#theory','Theory notes'],['#formulas','Formula revision'],['#practice','Additional practice'],['#revision','Revision session'],['#interview','Interview prep'],['#mock','Mock interview'],['#progress','Daily progress'],['#aptitude','Aptitude']]){await route(hash);assert.match(main.textContent,new RegExp(expected,'i'),hash);}
 await route('#gate');assert.equal(main.querySelectorAll('[data-ce-paper] option').length,17);assert.ok(main.querySelector('object[data*="CE12025.pdf"]'));assert.ok(main.querySelector('a[target="_blank"][href*="CE12025.pdf"]'));
 await until(()=>main.querySelector('[data-civil-art] img'));
 assert.match(main.querySelector('[data-civil-art] a').href,/^blob:/);assert.match(main.querySelector('.question-solution').textContent,/Step 1/);
 const input=main.querySelector('[data-cq-response][value="A"]');input.checked=true;input.dispatchEvent(new w.Event('input',{bubbles:true}));main.querySelector('[data-cq-form]').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
 assert.match(main.querySelector('[data-cq-form] [role="status"]').textContent,/Correct|Incorrect/);
 main.querySelector('[data-cq-action="save"]').click();await route('#revision');assert.ok(main.querySelector('#ce-gate-2025-1-q1'),'Worked-paper bookmark missing from revision');
 await route('#aptitude');assert.equal(main.querySelectorAll('#apt-jump option').length,200);
 await clickApt('[data-action="apt-select"][data-id="0"]');await clickApt('[data-action="apt-submit"]');assert.ok(main.querySelector('.apt-review .status'));
 const aptitudeID=main.querySelector('[data-action="save-item"]').dataset.id;await clickApt('[data-action="save-item"]');await route('#revision');assert.match(main.textContent,/Aptitude/);assert.ok(main.querySelector('[data-id="'+aptitudeID+'"]'));
 await route('#aptitude');await clickApt('[data-action="apt-mode"][data-id="pyq"]');assert.equal(main.querySelectorAll('#apt-jump option').length,100);
 assert.equal(localStorage.getItem('gateblitzz:student:civil-qa:ec'),null,'Civil answers leaked into ECE storage');
 for(const hash of ['#civil-mocks','#isro-tests','#drdo-tests']){await route(hash);assert.equal(main.querySelectorAll('[data-series-action="start"]').length,3,hash);assert.match(main.textContent,/Civil/);}
 await route('#gate');
 let note=main.querySelector('[data-ce-notes]');note.value='<script>unsafe()</script> exact civil note';note.dispatchEvent(new w.Event('input',{bubbles:true}));
 const stored=()=>JSON.parse(localStorage.getItem('gateblitzz:student:civil-qa:ce'));
 assert.match(stored().civilPapers.notes['ce-gate-2025-1'],/exact civil note/);
 await route('#gate-tests');assert.equal(main.querySelectorAll('[data-ce-action="start"]').length,17);
 const click=async selector=>{const b=main.querySelector(selector);assert.ok(b,selector);b.click();await new Promise(r=>setTimeout(r,25));};
 await click('[data-ce-id="ce-gate-2017-2"][data-ce-action="start"]');assert.equal(main.querySelectorAll('[data-ce-jump]').length,65);
 let answer=main.querySelector('[data-ce-answer]');assert.equal(answer.value,'');answer.value='A';answer.dispatchEvent(new w.Event('input',{bubbles:true}));assert.equal(stored().civilPapers.attempts['ce-gate-2017-2'].answers['1'],'A');
 await click('[data-ce-action="next"]');answer=main.querySelector('[data-ce-answer]');assert.equal(answer.dataset.ceNumber,'2');assert.equal(answer.value,'');
 await click('[data-ce-action="previous"]');assert.equal(main.querySelector('[data-ce-answer]').value,'A');
 await click('[data-ce-action="clear"]');assert.equal(main.querySelector('[data-ce-answer]').value,'');
 await click('[data-ce-action="list"]');await click('[data-ce-id="ce-gate-2015-1"][data-ce-action="start"]');assert.match(main.querySelector('h2').textContent,/2017/,'A second active test was started');
 await click('[data-ce-action="finish"]');assert.ok(main.querySelector('table'));assert.equal(main.querySelectorAll('tbody tr').length,65);assert.match(main.querySelector('.ce-result').textContent,/3 \/ 100/,'2017 two MTA questions should award 3 marks with all answers blank');
 await click('[data-ce-action="start"]');assert.equal(stored().civilPapers.attempts['ce-gate-2017-2'].history.length,1);assert.equal(main.querySelector('[data-ce-answer]').value,'');
 await click('[data-ce-action="finish"]');await click('[data-ce-action="list"]');await click('[data-ce-id="ce-gate-2015-1"][data-ce-action="start"]');
 answer=main.querySelector('[data-ce-answer]');answer.value='B';answer.dispatchEvent(new w.Event('input',{bubbles:true}));await click('[data-ce-action="finish"]');assert.ok(!main.querySelector('.ce-result'));assert.match(main.textContent,/No score is shown/);assert.match(main.textContent,/B/);
 const module=await import(pathToFileURL(join(temp,'ce-paper-study.js')).href+'?v=ce1');
 for(const p of bank.papers.filter(p=>p.keys.length)){
  const all=Object.fromEntries(p.keys.map(k=>[k.number,k.kind==='NAT'?k.key.split('|')[0].split(':')[0]:k.key.split('|')[0]]));const score=module.scoreCivil(p,all);assert.equal(score.score,100,p.id);
  const nat=p.keys.find(k=>k.kind==='NAT'&&k.key!=='MTA');assert.ok(nat);const outside={...all,[nat.number]:'-999999999'};assert.equal(module.scoreCivil(p,outside).rows[nat.number-1].score,0);
  const mcq=p.keys.find(k=>k.kind==='MCQ'&&k.key!=='MTA');const wrong=[...'ABCD'].find(x=>!mcq.key.split('|').includes(x));assert.ok(Math.abs(module.scoreCivil(p,{...all,[mcq.number]:wrong}).rows[mcq.number-1].score+mcq.marks/3)<1e-8);
 }
 await route('#gate');assert.ok(!main.querySelector('script'));assert.match(main.querySelector('[data-ce-notes]').value,/exact civil note/);
 if(process.argv[2]){for(const x of document.querySelectorAll('script'))x.remove();for(const x of document.querySelectorAll('link[rel=stylesheet]'))if(!x.href.startsWith('https://fonts.'))x.href=new URL(x.getAttribute('href'),root).href;for(const x of document.querySelectorAll('img'))x.src=new URL(x.getAttribute('src'),root).href;for(const x of document.querySelectorAll('object[data]'))x.data=new URL(x.getAttribute('data'),root).href;for(const x of document.querySelectorAll('a[href]'))if(x.getAttribute('href').startsWith('./papers/'))x.href=new URL(x.getAttribute('href'),root).href;await writeFile(process.argv[2],dom.serialize());}
 console.log('PASS Civil: 14 unchanged PDFs, 17 sessions, fifteen complete 100-mark keys, all shared routes, branch isolation, PDF/full-size links, notes, blank/resume/clear, timed answer persistence, one local active attempt, manual results, MTA, negative marking, NAT ranges and retained history.');
}finally{globalThis.setInterval=originalInterval;dom?.window.close();await rm(temp,{recursive:true,force:true});}
