import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const data=JSON.parse(readFileSync(new URL('../DRDO-Preparation-Website/dist/subject-weightage.json',import.meta.url)));
assert.deepEqual(Object.keys(data.branches),['ec','me','cs']);
for(const [branch,exams]of Object.entries(data.branches)){
 assert.ok(exams.gate&&exams.isro);
 for(const [exam,info]of Object.entries(exams)){
  assert.ok(info.papers.length>0);assert.ok(Math.abs(info.rows.reduce((n,r)=>n+r.average,0)-100)<1e-8);
  if(exam==='gate'){const ga=info.rows.find(r=>r.subject==='General Aptitude');assert.equal(ga.average,15);assert.equal(ga.min,15);assert.equal(ga.max,15);}
  if(exam==='gate')for(const p of info.papers)assert.equal(p.total,100,p.id);
  for(const p of info.papers){assert.match(p.source,/^https:\/\//);assert.ok(!p.source.includes('/papers/https:'));assert.ok(p.questionCount>0);}
  for(const r of info.rows){assert.ok(r.subject);assert.ok(r.average>=0&&r.average<=100);assert.ok(r.min<=r.average+1e-10&&r.average<=r.max+1e-10);}
 }
}
assert.ok(data.branches.ec.drdo);assert.equal(data.branches.me.drdo,undefined);assert.equal(data.branches.cs.drdo,undefined);
const ec=data.branches.ec.gate.rows.find(r=>r.subject==='General Aptitude');
console.log(data.branches.ec.gate.rows.map(r=>r.subject));
console.log('PASS distributions sum to 100%, GATE source totals, source URLs, range bounds and branch-specific exam availability');
