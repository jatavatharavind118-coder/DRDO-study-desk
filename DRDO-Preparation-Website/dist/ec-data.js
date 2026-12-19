import {ecCore} from './ec-bank-index.js?v=20261219-branch-speed1';
export const {topics,papers,interview}=ecCore;
export const questions=[],drills=[];
export const ecCatalog=ecCore.catalog;
export const ecPaperForQuestion=id=>questionGroups.get(id);
const questionGroups=new Map(ecCatalog.flatMap(p=>p.ids.map(id=>[id,p.id])));
const practiceIds=new Set(ecCore.practiceIds),pending=new Map(),loaded=new Set();
async function read(name,validate){
 if(!pending.has(name))pending.set(name,(async()=>{
  const r=await fetch('./ec-bank/'+name+'.json?v=20261219-branch-speed1');
  if(!r.ok)throw Error('The study material could not load. Check your connection and try again.');
  const value=await r.json();if(!validate(value))throw Error('The study material is incomplete. Please refresh and try again.');return value;
 })().catch(error=>{pending.delete(name);throw error;}));
 return pending.get(name);
}
export async function ensureECEPaper(id){
 const p=ecCatalog.find(p=>p.id===id);if(!p)return [];
 const qs=await read(id,qs=>Array.isArray(qs)&&qs.length===p.count&&qs.every((q,i)=>q.id===p.ids[i]));
 if(!loaded.has(id)){questions.push(...qs);loaded.add(id);}return qs;
}
export async function ensureECEPractice(){
 const qs=await read('practice',qs=>Array.isArray(qs)&&qs.length===ecCore.practiceIds.length&&qs.every((q,i)=>q.id===ecCore.practiceIds[i]));
 if(!loaded.has('practice')){drills.push(...qs);loaded.add('practice');}return qs;
}
export async function ensureECEStudy(route,state){
 if(['gate','isro','drdo'].includes(route)){
  const selected=state.paperFilters[route];await Promise.all(ecCatalog.filter(p=>p.exam===route&&(!selected||p.id===selected)).map(p=>ensureECEPaper(p.id)));
 }else if(route==='practice')await ensureECEPractice();
 else if(route==='revision'){
  const ids=[...Object.keys(state.saved),...Object.keys(state.wrong)];
  await Promise.all([...new Set(ids.map(ecPaperForQuestion).filter(Boolean))].map(ensureECEPaper));
  if(ids.some(id=>practiceIds.has(id)))await ensureECEPractice();
 }
 return [...questions,...drills];
}
export const examArchive=ecCore.archive;
export const examSeries=Object.fromEntries(Object.entries(ecCore.tests).map(([exam,tests])=>[exam,tests.map(meta=>{
 const legacy=/^gate-(?:200[7-9]|201[0-3])(?:-[1-4])?$/.test(meta.id);
 const test={...meta,items:[],...(legacy?{manual:false,questionCount:ecCatalog.find(p=>p.id===meta.id).count,technicalFirst:true,notice:meta.id>='gate-2012'?'Archived published key. Linked-answer questions follow the original marking rules.':'Scoring follows the existing worked-solution answers and the original marking rules. Source defects are excluded from scoring.'}:{})};
 if(legacy)test.load=async()=>{
  const rows=await ensureECEPaper(test.id);
  if(rows.length!==test.questionCount||rows.some(q=>q.response?.choices?.length!==4))throw Error('Complete scoring data unavailable.');
  const year=Number(meta.id.split('-')[1]);
  test.items=rows.slice().sort((a,b)=>a.number-b.number).map(q=>{
   const n=q.number,marks=year<=2009?n<=20?1:2:n<=25||n>=56&&n<=60?1:2;
   const linked=year<=2008?[77,79,81,83,85].includes(n):year===2009?[58,60].includes(n):[53,55].includes(n);
   const key=q.archivedKey==='Marks to All'?'MTA':q.archivedKey||q.answer.match(/^\(([ABCD])\)/)?.[1];
   const excluded=!key;
   return {number:n,kind:q.response.type,key:key||'',marks,penalty:linked?0:marks/(year<=2008?4:3),...(excluded?{manualReview:true}:{}),...(linked?{dependsOn:n-1}:{}),prompt:q.prompt,choices:q.response.choices,why:q.steps.join('\n\n'),ecQuestion:q};
  });
 };else if(!meta.manual)test.load=async()=>{
  const group=await read('tests-'+exam,items=>Array.isArray(items)&&items.length===tests.length&&items.every((x,i)=>x.id===tests[i].id&&Array.isArray(x.items)&&x.items.length===(tests[i].questionCount??0)));
  test.items=group.find(x=>x.id===test.id).items;
 };return test;
})]));
