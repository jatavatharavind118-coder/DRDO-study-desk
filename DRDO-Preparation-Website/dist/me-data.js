import {subjects} from './me-content.js?v=20261130-allpapers1';
import {meIsroPyqs,meIsroKeys} from './me-isro-pyqs.js?v=20261130-allpapers1';
import {nativeGatePapers,loadGatePaper} from './me-gate-loader.js?v=20261219-speed1';
export const topics=subjects.map(({id,name,scope})=>({id,name,scope}));
export const questions=[...meIsroPyqs];
export const drills=subjects.flatMap(s=>s.topics.flatMap((t,ti)=>t.quiz.map((q,qi)=>{const options=[q.correct,...q.distractors];const offset=(ti+qi)%4;const choices=options.slice(offset).concat(options.slice(0,offset));return {id:s.id+'-practice-'+(ti+1)+'-'+(qi+1),topic:s.id,prompt:q.question,choices,key:choices.indexOf(q.correct),why:q.reason,hint:t.formula,ref:'Original ME practice · '+(q.difficulty||'Mixed difficulty')};})));
export const interview=subjects.flatMap(s=>s.interview.map((q,i)=>({...q,id:s.id+'-interview-'+(i+1),topic:s.id})));
export const formulaBank=Object.fromEntries(subjects.map(s=>[s.id,s.topics.map((t,i)=>({id:s.id+'-formula-'+(i+1),title:t.title,equation:t.formula,symbols:t.symbols,when:t.derivation,example:t.example.problem+' '+t.example.steps.join(' ')+' '+t.example.answer,category:s.name}))]));
export const lessons=Object.fromEntries(subjects.map(s=>[s.id,s.topics.map((t,i)=>({title:t.title,explanation:t.theory+' '+t.derivation,refs:[s.id+'-formula-'+(i+1)],worked:t.example.problem+' '+t.example.steps.join(' ')+' Answer: '+t.example.answer,check:t.trap}))]));
export const questionPrep={},calculations={};
const files=['ME2007','ME2008','ME2009','ME2010','ME2011','ME2012','ME2013','ME2014','ME2015','ME2016','ME2017_1','ME2017_2','ME2018_1','ME2018_2','ME2019_1','ME2019_2','ME2020_1','ME2020_2','ME2021_1','ME2021_2','ME2022_1','ME2022_2','ME2023','ME2024','ME2025','ME2026'];
export const papers={gate:files.slice().reverse().map(file=>({name:file.slice(2).replace('_',' · Session '),file:'me/'+file+'.pdf',...(file==='ME2026'?{answer:'me/ME2026-key.pdf'}:{})})),isro:[{name:'26 October 2025 · Mechanical · Series A',file:'me/ISRO-ME2025.pdf',answer:'me/ISRO-ME2025-key.pdf'},{name:'2023 · Mechanical',file:'me/ISRO-ME2023.pdf'}],drdo:[{name:'RAC Mechanical descriptive syllabus · preparation reference',file:'me/DRDO-ME-syllabus.pdf'}]};
export const meExamArchive={gate:papers.gate.map(p=>({id:'me-gate-'+p.name.replace(' · Session ','-'),title:p.name,minutes:180,paper:p,manual:true,items:[],notice:'Original supplied paper. Save your numbered answers and review against a verified key; this archive does not invent missing answer keys.'})),isro:papers.isro.map((p,i)=>({id:'me-isro-'+(i?2023:2025),title:p.name,minutes:120,paper:p,manual:true,items:[]})),drdo:[]};
function originalSets(exam){return Array.from({length:4},(_,set)=>({id:'me-'+exam+'-practice-'+(set+1),title:'Original '+exam.toUpperCase()+'-style ME practice '+(set+1),minutes:30,notice:'Authored practice, not an official past paper. One mark per question; no penalty in these learning sets.',items:subjects.filter(s=>s.id!=='me-apt').map((s,i)=>{const pool=drills.filter(q=>q.topic===s.id);const q=pool[(set*5+i%5)%pool.length];return {prompt:q.prompt,choices:q.choices,key:'ABCD'[q.key],kind:'MCQ',marks:1,penalty:0,why:q.why};})}));}
const loadedGatePapers=new Set();
export async function ensureMechanicalGatePaper(id){
 const qs=await loadGatePaper(id);
 if(!loadedGatePapers.has(id)){
  questions.push(...qs);
  const test=nativeGateTests.find(p=>p.id===id);
  test.items=qs.map(q=>{const marks=q.marks??(q.number<=5||(q.number>=11&&q.number<=35)?1:2);return {number:q.number,label:q.section&&q.sourceNumber?q.section+' '+q.sourceNumber:q.sourceSection&&q.sourceQuestion?q.sourceSection+' '+q.sourceQuestion:String(q.number),manualReview:!!q.manualReview,dependsOn:q.dependsOn,kind:q.response.type,marks,key:q.key,penalty:q.penalty??(q.response.type==='MCQ'?marks/3:0),prompt:q.prompt,choices:q.response.choices,nativeQuestion:q,why:q.steps.join('\n\n')};});
  loadedGatePapers.add(id);
 }
 return qs;
}
const nativeGateTests=nativeGatePapers.map(p=>({id:p.id,title:p.title,minutes:180,paper:{file:p.file},manual:false,questionCount:p.questionCount,items:[],load:()=>ensureMechanicalGatePaper(p.id)}));
const isro2025={...meExamArchive.isro[0],manual:false,technicalScore:true,notice:'Technical section is scored out of 80 with −0.33 for wrong answers. Aptitude accuracy is reported separately because individual Part B mark weights are not specified in this question booklet. Q82 is excluded by the revised final key.',items:Object.entries(meIsroKeys).filter(([n,key])=>key!=='X').map(([n,key])=>({number:Number(n),key,kind:'MCQ',marks:Number(n)<=80?1:0,penalty:Number(n)<=80?0.33:0,why:meIsroPyqs.find(q=>q.number===Number(n))?.steps.join('\n\n')}))};
const isro2023={...meExamArchive.isro.find(p=>p.id==='me-isro-2023'),manual:false,reference:true,questionCount:95,items:[],notice:'Official revised key. Q55 is excluded from scoring. The test uses 79 technical marks and 20 aptitude marks.',load:async()=>{const {loadReferenceTest}=await import('./reference-test-loader.js?v=1');await loadReferenceTest(isro2023);}};
export const meExamSeries={gate:[...nativeGateTests,...meExamArchive.gate.filter(p=>!nativeGateTests.some(test=>test.id===p.id||test.paper.file===p.paper.file)),...originalSets('gate')],isro:[isro2025,isro2023,...meExamArchive.isro.slice(1).filter(p=>p.id!==isro2023.id),...originalSets('isro')]};
