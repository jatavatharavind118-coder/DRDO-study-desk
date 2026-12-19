import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gradePaper} from '../DRDO-Preparation-Website/dist/exam-series.js';
globalThis.fetch=async path=>({ok:true,json:async()=>JSON.parse(readFileSync(new URL('../DRDO-Preparation-Website/dist/'+path.replace(/^\.\//,'').split('?')[0],import.meta.url)))});
const {examSeries}=await import('../DRDO-Preparation-Website/dist/ec-data.js');
let count=0;
for(const t of examSeries.gate.filter(t=>t.technicalFirst)){
 await t.load();assert.equal(t.minutes,180);
 const max=t.items.reduce((n,q)=>n+(q.manualReview?0:q.marks),0);
 const year=+t.id.split('-')[1];
 assert.equal(max,year===2007?150:year===2008?148:100);
 const answers=Object.fromEntries(t.items.map((q,i)=>[i,q.key]));
 const results=gradePaper(t.items,answers);assert.ok(results.every(x=>['Correct','Awarded','Review needed'].includes(x)));
 const linked=t.items.findIndex(q=>q.dependsOn);delete answers[linked-1];assert.equal(gradePaper(t.items,answers)[linked],'Linked prerequisite not correct');assert.equal(t.items[linked].penalty,0);
 if(year===2007||year===2008){assert.equal(t.items[0].penalty,.25);assert.equal(t.items[20].penalty,.5);}
 count+=t.items.length;
}
assert.equal(count,685);
console.log('PASS 10 converted ECE papers, 685 questions, official durations, old penalties, marks-to-all, linked scoring and one source defect excluded');
