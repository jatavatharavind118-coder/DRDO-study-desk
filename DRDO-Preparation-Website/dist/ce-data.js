import {civilAdditionalPractice} from './ce-additional-practice.js?v=ce2';
import {curriculum} from './ce-content.js?v=ce1';
export const topics=curriculum.map(s=>({id:s.id,name:s.name,scope:s.topics.map(t=>t.title).join(' · ')}));
export const questions=[];
const conceptPractice=curriculum.flatMap(s=>s.topics.filter(t=>!t.practiceTemplate).map((t,i)=>({id:s.id+'-practice-'+(i+1),topic:s.id,prompt:t.quiz.question,choices:[t.quiz.correct,...t.quiz.distractors],key:0,why:t.quiz.reason,level:'Original starter practice'})));
export const drills=[...conceptPractice,...civilAdditionalPractice];
export const interview=curriculum.map(s=>({id:s.id+'-interview',topic:s.id,prompt:'Explain '+s.topics[0].title.toLowerCase()+' and state the assumptions you would check.',answer:s.topics[0].theory,follow:s.topics[0].quiz.question+' Explain your reasoning.'}));
export const formulaBank=Object.fromEntries(curriculum.map(s=>[s.id,s.topics.map((t,i)=>({id:s.id+'-formula-'+(i+1),title:t.title,category:s.name,equation:t.equation,symbols:t.symbols,when:t.when,example:t.example}))]));
export const lessons=Object.fromEntries(curriculum.map(s=>[s.id,s.topics.map((t,i)=>({title:t.title,explanation:t.theory,refs:[s.id+'-formula-'+(i+1)],worked:t.example,check:t.when}))]));
export const questionPrep={},calculations={};
// Load one worked paper at a time; retain stable original attempt positions.
export const papers={gate:[],isro:[],drdo:[]},examArchive={},examSeries={gate:[],isro:[]},ecCatalog=[];
const pending=new Map(),loaded=new Set();
export async function ensureECEPaper(id){
 if(!/^ce-gate-20\d{2}-[12]$/.test(id))return [];
 if(!pending.has(id))pending.set(id,fetch('./ce-bank/'+id+'.json?v=ce2').then(async r=>{
  if(!r.ok)throw Error('Civil question data could not load. Please try again.');
  const rows=await r.json();if(!Array.isArray(rows)||rows.length!==65||rows.some((q,i)=>q.id!==id+'-q'+(i+1)||q.number!==i+1||!q.regions?.length))throw Error('Civil question data is incomplete.');
  if(!loaded.has(id)){questions.push(...rows);loaded.add(id);}return rows;
 }).catch(error=>{pending.delete(id);throw error;}));
 return pending.get(id);
}
export async function ensureECEStudy(route,state){
 if(route==='gate'){const id=state.civilPapers?.selected||state.paperFilters?.gate||'ce-gate-2025-1';await ensureECEPaper(id);}
 if(route==='revision'){const ids=[...new Set([...Object.keys(state.saved||{}),...Object.keys(state.wrong||{})].map(id=>id.match(/^(ce-gate-20\d{2}-[12])-q\d+$/)?.[1]).filter(Boolean))];await Promise.all(ids.map(ensureECEPaper));}
 return [...questions,...drills];
}
