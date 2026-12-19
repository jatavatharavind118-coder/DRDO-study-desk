import {csSubjects} from './cs-content.js';
import {extendedCSQuestions} from './cs-practice-extension.js';
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const originalQuestions=csSubjects.flatMap(subject=>subject.topics.flatMap((topic,index)=>[
 {id:`${subject.id}-${index+1}-base`,subject:subject.id,subjectName:subject.name,topic:topic.title,...topic.quiz},
 ...topic.terms.map(([term,description],i)=>({id:`${subject.id}-${index+1}-recall-${i+1}`,subject:subject.id,subjectName:subject.name,topic:topic.title,question:'Which term matches this description? '+description,correct:term,distractors:topic.terms.filter(([other])=>other!==term).map(([other])=>other),reason:term+' — '+description}))
]));
export const csAdditionalQuestions=[...originalQuestions,...extendedCSQuestions.map(q=>({...q,subjectName:csSubjects.find(s=>s.id===q.subject).name}))];
export function setupCSAdditionalPractice({state,save,today}){
 state.saved??={};state.wrong??={};state.attempts??={};
 const progress=state.csAdditional??={answers:{},position:0};progress.answers??={};
 let subject='',view='all',selected;
 const list=()=>csAdditionalQuestions.filter(q=>(!subject||q.subject===subject)&&(view==='all'||view==='saved'&&state.saved[q.id]||view==='mistakes'&&progress.answers[q.id]!==undefined&&progress.answers[q.id]!==q.correct));
 const current=()=>list()[Math.max(0,Math.min(progress.position||0,list().length-1))];
 function render(){const qs=list(),q=current();progress.position=q?qs.indexOf(q):0;const title='<div class="heading"><h1>Additional practice</h1><p class="sub">Practise CS concepts and numerical problems by subject, with explanations after each answer.</p></div>';
 const filters='<div class="toolbar"><label class="field">Subject<select id="cs-extra-subject"><option value="">All CS subjects</option>'+csSubjects.map(s=>'<option value="'+s.id+'" '+(subject===s.id?'selected':'')+'>'+e(s.name)+'</option>').join('')+'</select></label><label class="field">Questions<select id="cs-extra-view">'+[['all','All questions'],['mistakes','Mistakes'],['saved','Saved for revision']].map(([value,label])=>'<option value="'+value+'" '+(view===value?'selected':'')+'>'+label+'</option>').join('')+'</select></label></div>';
 if(!q)return title+filters+'<section class="card"><p>No questions in this selection.</p></section>';
 const answer=progress.answers[q.id],judged=answer!==undefined,choices=[q.correct,...q.distractors].sort((a,b)=>a.localeCompare(b));
 return title+filters+'<article class="card review-card"><p class="meta">'+e(q.subjectName)+' · '+e(q.topic)+' · Question '+(progress.position+1)+'</p><h2>'+e(q.question)+'</h2><div class="choices">'+choices.map((choice,i)=>'<button class="choice '+(judged&&choice===q.correct?'correct':judged&&choice===answer?'wrong':!judged&&choice===selected?'selected':'')+'" aria-pressed="'+(!judged&&choice===selected)+'" data-extra="select" data-choice="'+i+'" '+(judged?'disabled':'')+'>'+e(choice)+'</button>').join('')+'</div><div class="actions"><button class="btn" data-extra="submit" '+(judged||selected===undefined?'disabled':'')+'>Submit answer</button><button class="btn secondary" data-extra="erase">Try again</button><button class="btn secondary" data-extra="save">'+(state.saved[q.id]?'Remove from revision':'Save for revision')+'</button></div>'+(judged?'<p class="status '+(answer===q.correct?'good':'bad')+'">'+(answer===q.correct?'Correct':'Review this one')+'</p><h3>Detailed explanation</h3><p>'+e(q.reason)+'</p>':'')+'<div class="actions"><button class="btn secondary" data-extra="prev" '+(!progress.position?'disabled':'')+'>Previous question</button><button class="btn" data-extra="next" '+(progress.position===qs.length-1?'disabled':'')+'>Next question</button></div></article>';
 }
 function handleChange(el){if(!['cs-extra-subject','cs-extra-view'].includes(el.id))return false;if(el.id==='cs-extra-subject')subject=el.value;else view=el.value;progress.position=0;selected=undefined;save();return true;}
 function handleClick(el){const action=el.dataset.extra;if(!action)return false;const q=current();if(!q)return false;const qs=list(),choices=[q.correct,...q.distractors].sort((a,b)=>a.localeCompare(b));
 if(action==='select'){selected=choices[Number(el.dataset.choice)];return true;}
 if(action==='submit'&&selected!==undefined&&progress.answers[q.id]===undefined){progress.answers[q.id]=selected;(state.attempts[today()]??={})[q.id]=selected===q.correct;if(selected===q.correct)delete state.wrong[q.id];else state.wrong[q.id]=true;}
 if(action==='erase'){delete progress.answers[q.id];delete state.wrong[q.id];delete state.attempts[today()]?.[q.id];selected=undefined;}
 if(action==='save')state.saved[q.id]=!state.saved[q.id];
 if(action==='prev'||action==='next'){progress.position=Math.max(0,Math.min(qs.length-1,progress.position+(action==='next'?1:-1)));selected=undefined;}
 save();return true;
 }
 return {render,handleChange,handleClick};
}
