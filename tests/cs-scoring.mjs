import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {csBankPapers} from '../DRDO-Preparation-Website/dist/cs-bank-index.js';
import {gradeQuestion,scorePaper} from '../DRDO-Preparation-Website/dist/cs-scoring.js';
const mcq={id:'one',marks:2,penalty:2/3,type:'MCQ',key:{answers:['B']}};
assert.equal(gradeQuestion(mcq,['B']).score,2);
assert.equal(gradeQuestion(mcq,['A']).score,-2/3);
assert.equal(gradeQuestion(mcq,[]).score,0);
assert.equal(gradeQuestion({...mcq,key:{answers:['B','C']}},['C']).score,2);
assert.equal(gradeQuestion({...mcq,key:{answers:['B','C']}},['B','C']).status,'incorrect');
assert.equal(gradeQuestion({...mcq,key:null},['B']).possible,0);
const msq={...mcq,type:'MSQ',penalty:0,key:{answers:['A','C']}};
assert.equal(gradeQuestion(msq,['C','A']).status,'correct');
assert.equal(gradeQuestion(msq,['A']).status,'incorrect');
assert.equal(gradeQuestion(msq,['A','B','C']).score,0);
const nat={...mcq,type:'NAT',penalty:0,key:{ranges:[[-2,-1],[13.3,13.3],[13.5,13.5]]}};
for(const v of ['-2','-1','13.3','13.5'])assert.equal(gradeQuestion(nat,v).status,'correct');
for(const v of ['',' ','Infinity','13.4','1abc','0x10'])assert.notEqual(gradeQuestion(nat,v).status,'correct');
assert.equal(gradeQuestion({...mcq,key:{allMarks:true}},null).score,2);
const linked={...mcq,id:'two',dependsOn:'one',penalty:0};
assert.equal(gradeQuestion(linked,['B'],{one:['A']},[mcq,linked]).status,'dependent');
assert.equal(gradeQuestion(linked,['B'],{one:['B']},[mcq,linked]).score,2);
assert.equal(scorePaper([mcq,{...mcq,id:'unknown',key:null}],{one:['B']}).possible,2);
const {newAttempt,submitAttempt,attemptExpired}=await import('../DRDO-Preparation-Website/dist/cs-attempts.js');
const draft=newAttempt(1000);draft.responses.one=['B'];assert.equal(attemptExpired(draft,1000),false);assert.equal(attemptExpired(draft,draft.deadline),true);const sealed=submitAttempt(draft,[mcq],draft.deadline+1);assert.equal(sealed.expired,true);assert.equal(sealed.result.score,2);draft.responses.one=['A'];assert.deepEqual(sealed.responses.one,['B']);
let total=0,verified=0,solutions=0;const packs=new Set();
for(const p of csBankPapers){
 const qs=JSON.parse(readFileSync(new URL('../DRDO-Preparation-Website/dist/cs-bank/'+p.id+'.json',import.meta.url)));
 assert.equal(qs.length,p.count);assert.equal(new Set(qs.map(q=>q.id)).size,p.count);
 assert.equal(qs.reduce((n,q)=>n+q.marks,0),p.year<2009?150:100);
 const correct={};
 for(const [i,q] of qs.entries()){
  assert.equal(q.number,i+1);assert.equal(q.paperId,p.id);assert.ok(q.regions.length);
  for(const region of [...q.regions,...q.contextRegions]){assert.ok(region.bottom>region.top);assert.ok(region.top>=0);assert.ok(region.bottom<=region.height);packs.add(region.bundle);}
  if(q.key){verified++;assert.equal(q.key.marks,q.marks);assert.equal(q.key.type,q.type);assert.ok(q.key.keySource);assert.ok(q.key.allMarks||q.key.answers?.length||q.key.ranges?.length);correct[q.id]=q.key.allMarks?null:q.type==='NAT'?String(q.key.ranges[0][0]):q.type==='MCQ'?[q.key.answers[0]]:q.key.answers;}
  if(q.solution){solutions++;assert.ok(q.solution.steps.length>=2);}
  if(q.key?.keyStatus==='independently-reviewed'){assert.ok(q.solution?.steps.length>=2);assert.match(q.key.verification,/not an official/i);}
  if(q.reviewNote){assert.equal(q.key,null);assert.ok(q.solution?.steps.length>=2);}
 }
 const result=scorePaper(qs,correct);assert.equal(result.score,result.possible,p.id);assert.equal(result.verified,p.scored);total+=qs.length;
}
for(const path of packs){const data=JSON.parse(gunzipSync(readFileSync(new URL('../DRDO-Preparation-Website/dist/'+path.replace('./',''),import.meta.url))));assert.ok(Object.keys(data).length);for(const xml of Object.values(data))assert.match(xml,/<svg/);}
assert.equal(total,1985);assert.equal(verified,1977);assert.equal(solutions,1985);assert.equal(csBankPapers.length,30);
console.log(`PASS scoring rules, linked answers, partial scores, ${total} questions, ${verified} scoring keys, ${solutions} worked solutions, ${packs.size} lossless artwork bundles`);
