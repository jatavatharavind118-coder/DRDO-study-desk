import {questions,ensureECEPaper,topics} from './ce-data.js?v=ce1';
import {grade} from './exam-series.js?v=blank-attempt1';
import {equationMarkup} from './math.js';
import {examTextMarkup} from './exam-presentation.js';
const packs=new Map();
const maxCachedPacks=4;
async function pack(path){
 if(!/^ce-source-pages\/ce-gate-20\d{2}-[12]-\d+\.json\.gz$/.test(path))throw Error('Invalid question artwork reference.');
 if(packs.has(path)){const existing=packs.get(path);packs.delete(path);packs.set(path,existing);return existing;}
 const request=fetch('./'+path).then(async r=>{if(!r.ok)throw Error('Question artwork could not load.');const bytes=await r.arrayBuffer(),b=new Uint8Array(bytes);return b[0]===31&&b[1]===139?JSON.parse(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text()):JSON.parse(new TextDecoder().decode(bytes));}).catch(e=>{if(packs.get(path)===request)packs.delete(path);throw e;});
 packs.set(path,request);
 while(packs.size>maxCachedPacks)packs.delete(packs.keys().next().value);
 return request;
}
export function setupCivilQuestions(main,{state,save,draw,escape:e,today,paperURL}){
 const data=state.civilPapers;data.practice??={};data.positions??={};
 const pending=new Map(),errors=new Map();let urls=[],lastRoot=null,filter='';
 const rows=p=>questions.filter(q=>q.paperId===p.id);
 const act=(label,name,q,extra='')=>'<button class="btn secondary" type="button" data-cq-action="'+name+'" data-cq-id="'+q.id+'" '+extra+'>'+e(label)+'</button>';
 const source=q=>'<a class="btn secondary" href="'+e('./papers/'+q.file.split('/').map(encodeURIComponent).join('/')+'#page='+q.page)+'" target="_blank" rel="noopener">Open original PDF · page '+q.page+'</a>';
 function prepare(p){if(!pending.has(p.id))pending.set(p.id,ensureECEPaper(p.id).then(()=>errors.delete(p.id)).catch(err=>errors.set(p.id,err.message)).finally(()=>{pending.delete(p.id);if(location.hash.split('/')[0]==='#gate'&&state.civilPapers.selected===p.id)draw();}));}
 function solution(q){
  const s=q.solution;if(!s)return '<p class="notice">The worked solution is still under review. '+(q.key?'The verified answer key is available below; a key alone is not a worked solution.':'A complete verified answer is not available for this question yet.')+'</p>';
  return '<div class="worked-explanation exam-worked-explanation"><h4>'+e(s.title)+'</h4>'+s.steps.map((step,i)=>'<section class="solution-section"><h5>Step '+(i+1)+'</h5><p>'+examTextMarkup(step)+'</p></section>').join('')+'<div class="answer-line boxed-final-answer"><strong>Worked answer</strong><span>'+examTextMarkup(s.answer)+'</span></div>'+(s.trap?'<p class="check-line"><strong>Check carefully:</strong> '+e(s.trap)+'</p>':'')+(s.references||[]).filter(r=>/^https:\/\//.test(r.url)).map(r=>'<p class="meta"><a href="'+e(r.url)+'" target="_blank" rel="noopener">'+e(r.title)+'</a></p>').join('')+'</div>';
 }
 function answerForm(q){
  const a=data.practice[q.id]||{},kind=q.key?.kind;const value=String(a.answer||'');
  const field=kind==='MCQ'||kind==='MSQ'?'<fieldset class="course-choices"><legend>'+(kind==='MSQ'?'Select every correct option.':'Select one option.')+'</legend>'+[...'ABCD'].map(x=>'<label class="exam-option"><input data-cq-response name="answer" type="'+(kind==='MSQ'?'checkbox':'radio')+'" value="'+x+'" '+(value.includes(x)?'checked':'')+'>'+x+'</label>').join('')+'</fieldset>':'<label class="field">'+(kind==='NAT'?'Numerical answer':'Your answer')+'<input data-cq-response name="answer" maxlength="60" '+(kind==='NAT'?'inputmode="decimal" ':'')+'value="'+e(value)+'"></label>';
  return '<form data-cq-form="'+q.id+'">'+field+'<div class="actions"><button type="submit" class="btn" '+(!q.key?'disabled':'')+'>Check answer</button>'+act('Erase','erase',q)+'</div>'+(!q.key?'<p class="meta">Saved for manual review; automatic checking is disabled until the answer is verified.</p>':'')+(a.checked?'<p class="status '+(['Correct','Awarded'].includes(a.status)?'good':'bad')+'" role="status">'+e(a.status)+'</p>':'')+'</form>';
 }
 function art(q){return '<div class="civil-question-art" data-civil-art="'+q.id+'"><p role="status">Loading original question artwork…</p></div>';}
 function questionCard(q){
  const s=q.solution,name=q.topic==='apt'?'General Aptitude':topics.find(t=>t.id===q.topic)?.name||'Civil Engineering';
  const keyURL=q.key?.sourceURL||(q.key?.sourcePage?'./papers/'+q.file.split('/').map(encodeURIComponent).join('/')+'#page='+q.key.sourcePage:null);
  return '<article class="card question ce-worked-question" id="'+q.id+'"><header><p class="meta">'+e(q.ref)+' · '+e(name)+'</p><h2>Question '+q.sourceNumber+' · '+e(q.section)+'</h2></header>'+art(q)+answerForm(q)+'<details class="question-solution"><summary>'+(s?'Show step-by-step worked solution':'Worked solution status')+'</summary>'+solution(q)+(q.key?'<p class="meta"><strong>Verified source key:</strong> '+e(q.key.sourceKey)+(keyURL?' · <a href="'+e(keyURL)+'" target="_blank" rel="noopener">Check original key</a>':'')+'</p>':'')+'</details>'+(s?'<details class="question-lesson optional-pyq-theory"><summary>Theory and formulas behind this question</summary><h4>'+e(s.title)+'</h4><p>'+e(s.theory)+'</p>'+(s.formula?equationMarkup(s.formula):'')+'<div class="actions">'+(q.topic==='apt'?'<a class="btn secondary" href="#aptitude">Practise the shared aptitude bank</a>':'<button class="btn secondary" data-action="open-study-topic" data-id="'+q.topic+'" data-route="theory">Read subject theory</button><button class="btn secondary" data-action="open-topic" data-id="'+q.topic+'">Additional subject practice</button>')+'</div></details>':'')+'<footer class="actions">'+source(q)+act(state.saved[q.id]?'Remove bookmark':'Save for revision','save',q)+act(state.solved[q.id]?'Solved ✓':'Mark solved','solved',q)+'</footer></article>';
 }
 function render(p){
  const all=rows(p);
  if(!all.length){if(errors.has(p.id))return '<section class="card"><p role="alert">'+e(errors.get(p.id))+'</p><button class="btn" data-cq-retry="'+p.id+'">Try again</button></section>';prepare(p);return '<p role="status">Loading Civil questions…</p>';}
  const list=all.filter(q=>!filter||q.topic===filter),position=Math.min(Math.max(0,Number(data.positions[p.id])||0),Math.max(0,list.length-1)),q=list[position];
  return '<p class="meta">'+all.length+' original questions · '+all.filter(q=>q.solution).length+' authored worked explanations</p><div class="toolbar"><label class="field">Subject<select data-cq-filter><option value="">All subjects</option>'+[{id:'apt',name:'General Aptitude'},...topics].map(t=>'<option value="'+t.id+'" '+(filter===t.id?'selected':'')+'>'+e(t.name)+'</option>').join('')+'</select></label>'+(q?'<label class="field">Question<select data-cq-position="'+p.id+'">'+list.map((x,i)=>'<option value="'+i+'" '+(i===position?'selected':'')+'>'+x.sourceNumber+' · '+e(x.section)+' · '+(x.solution?'Worked solution':'Under review')+'</option>').join('')+'</select></label>':'')+'</div>'+(q?'<div class="actions">'+act('Previous question','previous',q,position===0?'disabled':'')+act('Next question','next',q,position===list.length-1?'disabled':'')+'</div>'+questionCard(q):'<p class="card">No questions from this subject in the selected paper.</p>');
 }
 async function hydrate(){
  const root=main.firstElementChild;if(root!==lastRoot){urls.forEach(URL.revokeObjectURL);urls=[];lastRoot=root;}
  const nodes=[...main.querySelectorAll('[data-civil-art]:not([data-art-loading])')];
  await Promise.all(nodes.map(async node=>{node.dataset.artLoading='true';const q=questions.find(q=>q.id===node.dataset.civilArt);if(!q)return;
   try{const images=await Promise.all(q.regions.map(async region=>{const data=await pack(region.pack),svg=data[region.page];if(typeof svg!=='string'||!svg.includes('<svg'))throw Error('Original question artwork is incomplete.');const [x,y,w,h]=region.box;if(![x,y,w,h].every(Number.isFinite)||w<=0||h<=0)throw Error('Invalid source crop.');const cropped=svg.replace(/<svg\b[^>]*>/,tag=>tag.replace(/\b(?:width|height|viewBox)="[^"]*"/g,'').replace(/>$/,' viewBox="'+[x,y,w,h].join(' ')+'" width="'+w+'" height="'+h+'">'));const url=URL.createObjectURL(new Blob([cropped],{type:'image/svg+xml'}));if(!node.isConnected){URL.revokeObjectURL(url);return null;}urls.push(url);return {url};}));if(!node.isConnected)return;node.replaceChildren();for(const item of images.filter(Boolean)){const a=document.createElement('a');a.href=item.url;a.target='_blank';a.rel='noopener';a.className='review-diagram-original';const img=document.createElement('img');img.src=item.url;img.alt=q.ref+' — untouched source question and diagrams';img.decoding='async';const text=document.createElement('span');text.textContent='Open original artwork at full size ↗';a.append(img,text);node.append(a);}}
   catch(error){if(node.isConnected){node.textContent=error.message+' Open the original PDF below to read this question.';node.setAttribute('role','alert');}}
  }));
 }
 main.addEventListener('input',ev=>{const f=ev.target.closest('[data-cq-form]');if(!f||!ev.target.matches('[data-cq-response]'))return;const q=questions.find(q=>q.id===f.dataset.cqForm);if(!q)return;const value=q.key?.kind==='MSQ'?[...f.querySelectorAll('input:checked')].map(x=>x.value).join(''):q.key?.kind==='MCQ'?f.querySelector('input:checked')?.value||'':ev.target.value;data.practice[q.id]={answer:value};f.querySelector('.status[role="status"]')?.remove();save();});
 main.addEventListener('submit',ev=>{const f=ev.target.closest('[data-cq-form]');if(!f)return;ev.preventDefault();const q=questions.find(q=>q.id===f.dataset.cqForm);if(!q?.key)return;const a=data.practice[q.id]||{answer:''};a.status=grade(q.key,String(a.answer||'').trim().toUpperCase());if(a.status==='Skipped')return;a.checked=true;data.practice[q.id]=a;const ok=['Correct','Awarded'].includes(a.status);(state.attempts[today()]??={})[q.id]=ok;if(ok)delete state.wrong[q.id];else state.wrong[q.id]=today();save();draw();});
 main.addEventListener('change',ev=>{const x=ev.target;if(x.matches('[data-cq-filter]')){filter=x.value;draw();}if(x.matches('[data-cq-position]')){data.positions[x.dataset.cqPosition]=Number(x.value);save();draw();}});
 main.addEventListener('click',ev=>{const retry=ev.target.closest('[data-cq-retry]');if(retry){errors.delete(retry.dataset.cqRetry);prepare({id:retry.dataset.cqRetry});draw();return;}const b=ev.target.closest('[data-cq-action]');if(!b)return;const q=questions.find(q=>q.id===b.dataset.cqId);if(!q)return;const name=b.dataset.cqAction;
  if(name==='save'){if(state.saved[q.id])delete state.saved[q.id];else state.saved[q.id]=true;}
  else if(name==='solved'){if(state.solved[q.id])delete state.solved[q.id];else state.solved[q.id]=today();}
  else if(name==='erase')delete data.practice[q.id];
  else if(name==='previous'||name==='next'){const list=rows({id:q.paperId}).filter(q=>!filter||q.topic===filter),i=list.indexOf(q);data.positions[q.paperId]=Math.max(0,Math.min(list.length-1,i+(name==='next'?1:-1)));}
  save();draw();
 });
 return {render,questionCard,solution,hydrate,prepare,art};
}
