import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {progressPatch,applyProgressPatch} from '../DRDO-Preparation-Website/dist/progress-patch.js';
import {setupExamSeries} from '../DRDO-Preparation-Website/dist/exam-series.js';
import {prepareQuestions} from '../DRDO-Preparation-Website/dist/test-questions.js';
const root=new URL('../DRDO-Preparation-Website/dist/',import.meta.url);
const blank={examSeries:{'gate-2026':{until:123,answers:{},visited:{},flagged:{},history:[]}},csTests:{paper:{active:{deadline:123,responses:{}},history:[]}}};
assert.deepEqual(applyProgressPatch({},progressPatch({},blank)),blank,'An untouched attempt must survive a cloud round trip');
const before={examSeries:{'gate-2026':{until:123}}};
assert.deepEqual(applyProgressPatch(before,progressPatch(before,blank)),blank);
const interval=globalThis.setInterval;globalThis.setInterval=()=>0;
globalThis.location={hash:'#gate-tests'};globalThis.window={scrollTo(){}};
globalThis.fetch=async path=>new Response(readFileSync(new URL(path.replace(/^\.\//,'').split('?')[0],root)));
const {examSeries,ensureECEPaper}=await import('../DRDO-Preparation-Website/dist/ec-data.js');
const escape=s=>String(s??'');
for(const year of [2023,2024,2025,2026]){
 const test=examSeries.gate.find(t=>t.id==='gate-'+year);
 await test.load();await prepareQuestions(test,false,[],ensureECEPaper);
 for(const finished of [false,true]){
  // Exact shape found in the read-only production inspection: no answers object.
  const attempt={until:finished?Date.now()-1000:Date.now()+180*60000,...(finished?{finished:true,history:[{until:1,finished:true}]}:{cursor:3,visited:{3:true}})};
  const state={examSeries:{[test.id]:attempt}},listeners={};
  let html='',api;
  const main={addEventListener(name,fn){listeners[name]=fn;},querySelector(){return null;},focus(){}};
  api=setupExamSeries(main,{state,save(){},questions:[],ensureECEPaper,questionPromptMarkup:q=>'<p>'+escape(q.prompt)+'</p>',escape,section:(a,b)=>'<h1>'+a+'</h1><p>'+b+'</p>',ext:(url,label)=>label,archiveLink:x=>x,draw(){html=api.render('gate');},tests:{gate:[test],isro:[]}});
  const control={dataset:{test:test.id,seriesAction:'open'},textContent:'Open',isConnected:true};
  await listeners.click({target:{closest(selector){return selector==='[data-series-action]'?control:null;}}});
  assert.deepEqual(attempt.answers,{});
  assert.ok(html.includes(finished?'Test summary':'class="td"'),year+' '+finished);
  assert.ok(!html.includes('checked'),year+' blank responses');
 }
}
const {submitAttempt}=await import('../DRDO-Preparation-Website/dist/cs-attempts.js');
const qs=JSON.parse(readFileSync(new URL('cs-bank/cs-paper-2025-1.json',root)));
const submitted=submitAttempt({started:0,deadline:100},qs,100);
assert.deepEqual(submitted.responses,{});assert.equal(submitted.result.possible,100);
globalThis.setInterval=interval;
console.log('PASS empty answer maps survive sync; 2023–2026 blank active/results/history render; old blank CS submissions remain valid');
