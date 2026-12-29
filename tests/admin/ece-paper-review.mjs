import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {JSDOM} from 'jsdom';
import {normalizeExamEquation,examTextMarkup,examPromptMarkup,examWorkedSolutionMarkup,examAnswerMarkup} from '../../DRDO-Preparation-Website/dist/exam-presentation.js';
import {inlineEquationMarkup,equationMarkup} from '../../DRDO-Preparation-Website/dist/math.js';
import {examSolutionGuides} from '../../DRDO-Preparation-Website/dist/exam-solution-guides.js';
import {setupExamSeries,gradePaper} from '../../DRDO-Preparation-Website/dist/exam-series.js';
const root=new URL('../../DRDO-Preparation-Website/dist/',import.meta.url);
const read=async file=>JSON.parse(await readFile(new URL(file,root),'utf8'));
const doc=html=>new JSDOM(html).window.document;
const render=source=>doc(inlineEquationMarkup(normalizeExamEquation(source)));
const compact=node=>node.textContent.replace(/\s/g,'');
for(const [source,numerator,denominator]of [['C(s)/R(s)','C(s)','R(s)'],['Y(s)/U(s)','Y(s)','U(s)'],['H_1(s)/H_2(s)','H1(s)','H2(s)'],['2(s+1)/(s+2)','2(s+1)','s+2']]){
 const fraction=render(source).querySelector('mfrac');assert.ok(fraction,source);assert.equal(compact(fraction.children[0]),numerator);assert.equal(compact(fraction.children[1]),denominator);
}
let parsed=render('j√5');assert.equal(parsed.querySelector('msqrt').textContent,'5');assert.equal(parsed.querySelector('mi').textContent,'j');assert.ok(!parsed.querySelector('math').textContent.includes('sqrt'));
parsed=render('exp(−u²)/(u√π)');let fraction=parsed.querySelector('mfrac');assert.ok(fraction.children[0].querySelector('msup'));assert.ok(fraction.children[1].querySelector('msqrt'));assert.equal(compact(fraction.children[0]),'exp(−u2)');assert.equal(compact(fraction.children[1]),'uπ');
parsed=doc(equationMarkup('i=Cfrac{d(v_i−v_o)}{dt}=C(1−A)frac{dv_i}{dt}'));assert.equal(parsed.querySelectorAll('mfrac').length,2);assert.ok(!parsed.querySelector('math').textContent.includes('frac'));
assert.equal(doc(inlineEquationMarkup('jsqrt{5}')).querySelectorAll('msqrt').length,1);
assert.equal(compact(render('Vout=−gmRLVin').querySelector('math')),'Vout=−gmRLVin');
assert.ok(!doc(examTextMarkup('<img src=x onerror=alert(1)>')).querySelector('img'),'Question text must stay escaped');
// Handwritten solution equations share the parser; preserve every authored guide.
let equations=0;
function checkGuides(value){if(Array.isArray(value))for(const x of value)checkGuides(x);else if(value&&typeof value==='object')for(const [key,x]of Object.entries(value)){if(key==='equation'){assert.doesNotThrow(()=>equationMarkup(x));equations++;}else checkGuides(x);}}
checkGuides(examSolutionGuides);
const rows=await read('ec-bank/gate-2026.json'),original=JSON.stringify(rows);
for(const q of rows){for(const markup of [examPromptMarkup(q),examWorkedSolutionMarkup(q),examAnswerMarkup(q)]){const d=doc(markup);assert.equal(d.querySelector('parsererror'),null);for(const math of d.querySelectorAll('math'))assert.ok(!/(?:frac|sqrt)/.test(math.textContent),q.id+' leaked a structural command');}}
const metadata=(await read('ec-bank/tests-gate.json')).find(x=>x.id==='gate-2026');assert.ok(metadata);
const dom=new JSDOM('<main id="main"></main>',{url:'https://preview.invalid/#gate-tests'});
Object.assign(globalThis,{window:dom.window,document:dom.window.document,location:dom.window.location});dom.window.scrollTo=()=>{};
const interval=globalThis.setInterval;globalThis.setInterval=()=>0;
const state={examSeries:{'gate-2026':{finished:true,started:100,until:200,submitted:180,answers:{18:'B'},history:[]}}};const before=structuredClone(state);
let saves=0,api;const main=document.querySelector('main'),events={};
const originalAdd=main.addEventListener.bind(main);main.addEventListener=(name,handler)=>{events[name]=handler;originalAdd(name,handler);};
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
api=setupExamSeries(main,{state,save(){saves++;},questions:[],ensureECEPaper:async()=>rows,questionPromptMarkup:examPromptMarkup,escape,section:(a,b)=>'<h1>'+escape(a)+'</h1><p>'+escape(b)+'</p>',ext:(url,label)=>'<a href="'+escape(url)+'">'+escape(label)+'</a>',archiveLink:x=>x,draw(){main.innerHTML=api.render('gate');},tests:{gate:[metadata],isro:[]}});
const control={dataset:{test:'gate-2026',seriesAction:'open'},textContent:'View results',isConnected:true};await events.click({target:{closest:s=>s==='[data-series-action]'?control:null}});
assert.equal(main.querySelectorAll('.ec-paper-review').length,65);assert.deepEqual(state,before);assert.equal(saves,0,'Viewing results changed the saved attempt');assert.equal(JSON.stringify(rows),original,'Source questions changed');
for(const id of ['g26-18','g26-19']){const source=rows.find(q=>q.id===id),img=main.querySelector('img[src="'+source.figure+'"]');assert.ok(img);assert.equal(img.parentElement.getAttribute('href'),source.figure);assert.equal(img.parentElement.target,'_blank');assert.equal(img.getAttribute('alt'),source.figureAlt);assert.ok(img.parentElement.textContent.includes('Open diagram at full size'));}
const card=[...main.querySelectorAll('.ec-paper-review')].find(x=>x.querySelector('h3').textContent.startsWith('Question 19 '));assert.ok(card.querySelector('mfrac'));assert.ok([...card.querySelectorAll('mfrac')].some(x=>compact(x.children[0])==='C(s)'&&compact(x.children[1])==='R(s)'));
assert.equal(gradePaper(metadata.items,state.examSeries['gate-2026'].answers)[18],'Correct');
const css=await readFile(new URL('style.css',root),'utf8');assert.match(css,/\.ec-paper-review \.pyq-figure img,\.ec-paper-review \.td-art img\{[^}]*max-width:100%;[^}]*max-height:32rem/);
if(process.argv[2])await writeFile(process.argv[2],'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ECE review fix — local preview</title><link rel="stylesheet" href="style.css"><body><main style="max-width:900px;margin:32px auto;padding:16px"><h1>ECE paper review — local preview</h1><p>Rendering fixes only. Original diagrams, questions and answer keys are preserved. This preview is not deployed.</p>'+[18,19,40,41,44].map(n=>[...main.querySelectorAll('.ec-paper-review')].find(x=>x.querySelector('h3').textContent.startsWith('Question '+n+' ')).outerHTML).join('')+'</main></body></html>');
globalThis.setInterval=interval;dom.window.close();console.log('PASS function fractions, adjacent roots, scripts, Unicode, escaping, '+equations+' authored equations, all 65 ECE 2026 prompts/solutions/answers, full-size original links, scoped sizing, scoring and unchanged saved attempts');
