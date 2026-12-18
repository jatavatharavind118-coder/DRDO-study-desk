import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {isroCSBankPapers} from '../DRDO-Preparation-Website/dist/isro-cs-bank-index.js';
import {gradeQuestion,scorePaper} from '../DRDO-Preparation-Website/dist/cs-scoring.js';
import {newAttempt,submitAttempt} from '../DRDO-Preparation-Website/dist/cs-attempts.js';
import {setupCSPapers} from '../DRDO-Preparation-Website/dist/cs-paper-study.js';
const root=new URL('../DRDO-Preparation-Website/dist/',import.meta.url);
const manifest=JSON.parse(readFileSync(new URL('../content/isro-cs/key-manifest.json',import.meta.url)));
const exclusions={2023:[4,5,12,23,28,46],2025:[3,50,75,82]};
const alternatives={2023:{3:['A','B'],47:['C','D'],63:['A','B'],79:['B','C']},2025:{13:['A','B'],19:['C','D'],20:['A','C'],54:['A','D'],72:['B','C']}};
let count=0;const packs=new Set();const fixtures={};
for(const p of isroCSBankPapers){
 const qs=fixtures[p.id]=JSON.parse(readFileSync(new URL(p.data,root)));const m=manifest[p.year];
 assert.equal(qs.length,95);assert.equal(qs.reduce((a,q)=>a+q.marks,0),100);
 assert.deepEqual(qs.filter(q=>!q.key).map(q=>q.number),exclusions[p.year]);
 for(const [path,hash] of [[p.path,m.paperSHA256],[p.keyPath,m.keySHA256]])assert.equal(createHash('sha256').update(readFileSync(new URL(path,root))).digest('hex'),hash);
 const responses={};
 for(const [i,q] of qs.entries()){
  count++;assert.equal(q.id,`${p.id}-q${String(i+1).padStart(2,'0')}`);assert.equal(q.paperId,p.id);assert.equal(q.number,i+1);assert.ok(q.solution.steps.length>=3);assert.ok(q.solution.steps.every(s=>s.length>0));
  assert.deepEqual(q.key?.answers??null,m.answers[q.number]);
  for(const r of q.regions){assert.ok(r.top>=0&&r.bottom>r.top&&r.bottom<=r.height);assert.ok(r.left>=295&&r.right>r.left);packs.add(r.bundle);}
  assert.equal(gradeQuestion(q,[]).score,0);
  if(!q.key){assert.equal(gradeQuestion(q,['A']).possible,0);continue;}
  assert.equal(q.penalty,q.number<=80?p.penalty:0);
  if(alternatives[p.year][q.number])assert.deepEqual(q.key.answers,alternatives[p.year][q.number]);
  for(const letter of ['A','B','C','D']){const g=gradeQuestion(q,[letter]);assert.equal(g.score,q.key.answers.includes(letter)?q.marks:-q.penalty||0);}
  if(q.key.answers.length>1)assert.equal(gradeQuestion(q,q.key.answers).status,'incorrect');
  responses[q.id]=[q.key.answers[0]];
 }
 const result=scorePaper(qs,responses);assert.equal(result.score,p.year===2023?94:96);assert.equal(result.possible,result.score);assert.equal(result.verified,p.scored);
 const a=newAttempt(1000,p.durationMinutes);assert.equal(a.deadline,7201000);a.responses=responses;const sealed=submitAttempt(a,qs,2000);assert.equal(sealed.result.score,result.score);assert.equal(sealed.expired,false);
}
assert.equal(newAttempt(0).deadline,10800000);assert.throws(()=>newAttempt(0,0));assert.equal(count,190);
for(const path of packs){const pages=JSON.parse(gunzipSync(readFileSync(new URL(path,root))));for(const svg of Object.values(pages))assert.match(svg,/<svg/);}
let markup='',saves=0;const listeners={};const main={set innerHTML(v){markup=v;},get innerHTML(){return markup;},addEventListener(k,f){(listeners[k]??=[]).push(f);},querySelector(s){if(s==='[data-paper]'){const m=markup.match(/data-paper="([^"]+)" data-qid="([^"]+)" data-timed="([^"]+)"/);return m?{dataset:{paper:m[1],qid:m[2],timed:m[3]}}:null;}return null;},querySelectorAll(){return [{dataset:{response:'B'}}];}};
globalThis.fetch=async path=>({ok:true,json:async()=>fixtures[isroCSBankPapers.find(p=>path.startsWith(p.data)).id],arrayBuffer:async()=>new TextEncoder().encode('{}').buffer});
const timer=globalThis.setInterval;globalThis.setInterval=()=>0;globalThis.confirm=()=>true;
const state={};setupCSPapers(main,{state,save(){saves++;},render(){}});
const ui=setupCSPapers(main,{state,save(){saves++;},render(){},papers:isroCSBankPapers,exam:'ISRO',paperRoute:'isro',testRoute:'isro-tests',revisionRoute:'isro-review',showPaperScore:true});
assert.match(ui.list(true),/120 minutes/);await ui.show('isro','isro-cs-2023-a',1);
assert.match(markup,/<details class="card cs-feedback" >/);assert.ok(!markup.includes('cs-answer-result'));assert.match(markup,/#isro\/isro-cs-2023-a\/2/);
for(const f of listeners.input)f({target:{matches:()=>true}});assert.equal(saves,1,'Only owning catalog handles input');
for(const f of listeners.click)await f({target:{closest:()=>({dataset:{bank:'check'}})}});assert.equal(saves,2);assert.equal(state.csPractice['isro-cs-2023-a-q01'].status,'correct');
await ui.show('isro','isro-cs-2023-a',1);assert.match(markup,/cs-inline-result/);assert.match(markup,/<details class="card cs-feedback" >/,'Checking never opens the worked solution');
state.csPractice['cs-paper-2025-1-q01']={bookmarked:true};assert.ok(!ui.review().includes('GATE ·'));
await ui.show('isro-tests','isro-cs-2023-a',1);for(const f of listeners.click)await f({target:{closest:()=>({dataset:{bank:'start'}})}});
assert.equal(state.csTests['isro-cs-2023-a'].active.deadline-state.csTests['isro-cs-2023-a'].active.started,7200000);
await ui.show('isro-tests','isro-cs-2023-a',1);assert.ok(!markup.includes('<h2>Worked solution</h2>'));
for(const f of listeners.click)await f({target:{closest:()=>({dataset:{bank:'submit'}})}});assert.equal(state.csTests['isro-cs-2023-a'].history.length,1);
await ui.show('isro-tests','isro-cs-2023-a',1);assert.match(markup,/<details class="card cs-feedback" >/);globalThis.setInterval=timer;
console.log(`PASS ${count} ISRO questions, authored solutions, official-key hashes, exclusions, alternative answers, marking, 120-minute tests, catalog isolation and hidden solutions; ${packs.size} artwork bundles`);
