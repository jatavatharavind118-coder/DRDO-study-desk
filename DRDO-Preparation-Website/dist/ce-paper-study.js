import {questions,ensureECEPaper} from './ce-data.js?v=ce1';
import {setupCivilQuestions} from './ce-question-study.js?v=ce2';
// Source-PDF study and timed answer sheets. No question artwork is rasterized.
import {grade} from './exam-series.js?v=blank-attempt1';
const response=await fetch('./ce-bank.json?v=ce1');
if(!response.ok)throw Error('Civil paper catalogue could not load. Refresh to try again.');
export const civilBank=await response.json();
if(civilBank.branch!=='ce'||civilBank.papers?.length!==17)throw Error('Civil paper catalogue is incomplete.');
export const paperURL=(p,page=p.startPage)=>'./papers/'+p.file.split('/').map(encodeURIComponent).join('/')+'#page='+page;
export function answerLabel(p,n){return p.year===2017?(n<=55?'CE '+n:'GA '+n):n<=10?'GA '+n:'CE '+(p.numberStyle==='continuous'?n:n-10);}
export function scoreCivil(p,answers){
 if(p.scoring!=='source-key'||p.keys.length!==65)return null;
 const rows=p.keys.map(item=>{const answer=String(answers[item.number]??'').trim().toUpperCase();const status=grade(item,answer);const penalty=item.kind==='MCQ'?item.marks/3:0;return {...item,answer,status,score:status==='Correct'||status==='Awarded'?item.marks:status==='Incorrect'&&penalty?-penalty:0};});
 return {rows,score:rows.reduce((n,r)=>n+r.score,0),maximum:rows.reduce((n,r)=>n+r.marks,0),correct:rows.filter(r=>r.status==='Correct').length,skipped:rows.filter(r=>r.status==='Skipped').length};
}
export function setupCivilPapers(main,{state,save,draw,escape:e,today}){
 const papers=civilBank.papers;
 state.civilPapers??={};state.civilPapers.attempts??={};state.civilPapers.notes??={};
 const saved=state.civilPapers;
 const worked=setupCivilQuestions(main,{state,save,draw,escape:e,today,paperURL});
 let chosen=papers.some(p=>p.id===saved.selected)?saved.selected:papers[0].id;
 saved.selected=chosen;
 let visible=null;
 let filter='all';const reviews={};
 const find=id=>papers.find(p=>p.id===id);
 const attempt=p=>saved.attempts[p.id];
 const action=(label,name,p,secondary=false)=>'<button type="button" class="btn'+(secondary?' secondary':'')+'" data-ce-action="'+name+'" data-ce-id="'+p.id+'">'+e(label)+'</button>';
 const link=(p,label,page)=>'<a class="btn secondary" href="'+e(paperURL(p,page))+'" target="_blank" rel="noopener">'+e(label)+'</a>';
 const status=p=>p.scoring==='source-key'?'Auto-scored · supplied key verified':'Manual review · no complete verified key';
 const pageSelect=(p,page)=>'<label class="field">PDF page<select data-ce-page="'+p.id+'">'+Array.from({length:p.endPage-p.startPage+1},(_,i)=>p.startPage+i).map(n=>'<option value="'+n+'" '+(n===page?'selected':'')+'>'+n+'</option>').join('')+'</select></label>';
 function viewer(p,page){
  const url=paperURL(p,page);
  return '<div class="ce-source-view"><div class="toolbar">'+pageSelect(p,page)+link(p,'Open original PDF / full-size view',page)+'</div><p class="meta">Original PDF · pages '+p.startPage+'–'+p.endPage+' of '+p.pages+'. Use the page selector to move through this session. If the embedded viewer is unavailable, open the original PDF above.</p><object class="ce-pdf" type="application/pdf" data="'+e(url)+'" aria-label="'+e(p.title)+' original question paper"><p>Your browser cannot display this PDF inline. '+link(p,'Open original PDF',page)+'</p></object></div>';
 }
 function picker(){return '<label class="field">Civil paper<select data-ce-paper>'+papers.map(p=>'<option value="'+p.id+'" '+(p.id===chosen?'selected':'')+'>'+e(p.title)+'</option>').join('')+'</select></label>';}
 function renderPapers(){
  const p=find(chosen),page=Math.min(p.endPage,Math.max(p.startPage,Number(saved.pages?.[p.id])||p.startPage));
  return '<section class="heading"><h1>GATE Civil PYQs</h1><p class="sub">Study your original question papers without changing the diagrams, equations or resolution.</p></section><div class="toolbar">'+picker()+'<a class="btn" href="#gate-tests">Open timed tests</a></div><section class="card ce-paper"><h2>'+e(p.title)+'</h2><p>'+e(status(p))+'</p>'+worked.render(p)+'<details class="section"><summary>Open the complete original paper</summary>'+viewer(p,page)+'</details><label class="field">Your paper notes<textarea maxlength="16000" rows="5" data-ce-notes="'+p.id+'">'+e(saved.notes[p.id]||'')+'</textarea></label><p class="meta">Notes and page position save with your Civil progress.</p></section><details class="card section"><summary>All working source PDFs · 14 files / 17 sessions</summary><ul class="paper-list">'+civilBank.files.map(f=>'<li><strong>'+e(f.file)+'</strong><span><a target="_blank" rel="noopener" href="./papers/civil/'+encodeURIComponent(f.file)+'">Open original PDF · '+f.pages+' pages</a></span></li>').join('')+'</ul></details><p class="notice">'+e(civilBank.notice)+' Damaged files are excluded until replacements are supplied. Worked solutions are published only after checking. Questions without a completed explanation are labelled under review.</p>';
 }
 function complete(p,a){if(a.finished)return;a.finished=true;a.submitted=Date.now();a.expired=a.submitted>=a.until;save();}
 function result(p,a){
  const scored=scoreCivil(p,a.answers),history=a.history||[];
  return '<section class="card"><h2>Saved attempt · '+e(p.title)+'</h2><p>'+e(status(p))+'</p>'+(scored?'<p class="ce-result"><strong>'+Number(scored.score.toFixed(2))+' / '+scored.maximum+' marks</strong> · '+scored.correct+' correct · '+scored.skipped+' skipped</p><p class="meta">MCQ: −⅓ of question marks for an incorrect answer. NAT: no negative marks. Source questions marked “MTA / Mark to all” receive marks for everyone. No worked solution is implied by a key.</p>':'<p class="notice">Answers saved for manual review. No score is shown because this paper has no complete verified answer key in the website.</p>')+'<div class="actions">'+action('Retake test','start',p)+link(p,'Open original paper')+(p.keyURL?'<a class="btn secondary" href="'+e(p.keyURL)+'" target="_blank" rel="noopener">Check official answer key</a>':p.keyPages.length?link(p,'Check source answer key',p.keyPages[0]):'')+'</div><div class="ce-table-wrap"><table><caption>Your answers'+(scored?' and supplied source key':'')+'</caption><thead><tr><th>Position / source question</th><th>Your answer</th>'+(scored?'<th>Source key</th><th>Result</th><th>Marks</th>':'')+'</tr></thead><tbody>'+Array.from({length:65},(_,i)=>{const n=i+1,r=scored?.rows[i];return '<tr><th scope="row">'+n+' · '+e(answerLabel(p,n))+'</th><td>'+e(a.answers[n]||'Unanswered')+'</td>'+(r?'<td><a href="'+e(r.sourceURL?r.sourceURL+'#page='+(r.sourceKeyPage||1):paperURL(p,r.sourcePage))+'" target="_blank" rel="noopener">'+e(r.sourceKey)+'</a></td><td>'+e(r.status)+'</td><td>'+Number(r.score.toFixed(2))+'</td>':'')+'</tr>';}).join('')+'</tbody></table></div><h3>Attempt notes</h3><p class="ce-notes">'+e(a.notes||'No notes')+'</p>'+(history.length?'<details><summary>Earlier attempts ('+history.length+')</summary>'+history.map((h,i)=>{const s=scoreCivil(p,h.answers);return '<section><h4>Attempt '+(i+1)+' · '+e(new Date(h.submitted||h.started).toLocaleString())+'</h4><p>'+(s?Number(s.score.toFixed(2))+' / '+s.maximum+' marks':'Manual review')+'</p><details><summary>Saved answers and notes</summary><pre>'+e(Array.from({length:65},(_,j)=>(j+1)+'. '+(h.answers[j+1]||'Unanswered')).join('\n'))+'</pre><p class="ce-notes">'+e(h.notes||'')+'</p></details></section>';}).join('')+'</details>':'')+'</section>';
 }
 function renderTests(){
  const p=find(visible),a=p&&attempt(p);
  const header='<section class="heading"><h1>GATE CE test series</h1><p class="sub">Original papers with a timed, saved answer sheet. '+papers.filter(p=>p.scoring==='source-key').length+' auto-scored sessions; other sessions use manual review.</p></section>';
  if(!p||!a){const matches=papers.filter(p=>filter==='all'||p.scoring===filter);return header+'<label class="field">Show tests<select data-ce-filter><option value="all" '+(filter==='all'?'selected':'')+'>All 17 sessions</option><option value="source-key" '+(filter==='source-key'?'selected':'')+'>Auto-scored sessions</option><option value="manual" '+(filter==='manual'?'selected':'')+'>Manual-review sessions</option></select></label><div class="exam-catalog">'+matches.map(p=>'<article class="card"><h2>'+e(p.title)+'</h2><p>65 questions · 180 minutes</p><p>'+e(status(p))+'</p><div class="actions">'+action(attempt(p)?attempt(p).finished?'Review saved attempt':'Resume test':'Start test',attempt(p)?'open':'start',p)+link(p,'View source paper')+'</div></article>').join('')+'</div>';}
  if(a.until<=Date.now()&&!a.finished)complete(p,a);
  const back=action('Back to tests','list',p,true);
  if(a.finished){const list=questions.filter(q=>q.paperId===p.id),i=Number(reviews[p.id])||0,q=list[i];return header+back+result(p,a)+(q?'<section class="section"><h2>Question-by-question review</h2><label class="field">Question<select data-ce-review="'+p.id+'">'+list.map((x,j)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>'+x.sourceNumber+' · '+x.section+'</option>').join('')+'</select></label>'+worked.questionCard(q)+'</section>':'');}
  const n=Math.min(65,Math.max(1,Number(a.cursor)||1)),item=p.keys.find(k=>k.number===n),page=Math.min(p.endPage,Math.max(p.startPage,Number(a.page)||p.startPage));
  const originalQuestion=questions.find(q=>q.paperId===p.id&&q.number===n);
  const options=item?.kind==='MCQ'?'<label class="field">Your answer<select data-ce-answer="'+p.id+'" data-ce-number="'+n+'"><option value="">Unanswered</option>'+[...'ABCD'].map(x=>'<option '+(a.answers[n]===x?'selected':'')+'>'+x+'</option>').join('')+'</select></label>':'<label class="field">'+(item?.kind==='NAT'?'Numerical answer':'Your answer (letter(s) or number)')+'<input data-ce-answer="'+p.id+'" data-ce-number="'+n+'" maxlength="60" '+(item?.kind==='NAT'?'inputmode="decimal" ':'')+'value="'+e(a.answers[n]||'')+'"></label>';
  return header+back+'<section class="card ce-exam"><h2>'+e(p.title)+'</h2><p class="ce-clock" role="timer" aria-label="Time remaining" data-ce-clock="'+p.id+'"></p><p>'+e(p.numbering)+'. Match the source label before answering.</p><p class="meta">This is a practice answer sheet with the original PDF, not a proctored exam. '+e(status(p))+'.</p><div class="ce-exam-grid">'+(originalQuestion?'<section>'+worked.art(originalQuestion)+'<details><summary>Complete source PDF</summary>'+viewer(p,page)+'</details></section>':viewer(p,page))+'<div class="ce-answer-panel"><h3>Answer position '+n+' of 65 · '+e(answerLabel(p,n))+'</h3>'+(item?'<p>'+item.kind+' · '+item.marks+' mark(s) · '+(item.kind==='MCQ'?'wrong answer: −'+Number((item.marks/3).toFixed(2)):'no negative marks')+'</p>':'<p class="notice">Manual review: enter the answer as requested in the original question. No automatic marks or negative marking will be calculated.</p>')+options+'<div class="actions">'+action('Clear answer','clear',p,true)+(n>1?action('Previous','previous',p,true):'')+(n<65?action('Next','next',p):'')+'</div><label class="field">Attempt notes<textarea data-ce-attempt-notes="'+p.id+'" maxlength="16000" rows="4">'+e(a.notes||'')+'</textarea></label><p class="meta" role="status" data-ce-save-status>Answers save automatically with your Civil progress.</p><nav class="ce-palette" aria-label="Answer positions">'+Array.from({length:65},(_,i)=>'<button type="button" data-ce-jump="'+(i+1)+'" data-ce-id="'+p.id+'" '+(i+1===n?'aria-current="step" ':'')+'class="'+(a.answers[i+1]?'answered':'')+'">'+(i+1)+'</button>').join('')+'</nav><div class="actions">'+action('Submit attempt','finish',p)+'</div></div></div></section>';
 }
 function tick(){const clock=main.querySelector('[data-ce-clock]');if(!clock)return;const p=find(clock.dataset.ceClock),a=p&&attempt(p);if(!a||a.finished)return;const seconds=Math.max(0,Math.ceil((a.until-Date.now())/1000));clock.textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');if(!seconds){complete(p,a);draw();}}
 setInterval(tick,1000);
 function record(input){const p=find(input.dataset.ceAnswer||input.dataset.ceAttemptNotes);if(!p)return;const a=attempt(p);if(!a||a.finished)return;if(Date.now()>=a.until){complete(p,a);draw();return;}if(input.hasAttribute('data-ce-answer')){const n=Number(input.dataset.ceNumber);a.answers[n]=input.value.trim().toUpperCase();const b=main.querySelector('[data-ce-jump="'+n+'"]');b?.classList.toggle('answered',!!a.answers[n]);}else a.notes=input.value;const ok=save();const status=main.querySelector('[data-ce-save-status]');if(status)status.textContent=ok===false?'Could not save on this device. Keep this page open and try again.':'Saved on this device · account sync follows your connection status.';}
 main.addEventListener('input',ev=>{const x=ev.target;if(x.matches('[data-ce-answer],[data-ce-attempt-notes]'))record(x);else if(x.matches('[data-ce-notes]')){saved.notes[x.dataset.ceNotes]=x.value;save();}});
 main.addEventListener('change',ev=>{const x=ev.target;if(x.matches('[data-ce-review]')){reviews[x.dataset.ceReview]=Number(x.value);draw();}else if(x.matches('[data-ce-paper]')){chosen=x.value;saved.selected=chosen;state.paperFilters.gate=chosen;save();draw();}else if(x.matches('[data-ce-filter]')){filter=x.value;draw();}else if(x.matches('[data-ce-page]')){const p=find(x.dataset.cePage);const page=Math.min(p.endPage,Math.max(p.startPage,Number(x.value)));if(location.hash.split('/')[0]==='#gate-tests'&&visible===p.id){const a=attempt(p);if(!a||a.finished)return;a.page=page;}else{saved.pages??={};saved.pages[p.id]=page;}save();const object=x.closest('.ce-source-view').querySelector('object');object.data=paperURL(p,page);x.closest('.toolbar').querySelector('a').href=paperURL(p,page);}else if(x.matches('[data-ce-answer]'))record(x);});
 main.addEventListener('click',async ev=>{const b=ev.target.closest('[data-ce-action],[data-ce-jump]');if(!b)return;const p=find(b.dataset.ceId);if(!p)return;const a=attempt(p);let name=b.dataset.ceAction;if(b.dataset.ceJump)name='jump';
  if(name==='start'||name==='open'){
   const hash=location.hash,caption=b.textContent;b.disabled=true;b.textContent='Loading questions…';
   try{await ensureECEPaper(p.id);}catch(error){alert(error.message);return;}finally{if(b.isConnected){b.disabled=false;b.textContent=caption;}}
   if(location.hash!==hash)return;
  }
  if(name==='start'){
   const running=papers.find(t=>attempt(t)&&!attempt(t).finished&&attempt(t).until>Date.now());
   if(running&&running.id!==p.id){alert('Finish the active Civil attempt before starting another paper.');visible=running.id;draw();return;}
   if(a&&!a.finished&&a.until>Date.now()){visible=p.id;draw();return;}
   if(a&&!confirm('Start a fresh attempt? Your earlier answers will remain in attempt history.'))return;
   const history=a?[...(a.history||[]),{...a,history:undefined,finished:true,submitted:a.submitted||Math.min(Date.now(),a.until)}].slice(-10):[];
   saved.attempts[p.id]={started:Date.now(),until:Date.now()+p.minutes*60000,answers:{},cursor:1,page:p.startPage,notes:'',history};visible=p.id;save();
  }else if(name==='open')visible=p.id;else if(name==='list')visible=null;
  else if(!a||a.finished)return;else if(Date.now()>=a.until)complete(p,a);
  else if(name==='finish'){if(!confirm('Submit this attempt? Unanswered questions will remain blank.'))return;complete(p,a);}
  else if(name==='clear'){delete a.answers[a.cursor];save();}
  else if(name==='jump'||name==='previous'||name==='next'){a.cursor=name==='jump'?Number(b.dataset.ceJump):Math.min(65,Math.max(1,a.cursor+(name==='next'?1:-1)));save();}
  draw();tick();if(name==='jump'||name==='next'||name==='previous')main.querySelector('[data-ce-answer]')?.focus();
 });
 return {renderPapers,renderTests,tick,questionCard:worked.questionCard,hydrate:worked.hydrate};
}
