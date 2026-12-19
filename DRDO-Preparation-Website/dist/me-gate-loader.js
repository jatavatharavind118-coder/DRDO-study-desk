import {nativeGatePapers} from './me-gate-index.js?v=20261219-speed1';
export {nativeGatePapers};
const pending=new Map();
const paperByQuestion=new Map(nativeGatePapers.flatMap(p=>p.questionIds.map(id=>[id,p.id])));
export const gatePaperForQuestion=id=>paperByQuestion.get(id);
export function loadGatePaper(id){
 const paper=nativeGatePapers.find(p=>p.id===id);
 if(!paper)return Promise.reject(new Error('Unknown Mechanical paper'));
 if(!pending.has(id))pending.set(id,(async()=>{
  const response=await fetch('./me-gate-bank/'+id+'.json?v=20261219-speed1');
  if(!response.ok)throw new Error('The Mechanical paper could not load. Check your connection and try again.');
  const questions=await response.json();
  if(!Array.isArray(questions)||questions.length!==paper.questionCount||questions.some((q,i)=>q.paperId!==id||q.id!==paper.questionIds[i]))throw new Error('The Mechanical paper data is incomplete. Please refresh and try again.');
  return questions;
 })().catch(error=>{pending.delete(id);throw error;}));
 return pending.get(id);
}
