import {curriculum} from './ce-content.js?v=ce1';
export const topics=curriculum.map(s=>({id:s.id,name:s.name,scope:s.topics.map(t=>t.title).join(' · ')}));
export const questions=[];
export const drills=curriculum.flatMap(s=>s.topics.map((t,i)=>({id:s.id+'-practice-'+(i+1),topic:s.id,prompt:t.quiz.question,choices:[t.quiz.correct,...t.quiz.distractors],key:0,why:t.quiz.reason,level:'Original starter practice'})));
export const interview=curriculum.map(s=>({id:s.id+'-interview',topic:s.id,prompt:'Explain '+s.topics[0].title.toLowerCase()+' and state the assumptions you would check.',answer:s.topics[0].theory,follow:s.topics[0].quiz.question+' Explain your reasoning.'}));
export const formulaBank=Object.fromEntries(curriculum.map(s=>[s.id,s.topics.map((t,i)=>({id:s.id+'-formula-'+(i+1),title:t.title,category:s.name,equation:t.equation,symbols:t.symbols,when:t.when,example:t.example}))]));
export const lessons=Object.fromEntries(curriculum.map(s=>[s.id,s.topics.map((t,i)=>({title:t.title,explanation:t.theory,refs:[s.id+'-formula-'+(i+1)],worked:t.example,check:t.when}))]));
export const questionPrep={},calculations={};
// Original source papers are loaded only on Civil's paper routes.
export const papers={gate:[],isro:[],drdo:[]},examArchive={},examSeries={gate:[],isro:[]},ecCatalog=[];
export const ensureECEPaper=async()=>[];
export const ensureECEStudy=async()=>drills;
