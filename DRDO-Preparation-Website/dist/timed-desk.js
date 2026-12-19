const labels=['Not visited','Not answered','Answered','Marked for review','Answered & marked'];
export function statusAt(a,i,value){
 const answered=Array.isArray(value)?value.length>0:String(value??'').trim()!=='';
 return a.flagged?.[i]?(answered?4:3):answered?2:a.visited?.[i]?1:0;
}
export function palette(a,count,get){
 const totals=labels.map(()=>0);
 const buttons=Array.from({length:count},(_,i)=>{
  const s=statusAt(a,i,get(i));totals[s]++;
  return `<button class="td-s${s}" data-jump="${i}" aria-label="Question ${i+1}, ${labels[s]}" ${a.cursor===i?'aria-current="step"':''}>${i+1}</button>`;
 });
 return {totals,html:`<div class="td-legend">${labels.map((label,i)=>`<span><b class="td-s${i}">${totals[i]}</b> ${label}</span>`).join('')}</div><div class="td-grid">${buttons.join('')}</div>`};
}
export function timedDesk({attempt:a,count,get,title,clock,exit,kind,marks,penalty,question,answers,section,sections=[],note=''}) {
 if(typeof document!=='undefined'&&!document.getElementById('timed-desk-style')){
  const link=document.createElement('link');link.id='timed-desk-style';link.rel='stylesheet';link.href='./timed-desk.css?v=4';document.head.append(link);
 }
 const i=a.cursor??=0;
 (a.visited??={})[i]=true;
 const flag=a.flagged?.[i];
 return `<section class="td">
 <header class="td-head"><div><small>GATEBlitzz · Timed test</small><h1 tabindex="-1">${title}</h1></div><div class="td-time">Time left <strong role="timer" ${clock}></strong></div></header>
 <div class="td-bar">${exit}${sections.map(([name,index])=>`<button data-jump="${index}" aria-pressed="${name===section}">${name}</button>`).join('')}<button data-td="palette" class="td-toggle">Questions ▦</button><button class="td-primary" data-td="submit">Submit</button></div>
 <div class="td-layout"><div class="td-left">
 <div class="td-meta"><strong>Question ${i+1} of ${count}</strong><span>${kind} · ${marks} mark${marks===1?'':'s'} · ${penalty?'−'+Number(penalty.toFixed(2))+' wrong':'No penalty'}</span></div>
 <div class="td-body question">${note?'<p class="meta">'+note+'</p>':''}
 ${/class="(?:cs-source|td-art|pyq-figure|native-diagram)"/.test(question)?'<button data-td="zoom" aria-pressed="false">Enlarge question</button>':''}
 ${question}
 <fieldset><legend>${kind==='NAT'?'Enter a numerical answer':kind==='MSQ'?'Select all correct options':'Select one option'}</legend>${answers}
 ${kind==='NAT'?`<div class="td-keys" role="group" aria-label="Numerical keypad">${[...'7894561230.','−','⌫'].map(k=>'<button type="button" data-td="digit" data-digit="'+k+'">'+k+'</button>').join('')}</div>`:''}</fieldset>
 <small data-td-status role="status">Answers save automatically, including answers marked for review.</small></div>
 <div class="td-actions"><button data-td="prev" ${i?'':'disabled'}>Previous</button><button data-td="clear">Clear response</button><button data-td="mark" class="td-mark">${flag?'Unmark':'Mark for review'} &amp; Next</button><button data-td="next" class="td-primary">${i===count-1?'Save &amp; review':'Save &amp; Next'}</button></div>
 </div><aside class="td-side"><h2 tabindex="-1">Question palette</h2><div data-td-palette>${palette(a,count,get).html}</div></aside></div>
 <footer><span>Review your responses before submitting.</span><button class="td-primary" data-td="submit">Submit test</button></footer>
 <dialog aria-label="Confirm submission"><h2>Submit test?</h2><p data-summary></p><p>Marked answers count towards your score. Submission locks your responses.</p><div class="td-actions"><button data-td="cancel">Keep working</button><button class="td-primary" data-td="confirm">Confirm submission</button></div></dialog></section>`;
}
export function refreshPalette(root,a,count,get,stored){
 const target=root.querySelector('[data-td-palette]');if(!target)return;
 target.innerHTML=palette(a,count,get).html;
 root.querySelector('[data-td-status]').textContent=stored===false?'Unable to save. Check your browser storage.':'Response saved automatically.';
}
export function handleDesk(event,{a,count,get,clear,save,move,finish}){
 const btn=event.target.closest('[data-td],[data-jump]');if(!btn)return;
 const root=btn.closest('.td');if(!root)return;
 const op=btn.dataset.td,i=a.cursor,dialog=root.querySelector('dialog');
 if(Date.now()>=(a.deadline??a.until)){finish(true);return;}
 if(op==='digit'){
  const input=root.querySelector('fieldset input'),key=btn.dataset.digit;
  const value=input.value;
  const next=key==='⌫'?value.slice(0,-1):key==='−'?value.startsWith('-')?value.slice(1):'-'+value:value+key;
  if(!/^-?\d*\.?\d*$/.test(next)||next.length>60)return;
  input.value=next;
  input.dispatchEvent(new Event('input',{bubbles:true}));
  return;
 }
 if(op==='zoom'){
  const big=root.classList.toggle('td-large');
  btn.setAttribute('aria-pressed',String(big));btn.textContent=big?'Fit to screen':'Enlarge question';return;
 }
 if(op==='palette'){root.querySelector('.td-side h2').focus({preventScroll:true});root.querySelector('.td-side h2').scrollIntoView({block:'start'});return;}
 if(op==='clear'){
  clear(i);
  for(const field of root.querySelectorAll('fieldset input')){
   if(field.type==='checkbox'||field.type==='radio')field.checked=false;else field.value='';
  }
  refreshPalette(root,a,count,get,save());return;
 }
 if(op==='cancel'){dialog.close();return;}
 if(op==='confirm'){dialog.close();finish(false);return;}
 if(op==='submit'){
  const t=palette(a,count,get).totals;
  root.querySelector('[data-summary]').textContent=`${t[2]+t[4]} answered · ${t[0]+t[1]+t[3]} unanswered · ${t[3]+t[4]} marked for review`;
  dialog.showModal();return;
 }
 if(op==='mark'){a.flagged??={};a.flagged[i]=!a.flagged[i];}
 const j=btn.hasAttribute('data-jump')?Number(btn.dataset.jump):op==='prev'?i-1:i+1;
 if(j===count){
  refreshPalette(root,a,count,get,save());
  root.querySelector('.td-mark').textContent=(a.flagged?.[i]?'Unmark':'Mark for review')+' & Next';
  root.querySelector('.td-side h2').focus({preventScroll:true});root.querySelector('.td-side h2').scrollIntoView({block:'start'});return;
 }
 if(j<0||j>=count)return;
 a.cursor=j;a.visited[j]=true;save();move(j);
}
