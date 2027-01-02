import {testSummary,summaryHTML} from './test-summary.js';
import {timedDesk,handleDesk,refreshPalette} from './timed-desk.js?v=4';
import {prepareQuestions} from './test-questions.js?v=me-reference1';

export function grade(item, answer) {
  if (item.manualReview) return 'Review needed';
  if (item.key==='MTA') return 'Awarded';
  if (!answer) return 'Skipped';
  if (item.kind !== 'NAT') return item.key.split('|').includes(answer) ? 'Correct' : 'Incorrect';
  const value=Number(answer);
  if(!String(answer).trim()||!Number.isFinite(value))return 'Incorrect';
  return item.key.split('|').some(range=>{
    const [low,high]=range.split(':').map(Number);
    return value>=low && value<=high;
  }) ? 'Correct' : 'Incorrect';
}

export function gradePaper(items,answers={}){
 const results=items.map((item,index)=>grade(item,answers[index]));
 items.forEach((item,index)=>{if(item.dependsOn){const prior=items.findIndex(q=>q.number===item.dependsOn);if(prior<0||!['Correct','Awarded'].includes(results[prior]))results[index]='Linked prerequisite not correct';}});
 return results;
}

export function setupExamSeries(main,{state,save,questions,ensureECEPaper,questionPromptMarkup,escape,section,ext,archiveLink,draw,tests={gate:[],isro:[]},discipline='EC',nativePrompt,nativeSolution,nativeChoiceFigure,nativeChoices,richText}) {
  state.examSeries ??= {};
  let visible,loadSerial=0;
  function figure(q,review){
    if(!q.figure)return '';
    const src=escape(q.figure),alt=escape(q.figureAlt||'Question diagram');
    const img='<img loading="lazy" decoding="async" src="'+src+'" alt="'+alt+'">';
    return '<figure class="pyq-figure">'+(review&&discipline==='EC'?'<a class="review-diagram-original" href="'+src+'" target="_blank" rel="noopener">'+img+'<span>Open diagram at full size ↗</span></a>':img)+'</figure>';
  }
  function prompt(item,review=false){
    if(item.nativeQuestion){
      const q=item.nativeQuestion;
      return nativePrompt(q)+figure(q,review);
    }
    if(item.art)return item.art();
    const q=item.ecQuestion;
    if(!q)return item.prompt?'<p>'+escape(item.prompt)+'</p>':'';
    return questionPromptMarkup(q)+figure(q,review)+(q.response.unit?'<small>Unit: '+escape(q.response.unit)+'</small>':'');
  }
  const filters={gate:'ready',isro:'ready',drdo:'ready'};
  const format = value => String(Math.round(value*100)/100);
  const current = test => {
    const attempt=state.examSeries[test.id];
    if(attempt)attempt.answers??={};
    return attempt;
  };
  const button = (label,action,id) => `<button type="button" class="btn" data-series-action="${action}" data-test="${id}">${label}</button>`;
  const sourceLink = file => {
    const [path,anchor]=file.split('#');
    return archiveLink(path)+(anchor?'#'+anchor:'');
  };
  const paperLink = test => ext(sourceLink(test.paper.file),test.paper.external?'Open hosted paper copy':'Open question paper PDF');
  const keyLink = test => test.paper?.answer?ext(sourceLink(test.paper.answer),'Open published answer key'):'';
  const notesField = (answer,readonly=false) =>
    `<label class="field">Your numbered answers<textarea name="notes" data-answer maxlength="16000" rows="12" ${readonly?'readonly':''}
      placeholder="1. B&#10;2. 4.25&#10;3. A, D">${escape(answer)}</textarea></label>`;
  const allTests = () => Object.values(tests).flat();

  function finish(test) {
    const attempt=current(test);
    if (!attempt || attempt.finished) return;
    attempt.finished=true;
    attempt.submitted=Date.now();
    attempt.expired=attempt.submitted>=attempt.until;
    if(!test.manual)attempt.summary=attemptSummary(test,attempt);
    save();
  }

  function tick() {
    const clock=main.querySelector('[data-series-clock]');
    if(main.querySelector('[data-reference-region]'))import('./reference-test-loader.js?v=1').then(m=>m.hydrateReferences(main)).catch(()=>{});
    if (!clock) return;
    const test=allTests().find(item=>item.id===clock.dataset.seriesClock);
    const seconds=Math.max(0,Math.ceil((current(test).until-Date.now())/1000));
    clock.textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
    if (!seconds) {finish(test);draw();}
  }
  setInterval(tick,1000);

  function answerField(item,index,answer) {
    const name=String(index);
    if(item.manualReview&&!item.kind)return nativeChoices(item.nativeQuestion);
    
    if (item.kind==='NAT') {
      return `<label class="field">Numerical answer<input name="${name}" data-answer type="text" inputmode="decimal" maxlength="60" value="${escape(answer)}"></label>`;
    }
    if (!item.art && !item.choices && !item.nativeQuestion && item.kind==='MCQ') {
      return `<label class="field">Your answer<select name="${name}" data-answer><option value="">Unanswered</option>${[...'ABCD'].map(letter=>
        `<option ${answer===letter?'selected':''}>${letter}</option>`).join('')}</select></label>`;
    }
    return [...'ABCD'].map((letter,i)=>
      `${item.nativeQuestion?'<div class="native-test-option">':''}<label class="exam-option"><input data-answer name="${name}" type="${item.kind==='MSQ'?'checkbox':'radio'}" value="${letter}" ${answer?.includes(letter)?'checked':''}> ${letter}${item.choices&&!item.nativeQuestion?.figure?' · '+(item.nativeQuestion?richText(item.choices[i]):escape(item.choices[i])):''}</label>${item.nativeQuestion?nativeChoiceFigure(item.nativeQuestion,i)+'</div>':''}`
    ).join('');
  }

  function readAnswer(field) {
    if (field.type!=='checkbox') return field.value;
    return Array.from(field.form.elements.namedItem(field.name))
      .filter(input=>input.checked).map(input=>input.value).join('');
  }

  function reviewQuestion(test,item,index,result,answer) {
    const missed=result==='Incorrect'||result==='Skipped';
    const solution=item.nativeQuestion?.solution?nativeSolution(item.nativeQuestion):`<p>${escape(item.choices&&!item.nativeQuestion?.figure&&/^[ABCD]$/.test(item.key)?item.key+' · '+item.choices['ABCD'.indexOf(item.key)]:item.key.replaceAll(':',' to ').replaceAll('|',' or '))}</p>
      ${item.why?item.why.split('\n\n').map(part=>`<p>${escape(part)}</p>`).join(''):''}`;
    return `<article class="card${discipline==='EC'?' ec-paper-review':''}">
      <h3>Question ${item.label??item.number??index+1} · ${result}</h3>
      ${prompt(item,true)}
      <p>Your answer: ${escape(answer||'Skipped')}</p>
      ${missed?`<details><summary>Try again</summary>
        <form data-series-retry="${test.id}" data-question="${index}">
          <fieldset><legend>New answer</legend>${answerField(item,index,'')}</fieldset>
          <div class="actions"><button type="submit" class="btn">Check answer</button>
          <button type="reset" class="btn secondary">Erase</button></div>
          <p role="status" data-retry-result></p>
        </form></details>`:''}
      ${result==='Awarded'?'<p>Marks awarded to all candidates.</p>':
        `<details><summary>${item.why?'Show answer and worked solution':'Show correct answer'}</summary>${solution}</details>`}
      </article>`;
  }

  function attemptSummary(test,attempt){
    const answers=attempt.answers??{};
    const results=gradePaper(test.items,answers);
    return testSummary(test.items.map((item,index)=>({answer:answers[index],status:results[index],possible:item.manualReview?0:item.marks,
      score:['Correct','Awarded'].includes(results[index])?item.marks:results[index]==='Incorrect'?-(item.penalty||0):0,
      section:test.reference?index<80?'Technical':'Aptitude':test.technicalFirst||test.id.startsWith('gate-2013-')||test.id==='gate-2012'?test.items.length===65&&index>=55?'Aptitude':'Technical':item.ecQuestion?.topic==='apt'||item.nativeQuestion?.topic==='me-apt'?'Aptitude':test.paper?'Technical':'Practice'})),attempt);
  }

  function review(test,attempt) {
    if (test.manual) return `<section class="card"><h2 tabindex="-1" data-series-focus>Review your attempt</h2>
      <p class="sub">Compare your saved answers with the paper and any published key.</p>
      <div class="actions">${paperLink(test)}${keyLink(test)}</div>
      ${notesField(attempt.answers.notes,true)}</section>`;
    const results=gradePaper(test.items,attempt.answers);
    const summary=attemptSummary(test,attempt);
    if(test.technicalScore)summary.note="Technical score. Aptitude accuracy is reported separately because the source does not specify individual aptitude mark weights.";
    const count=results.filter(result=>result==='Correct').length;
    const marks=test.items.reduce((total,item,index)=>total+
      (['Correct','Awarded'].includes(results[index])?item.marks:results[index]==='Incorrect'?-(item.penalty||0):0),0);
    const maximum=test.items.reduce((total,item)=>total+(item.manualReview?0:item.marks),0);
    const aptitudeResults=results.filter((_,index)=>test.items[index].number>80);
    return summaryHTML(summary)+`<section class="card"><h2 tabindex="-1" data-series-focus>Results</h2>
      <p><strong>${count} of ${test.items.length} correct</strong> · ${test.technicalScore?'Technical score ':''}${format(marks)} / ${maximum} marks</p>
      ${test.technicalScore?'<p class="sub">Aptitude accuracy: '+aptitudeResults.filter(result=>result==='Correct').length+' / '+aptitudeResults.length+' correct.</p>':''}
      <p>${results.filter(result=>result==='Skipped').length} skipped</p>
      ${results.includes('Review needed')?'<p class="sub">'+results.filter(r=>r==='Review needed').length+' question(s) require manual review and are excluded from the scored maximum.</p>':''}
      ${results.includes('Linked prerequisite not correct')?'<p class="sub">Linked-answer questions earn marks only when their prerequisite answer is correct, as specified in the original paper.</p>':''}
      <div class="actions">${button('Retake test','start',test.id)}${test.paper?paperLink(test):''}${keyLink(test)}</div></section>
      ${attempt.history?.length?'<details class="card"><summary>Previous attempts ('+attempt.history.length+')</summary>'+attempt.history.map((a,i)=>'<p>Attempt '+(i+1)+' · '+escape(a.submitted?new Date(a.submitted).toLocaleString():'Earlier attempt')+'</p>'+summaryHTML(a.summary||attemptSummary(test,a))).join('')+'</details>':''}
      ${attempt.answers.notes?'<details class="card"><summary>Saved notes from the earlier paper-based attempt</summary><pre>'+escape(attempt.answers.notes)+'</pre></details>':''}<div class="stack">${test.items.map((item,index)=>reviewQuestion(test,item,index,results[index],attempt.answers[index])).join('')}</div>`;
  }

  function render(exam) {
    const examTests=tests[exam];
    const test=examTests.find(item=>item.id===visible);
    const header=section(discipline==='CE'?exam.toUpperCase()+' Civil test series':exam==='gate'?'GATE '+discipline+' test series':'ISRO '+(discipline==='ME'?'Mechanical':'Electronics')+' test series',
      'Choose a timed past paper or a shorter original practice set.');
    if (!test) {
      const filter=filters[exam];
      const matches=examTests.filter(item=>filter==='ready'?!item.manual:filter==='all'||(filter==='practice'?!item.paper:
        item.paper&&(filter==='manual'?item.manual:!item.manual)));
      const options=[['ready','Interactive tests'],['all','All tests and archives'],['scored','Auto-scored past papers'],['manual','Reference papers only'],['practice','Original practice']];
      return header+`<div class="toolbar"><label class="field">Show tests<select data-series-filter="${exam}">
        ${options.map(([value,label])=>`<option value="${value}" ${value===filter?'selected':''}>${label}</option>`).join('')}
        </select></label><span class="meta">${matches.length} tests</span></div>
        <div class="exam-catalog">${matches.map(item=>{
      const attempt=current(item);
      if(item.manual&&!attempt)return `<article class="card"><h2>${escape(item.title)}</h2><p>Reference only · No interactive test yet</p>${paperLink(item)}</article>`;
      return `<article class="card"><h2>${item.title}</h2><p class="sub">${item.manual?'Manual review':(item.questionCount??item.items.length)+' questions'} · ${item.minutes} minutes</p>
        <p class="sub">${escape(item.notice||'')}</p><div class="actions">${button(attempt?(attempt.finished||attempt.until<=Date.now()?'View results':'Resume test'):'Start test',attempt?'open':'start',item.id)}</div></article>`;
    }).join('')}</div>`;
    }
    const attempt=current(test);
    if (attempt.until<=Date.now()) finish(test);
    const exit=button('Back to test list','list',test.id);
    if(attempt.finished)return header+exit+'<h2>'+escape(test.title)+'</h2><div class="stack">'+review(test,attempt)+'</div>';
    if(test.manual)return header+exit+`<div class="card">Earlier manual attempt · <span data-series-clock="${test.id}"></span>${paperLink(test)}${button('Submit test','finish',test.id)}<form data-series-form="${test.id}">${notesField(attempt.answers.notes)}</form></div>`;
    const i=attempt.cursor??0,item=test.items[i],count=test.items.length;
    const aptitudeLast=test.technicalFirst||test.id.startsWith('me-gate-')&&count===65&&test.items[55].nativeQuestion.topic==='me-apt';
    const split=!test.paper?-1:exam==='isro'?test.items.findIndex(x=>x.number>80):count!==65?-1:aptitudeLast?55:10;
    const first=exam==='isro'||aptitudeLast?'Technical':'Aptitude';
    const sections=split>0?[[first,0],[first==='Technical'?'Aptitude':'Technical',split]]:[];
    return timedDesk({attempt,count,get:j=>attempt.answers[j],title:escape(test.title),exit,clock:`data-series-clock="${test.id}"`,
      kind:item.kind,marks:item.marks,penalty:item.penalty,sections,section:sections[Number(i>=split)]?.[0],
      note:test.paper?'Source · '+escape(item.label??item.number)+(item.manualReview?' · Manual review':'')+' · '+escape(test.notice||''):'',
      question:prompt(item),answers:`<form data-series-form="${test.id}">${answerField(item,i,attempt.answers[i]??'')}</form>`});

  }

  main.addEventListener('submit',event=>{
    const form=event.target;
    if (form.matches('[data-series-form]')) event.preventDefault();
    if (!form.matches('[data-series-retry]')) return;
    event.preventDefault();
    const test=allTests().find(item=>item.id===form.dataset.seriesRetry);
    const item=test.items[Number(form.dataset.question)];
    const field=form.querySelector('[data-answer]');
    const answer=field.type==='radio'?form.querySelector('input:checked')?.value:readAnswer(field);
    const result=grade(item,answer);
    form.querySelector('[data-retry-result]').textContent=
      result==='Skipped'?'Enter an answer first.':result==='Correct'?'Correct.':'Incorrect. You can try again.';
  });
  main.addEventListener('reset',event=>{
    if (event.target.matches('[data-series-retry]')) event.target.querySelector('[data-retry-result]').textContent='';
  });
  main.addEventListener('change',event=>{
    const select=event.target;
    if (!select.matches('[data-series-filter]')) return;
    filters[select.dataset.seriesFilter]=select.value;
    draw();
    main.querySelector('[data-series-filter]').focus();
  });
  main.addEventListener('input',event=>{
    const field=event.target;
    if (!field.matches('[data-series-form] [data-answer]')) return;
    const test=allTests().find(item=>item.id===field.form.dataset.seriesForm);
    const attempt=current(test);
    if (attempt.until<=Date.now()) {finish(test);draw();return;}
    attempt.answers[field.name]=readAnswer(field);
    refreshPalette(main,attempt,test.items.length,i=>attempt.answers[i],save());
  });
  main.addEventListener('click',async event=>{
    if(event.target.closest('[data-td],[data-jump]')){
      const test=allTests().find(t=>t.id===visible);if(!test)return;
      const a=current(test);if(!a||a.finished)return;
      const redraw=()=>{draw();main.querySelector('.td h1')?.focus();window.scrollTo(0,0);};
      handleDesk(event,{a,count:test.items.length,get:i=>a.answers[i],save,clear:i=>delete a.answers[i],move:redraw,finish:()=>{finish(test);redraw();}});return;
    }
    const clear=event.target.closest('[data-clear-answer],[data-clear-notes]');
    if (clear) {
      const container=clear.hasAttribute('data-clear-notes')?main.querySelector('[data-series-form]'):clear.closest('fieldset');
      const fields=container.querySelectorAll('[data-answer]');
      for (const field of fields) {
        if (field.type==='checkbox'||field.type==='radio') field.checked=false;
        else field.value='';
      }
      const field=fields[0];
      const test=allTests().find(item=>item.id===field.form.dataset.seriesForm);
      const attempt=current(test);
      if (attempt.until<=Date.now()) {finish(test);draw();return;}
      delete attempt.answers[field.name];
      save();
      field.focus();
      return;
    }
    const control=event.target.closest('[data-series-action]');
    if (!control) return;
    const test=allTests().find(item=>item.id===control.dataset.test);
    const action=control.dataset.seriesAction;
    if((action==='start'||action==='open')&&(test.load||test.paper&&!test.manual)){
      control.disabled=true;const previous=control.textContent;control.textContent='Loading paper…';
      const hash=location.hash,token=++loadSerial;
      try{await test.load?.();await prepareQuestions(test,discipline==='ME',questions,ensureECEPaper);}catch(error){if(token===loadSerial&&location.hash===hash&&control.isConnected!==false){control.disabled=false;control.textContent=previous;const note=document.createElement('p');note.setAttribute('role','alert');note.textContent=error.message;control.after(note);}return;}
      if(token!==loadSerial||location.hash!==hash||control.isConnected===false)return;
      control.disabled=false;control.textContent=previous;
    }else ++loadSerial;
    visible=action==='list'?null:test.id;
    if (action==='start') {
      const previous=current(test),now=Date.now();
      const history=previous?.history?.slice()||[];
      if(previous?.finished){const {history:ignored,...snapshot}=previous;history.push(snapshot);}
      state.examSeries[test.id]={started:now,until:now+test.minutes*60000,answers:{},history};
      save();
    }
    if (action==='finish') finish(test);
    draw();
    (main.querySelector('[data-series-focus]')||main).focus();
    window.scrollTo(0,0);
  });
  return {render,tick};
}
