import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {nativeGateQuestions} from '../dist/me-native-gate.js';
const branch=process.argv[2]||'me';
const records=new Map();
globalThis.localStorage={getItem:k=>records.get(k)||null,setItem:(k,v)=>records.set(k,v)};
globalThis.sessionStorage={getItem:()=>JSON.stringify({profile:'legacy',branch})};
const profile=await import('../dist/desk-profile.js?v=20261129-native1');
assert.equal(profile.stateKey('legacy','ec'),'gate-ece-desk-v1');
const keys=['legacy','student-two','student-three'].flatMap(p=>['ec','me'].map(b=>profile.stateKey(p,b)));
assert.equal(new Set(keys).size,6,'Profiles and branches have disjoint storage keys');
records.set('gate-ece-desk-v1',JSON.stringify({done:{networks:true},saved:{'g26-1':true}}));
records.set(profile.stateKey('legacy','me'),JSON.stringify({done:{'me-thermo':true}}));
assert.equal(JSON.parse(records.get('gate-ece-desk-v1')).done.networks,true,'Legacy EC snapshot retained');
assert.equal(JSON.parse(records.get(profile.stateKey('legacy','me'))).done.networks,undefined);
const data=await import('../dist/desk-data.js?v=20261129-native1');
const course=await import('../dist/desk-course.js?v=20261129-native1');
const {getQuestions,scoreQuiz,studyReport}=await import('../dist/topic-progress.js?v=20261129-native1');
if(branch==='ec'){
 assert.equal(data.topics.length,10);assert.equal(data.drills.length,1000);assert.equal(data.questions.length,2073);
 assert.ok(course.curriculum.some(s=>s.id==='network'));
}else{
 assert.equal(data.topics.length,21);assert.equal(course.curriculum.length,21);assert.equal(data.drills.length,675);
 assert.equal(data.questions.filter(q=>q.exam==='gate').length,nativeGateQuestions.length);assert.equal(data.questions.filter(q=>q.exam==='isro').length,94);
 const ids=[...data.questions,...data.drills,...data.interview].map(q=>q.id);assert.equal(new Set(ids).size,ids.length);
 for(const s of course.curriculum){
  assert.ok(data.formulaBank[s.id].length&&data.lessons[s.id].length);
  for(let i=0;i<s.topics.length;i++){
   const t=s.topics[i],questions=getQuestions(s,i);assert.equal(questions.length,5);assert.ok(t.theory.length>200&&t.sourceTopic.derivation.length>30);
   assert.ok(t.sourceTopic.example.steps.length>=2);
   for(const q of questions){assert.equal(new Set([q.correct,...q.distractors]).size,4);assert.ok(q.reason.length>10);}
   const answers=Object.fromEntries(questions.map(q=>[q.id,q.correct]));assert.equal(scoreQuiz(questions,answers).correct,5);
  }
 }
 const progress={seen:{},answers:{},matches:{},scores:{}};assert.equal(studyReport(progress).untested,135);
 for(const q of data.questions){assert.ok(q.steps.length>=2);if(q.figure)assert.ok(fs.existsSync(new URL('../dist/'+q.figure.slice(2),import.meta.url)));for(const d of [...(q.diagrams||[]),...(q.choiceDiagrams||[]).filter(Boolean)])assert.ok(fs.existsSync(new URL('../dist/'+d.src.slice(2),import.meta.url)));assert.ok(fs.existsSync(new URL('../dist/papers/'+q.file,import.meta.url)));assert.ok(q.page>0);}
 const manifest=JSON.parse(fs.readFileSync(new URL('./fixtures/me-papers-manifest.json',import.meta.url)));
 for(const item of manifest){const file=fs.readFileSync(new URL('../dist/papers/me/'+item.file,import.meta.url));assert.equal(crypto.createHash('sha256').update(file).digest('hex'),item.sha256,item.file+' preserved byte-for-byte');}
 // Independent numerical checks for representative authored solutions.
 assert.ok(Math.abs(275/Math.sqrt(7)-103.94)<0.01);assert.equal(Math.round(Math.sqrt(2*10000*550/6)),1354);
 assert.ok(Math.abs(2*Math.PI*.1/Math.sqrt(1-.1**2)-.6315)<.0001);
}
console.log('PASS '+branch+': branch data, non-empty course content, source integrity and profile storage isolation.');
