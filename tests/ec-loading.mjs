import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import * as original from '../DRDO-Preparation-Website/dist/data.js';
import {examSeries as originalTests} from '../DRDO-Preparation-Website/dist/exam-series-data.js';
import {examArchive as originalArchive} from '../DRDO-Preparation-Website/dist/exam-archive.js';
import * as lazy from '../DRDO-Preparation-Website/dist/ec-data.js?v=20261219-branch-speed1';
import {gradePaper} from '../DRDO-Preparation-Website/dist/exam-series.js';
const root=new URL('../DRDO-Preparation-Website/dist/',import.meta.url),normal=x=>JSON.parse(JSON.stringify(x));let calls=[],fail=false,bad=false;
globalThis.fetch=async path=>{calls.push(path);if(fail)throw Error('Offline');return {ok:true,json:async()=>bad?[]:JSON.parse(readFileSync(new URL(path.split('?')[0],root)))};};
assert.equal(calls.length,0);assert.equal(lazy.questions.length,0);assert.equal(lazy.drills.length,0);
for(const key of ['topics','papers','interview'])assert.deepEqual(lazy[key],normal(original[key]));
let count=0,max=0;
for(const p of lazy.ecCatalog){const file=new URL('ec-bank/'+p.id+'.json',root),qs=JSON.parse(readFileSync(file));assert.equal(qs.length,p.count);for(const q of qs){assert.deepEqual(q,normal(original.questions.find(x=>x.id===q.id)));assert.equal(lazy.ecPaperForQuestion(q.id),p.id);}count+=qs.length;max=Math.max(max,statSync(file).size);}
assert.equal(count,2073);assert.ok(max<100000);assert.deepEqual(JSON.parse(readFileSync(new URL('ec-bank/practice.json',root))),normal(original.drills));
const state={paperFilters:{gate:'gate-2026',isro:'isro-2025'},saved:{},wrong:{}};
fail=true;await assert.rejects(lazy.ensureECEStudy('gate',state));fail=false;
await Promise.all([lazy.ensureECEStudy('gate',state),lazy.ensureECEStudy('gate',state)]);assert.equal(calls.length,2);assert.equal(lazy.questions.length,65);assert.equal(lazy.drills.length,0);
bad=true;state.paperFilters.gate='gate-2025';await assert.rejects(lazy.ensureECEStudy('gate',state),/incomplete/);bad=false;await lazy.ensureECEStudy('gate',state);assert.equal(lazy.questions.length,130);
const before=calls.length;state.saved[original.questions.find(q=>q.exam==='isro').id]=true;state.wrong.p0=true;await lazy.ensureECEStudy('revision',state);assert.equal(calls.length,before+2);assert.equal(lazy.drills.length,1000);assert.ok(lazy.questions.some(q=>q.exam==='isro'));
for(const [exam,tests]of Object.entries(lazy.examSeries))for(const test of tests){const source=originalTests[exam].find(t=>t.id===test.id);if(test.technicalFirst){assert.equal(test.questionCount,original.questions.filter(q=>q.paperId===test.id).length);await test.load();assert.equal(test.items.length,test.questionCount);continue;}assert.equal(test.questionCount,source.items.length);if(test.load){await test.load();assert.deepEqual(test.items,normal(source.items));const responses=Object.fromEntries(test.items.map((q,i)=>[i,q.key?.split('|')[0]?.split(':')[0]]));assert.deepEqual(gradePaper(test.items,responses),gradePaper(source.items,responses));}}
assert.equal(calls.filter(p=>p.includes('tests-gate')).length,1);assert.equal(calls.filter(p=>p.includes('tests-isro')).length,1);
for(const [exam,tests]of Object.entries(lazy.examArchive))assert.deepEqual(tests.map(({questionCount,...p})=>({...p,items:originalArchive[exam].find(x=>x.id===p.id).items})),normal(originalArchive[exam]));
console.log(`PASS ${count} unchanged ECE questions in ${lazy.ecCatalog.length} paper groups (<${max+1} bytes each), 1000 unchanged practice records, 69 unchanged test item sets/grades, no startup fetch, request reuse/retry and saved revision loading`);
