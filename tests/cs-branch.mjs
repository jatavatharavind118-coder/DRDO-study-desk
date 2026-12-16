import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
globalThis.localStorage={getItem:()=>null};globalThis.sessionStorage={getItem:()=>JSON.stringify({profile:'legacy',branch:'cs'})};
const profile=await import('../DRDO-Preparation-Website/dist/desk-profile.js?v=20261216-cs1');
assert.equal(profile.isCS,true);assert.equal(profile.isME,false);assert.equal(profile.storageKey,'study-desk-v2:legacy:cs');assert.notEqual(profile.storageKey,profile.stateKey('legacy','ec'));assert.notEqual(profile.storageKey,profile.stateKey('legacy','me'));
const {csSubjects}=await import('../DRDO-Preparation-Website/dist/cs-content.js');
const {curriculum}=await import('../DRDO-Preparation-Website/dist/desk-course.js?v=20261216-cs1');
const {getQuestions}=await import('../DRDO-Preparation-Website/dist/topic-progress.js');
assert.equal(curriculum.length,11);let count=0;
for(const s of csSubjects){assert.ok(s.id.startsWith('cs-'));for(const [i,t] of s.topics.entries()){assert.ok(t.theory&&t.example);const qs=getQuestions(s,i);assert.equal(qs.length,5);assert.equal(new Set(qs.map(q=>q.id)).size,5);for(const q of qs){assert.equal(q.distractors.length,3);assert.equal(new Set([q.correct,...q.distractors]).size,4);assert.ok(q.reason);}count+=qs.length;}}
assert.equal(count,110);
const {csPapers}=await import('../DRDO-Preparation-Website/dist/cs-papers.js');assert.equal(csPapers.length,24);assert.equal(new Set(csPapers.map(p=>p.id)).size,24);
for(const p of csPapers){const bytes=readFileSync(new URL('../DRDO-Preparation-Website/dist/papers/cs/'+p.file,import.meta.url));assert.equal(createHash('sha256').update(bytes).digest('hex'),p.sha256);assert.equal(bytes.length,p.bytes);assert.equal(bytes.subarray(0,4).toString(),'%PDF');assert.ok(p.pages>0);}
console.log('PASS CS storage isolation, 11 subjects, 22 lessons, 110 original questions, 24 byte-identical PDF sources');
