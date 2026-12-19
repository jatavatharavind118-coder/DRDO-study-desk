import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {prepareQuestions} from '../DRDO-Preparation-Website/dist/test-questions.js';
import {palette,statusAt} from '../DRDO-Preparation-Website/dist/timed-desk.js';
import {meIsroPyqs} from '../DRDO-Preparation-Website/dist/me-isro-pyqs.js';
const root=new URL('../DRDO-Preparation-Website/dist/ec-bank/',import.meta.url);
const read=id=>JSON.parse(readFileSync(new URL(id+'.json',root)));
globalThis.fetch=async url=>new Response(readFileSync(new URL(url.split('/').at(-1),root)));
let count=0;
for(const exam of ['gate','isro'])for(const test of read('tests-'+exam)){
 if(test.manual||!test.paper)continue;
 const keys=test.items.map(x=>x.key);
 await prepareQuestions(test,false,[],read);
 assert.deepEqual(test.items.map(x=>x.key),keys);
 for(const x of test.items){
  assert.ok(x.art?.().startsWith('<div')||x.prompt&& (x.kind==='NAT'||x.choices.length===4));
  if(x.ecQuestion?.officialKey)assert.equal(x.key,x.ecQuestion.officialKey);
  count++;
 }
}
const test={id:'me-isro-2025',paper:{},items:meIsroPyqs.filter(q=>q.number!==82).map(q=>({number:q.number,kind:'MCQ'}))};
await prepareQuestions(test,true,meIsroPyqs);
assert.ok(test.items.every(x=>x.nativeQuestion.number===x.number));
const a={cursor:2,visited:{1:true,2:true,3:true,4:true},flagged:{3:true,4:true}};
assert.deepEqual(palette(a,5,i=>[undefined,'','0',[],['A','D']][i]).totals,[1,1,1,1,1]);
assert.equal(statusAt(a,4,''),3);
console.log('PASS',count,'EC test questions and',test.items.length,'ME ISRO questions, all five palette states');
