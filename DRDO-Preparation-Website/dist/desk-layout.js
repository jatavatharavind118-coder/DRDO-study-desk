import {automaticMinutes,localDay} from './revision-routines.js?v=20261218-auth1';
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function mobileSection(hash){const route=hash.replace(/^#/,'').split('/')[0]||'dashboard';return route==='dashboard'?'home':route.startsWith('topic-')?'study':['gate','gate-tests','isro','isro-tests','drdo','cs-archive'].includes(route)?'papers':route==='revision'||route==='cs-review'||route==='isro-review'?'review':'menu';}
export function goalProgress(value,target){const current=Math.max(0,Number(value)||0),total=Math.max(1,Number(target)||1);return {current,total,percent:Math.min(100,Math.round(current/total*100))};}
export function goalTrack(label,value,target,unit){const g=goalProgress(value,target);return `<div class="daily-track"><div><span>${escape(label)}</span><strong>${g.current} <span>/ ${g.total} ${escape(unit)}</span></strong></div><progress max="${g.total}" value="${Math.min(g.current,g.total)}" aria-label="${escape(label)}">${g.percent}%</progress></div>`;}
// Enhance the common dashboard structure without changing or duplicating stored progress.
export function enhanceDashboard(main){
 const hero=main.querySelector('.hero');main.classList.toggle('desk-dashboard',!!hero);if(!hero)return;
 hero.querySelector('h1').textContent='Ready for today?';const statCaption=main.querySelector('.stat>span:last-child');if(statCaption)statCaption.textContent='Automatic + offline study';hero.querySelector('.sub').textContent='Your study plan, progress and revision — one step at a time.';
 const actions=hero.querySelector('.actions'),plan=actions?.querySelector('[href="#topic-plan"]'),papers=actions?.querySelector('[href="#gate"]');
 if(actions&&plan&&papers){plan.className='btn';plan.textContent='What to study today';papers.className='btn secondary';papers.textContent='Practise past questions';actions.replaceChildren(plan,papers);}
 if(actions&&!document.body.classList.contains('civil-desk')){
  const button=document.createElement('button');button.type='button';button.className='btn secondary';button.textContent='Subject weightage';
  button.onclick=async()=>{
   button.disabled=true;
   try{const {showWeightage}=await import('./subject-weightage.js?v=2');await showWeightage(button);}
   catch(error){const note=document.createElement('p');note.setAttribute('role','alert');note.textContent=error.message;button.after(note);}
   finally{button.disabled=false;}
  };
  actions.append(button);
 }
 const stat=main.querySelector('.stat strong');if(stat)stat.dataset.manual=Math.max(0,(parseFloat(stat.textContent)||0)-automaticMinutes(localDay()));
 const goals=main.querySelector('#daily-goal-form,#cs-goal-form');if(goals&&!goals.closest('.dashboard-goals')){
  const section=goals.closest('section'),summary=section.querySelector('.sub');section.classList.add('dashboard-goals');section.classList.remove('section');
  const nums=(summary?.textContent.match(/\d+/g)||[]).map(Number);
  if(nums.length>=4){const tracks=document.createElement('div');tracks.className='daily-tracks';tracks.dataset.manual=stat?.dataset.manual||'0';tracks.innerHTML=goalTrack('Study time',nums[0],nums[1],'min')+goalTrack('Practice',nums[2],nums[3],'questions');summary.replaceWith(tracks);}
  const details=document.createElement('details');details.className='goal-editor';const toggle=document.createElement('summary');toggle.textContent='Edit daily goals';details.append(toggle,goals);section.append(details);
  const timer=document.createElement('p');timer.className='meta auto-time';timer.dataset.autoTime='';timer.textContent='Study timer running · saves automatically';section.prepend(timer);const stats=main.querySelector('.stats');stats?.after(section);
 }
}
export function setupMobileNavigation(){
 if(document.querySelector('.mobile-nav'))return;
 const sidebar=document.querySelector('#sidebar'),workspace=document.querySelector('.workspace'),menu=document.querySelector('#menu');if(!sidebar||!workspace||!menu)return;
 // Skip navigation without changing the current route or cancelling a pending load.
 document.querySelector('.skip[href="#main"]')?.addEventListener('click',event=>{
  event.preventDefault();
  document.querySelector('#main')?.focus();
 });
 const mobile=matchMedia('(max-width:700px)');let previous=null,opened=false;
 const bar=document.createElement('nav');bar.className='mobile-nav';bar.setAttribute('aria-label','Quick navigation');
 bar.innerHTML=[['home','dashboard','⊞','Home'],['study','topic-plan','☷','Study'],['papers','gate','◇','Papers'],['review','revision','↻','Review']].map(([id,route,icon,label])=>`<a href="#${route}" data-mobile="${id}"><span aria-hidden="true">${icon}</span><span>${label}</span></a>`).join('')+'<button type="button" data-mobile="menu" aria-controls="sidebar" aria-expanded="false"><span aria-hidden="true">☰</span><span>Menu</span></button>';
 const more=bar.querySelector('button'),backdrop=document.createElement('button');backdrop.type='button';backdrop.className='nav-backdrop';backdrop.hidden=true;backdrop.setAttribute('aria-label','Close navigation');backdrop.tabIndex=-1;
 document.body.append(backdrop,bar);
 function close(restore=true){const wasOpen=opened;opened=false;sidebar.classList.remove('open');document.body.classList.remove('nav-open');backdrop.hidden=true;workspace.inert=false;bar.inert=false;menu.setAttribute('aria-expanded','false');more.setAttribute('aria-expanded','false');sidebar.removeAttribute('role');sidebar.removeAttribute('aria-modal');if(wasOpen&&restore&&previous?.isConnected)previous.focus();}
 function open(){if(!mobile.matches)return;previous=document.activeElement;opened=true;sidebar.classList.add('open');document.body.classList.add('nav-open');backdrop.hidden=false;workspace.inert=true;bar.inert=true;menu.setAttribute('aria-expanded','true');more.setAttribute('aria-expanded','true');sidebar.setAttribute('role','dialog');sidebar.setAttribute('aria-modal','true');sidebar.querySelector('a[href],button:not([disabled])')?.focus();}
 menu.addEventListener('click',ev=>{ev.preventDefault();ev.stopImmediatePropagation();opened?close():open();},true);
 more.addEventListener('click',()=>opened?close():open());backdrop.addEventListener('click',()=>close());
 sidebar.addEventListener('keydown',ev=>{if(!opened)return;if(ev.key==='Escape'){ev.preventDefault();close();return;}if(ev.key!=='Tab')return;const elements=[...sidebar.querySelectorAll('a[href],button:not([disabled]),input,select,[tabindex="0"]')].filter(el=>el.getClientRects().length);const first=elements[0],last=elements.at(-1);if(ev.shiftKey&&document.activeElement===first){ev.preventDefault();last.focus();}else if(!ev.shiftKey&&document.activeElement===last){ev.preventDefault();first.focus();}});
 function sync(){const wasOpen=opened;close(false);if(wasOpen)document.querySelector('#main')?.focus({preventScroll:true});const active=mobileSection(location.hash);for(const el of bar.querySelectorAll('[data-mobile]')){if(el.tagName==='A'&&el.dataset.mobile===active)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');}document.body.classList.toggle('has-mobile-nav',!document.body.classList.contains('branch-picker'));}
 const main=document.querySelector('#main');if(main){const refresh=()=>{enhanceStudyPages(main);enhancePaperPages(main);enhanceOverviewPages(main);enhanceReferencePages(main);enhanceInterviewPages(main);enhancePracticePages(main);};new MutationObserver(refresh).observe(main,{childList:true});refresh();}
 window.addEventListener('hashchange',sync);mobile.addEventListener('change',()=>close());sync();
}

// Apply the dashboard's visual hierarchy after each route or answer redraw.
export function enhanceStudyPages(main,hash=location.hash){
 const route=hash.replace(/^#/,'').split('/')[0];
 const enabled=['topic-lessons','topic-quizzes','topic-matching','topic-plan','revision','cs-review','isro-review'].includes(route);
 main.classList.toggle('desk-study',enabled);if(!enabled)return;
 main.dataset.studyPage=route;
 let tabs=main.querySelector('.course-tabs');
 if(!tabs){tabs=document.createElement('nav');tabs.className='course-tabs study-flow-tabs';tabs.setAttribute('aria-label','Study flow');tabs.innerHTML=[['topic-plan','Plan your day'],['topic-lessons','Learn'],['topic-quizzes','Practise'],['revision','Revise']].map(([id,label])=>`<a href="#${id}" ${id===route?'aria-current="page"':''}>${label}</a>`).join('');const heading=main.querySelector(':scope>h1,:scope>.heading');heading?.after(tabs);}
 if(!tabs.querySelector('[href="#revision"]')){const link=document.createElement('a');link.href='#revision';link.textContent='Revision';tabs.append(link);}
 for(const index of main.querySelectorAll('section.course-index')){
  const details=document.createElement('details');details.className=index.className;details.open=matchMedia('(min-width:901px)').matches;
  const summary=document.createElement('summary');summary.textContent=index.querySelector('h2')?.textContent||'Topics in this subject';index.querySelector('h2')?.remove();details.append(summary,...index.childNodes);index.replaceWith(details);
 }
}

export function enhancePaperPages(main,hash=location.hash){
 const route=hash.replace(/^#/,'').split('/')[0];
 const enabled=['gate','gate-tests','isro','isro-tests','drdo','cs-archive'].includes(route);
 main.classList.toggle('desk-papers',enabled);if(!enabled)return;
 main.dataset.paperPage=route;
 const root=main.querySelector('.cs-paper')||main;
 if(!root.querySelector('.paper-mode-nav')){
  const heading=root.querySelector(':scope>.heading,:scope>h1');
  if(heading){const nav=document.createElement('nav');nav.className='paper-mode-nav';nav.setAttribute('aria-label','Papers and tests');const modes=[['gate','GATE papers'],['gate-tests','GATE test series']];for(const [id,label]of [['isro','ISRO papers'],['isro-tests','ISRO test series'],['drdo','DRDO papers']])if(document.querySelector('#nav a[href="#'+id+'"]'))modes.push([id,label]);nav.innerHTML=modes.map(([id,label])=>`<a href="#${id}" ${route===id?'aria-current="page"':''}>${label}</a>`).join('');heading.after(nav);}
 }
 for(const card of main.querySelectorAll(':scope>.two>.card,.exam-catalog>.card')){card.classList.add('paper-catalog-card');const action=card.querySelector('.actions>.btn');action?.classList.remove('secondary');}
}

export function enhanceOverviewPages(main,hash=location.hash){
 const route=hash.replace(/^#/,'').split('/')[0],enabled=['roadmap','progress'].includes(route);
 main.classList.toggle('desk-overview',enabled);if(!enabled)return;main.dataset.overviewPage=route;
 if(!main.querySelector('.overview-tabs')){const heading=main.querySelector(':scope>.heading,:scope>h1');if(heading){const nav=document.createElement('nav');nav.className='overview-tabs';nav.setAttribute('aria-label','Your preparation');nav.innerHTML=[['dashboard','Dashboard'],['roadmap','Roadmap'],['progress','Daily progress']].map(([id,label])=>`<a href="#${id}" ${route===id?'aria-current="page"':''}>${label}</a>`).join('');heading.after(nav);}}
 if(route==='progress'){const total=main.querySelector('.stats .stat strong');if(total)total.dataset.studyTotal='';}
}

export function enhanceReferencePages(main,hash=location.hash){
 const route=hash.replace(/^#/,'').split('/')[0],enabled=['theory','formulas'].includes(route);
 main.classList.toggle('desk-reference',enabled);if(!enabled)return;main.dataset.referencePage=route;
 if(!main.querySelector('.reference-tabs')){const heading=main.querySelector(':scope>.heading,:scope>h1');if(heading){const nav=document.createElement('nav');nav.className='reference-tabs';nav.setAttribute('aria-label','Study reference');nav.innerHTML=[['theory','Theory notes'],['formulas','Formula revision'],['topic-lessons','Topic lessons']].map(([id,label])=>`<a href="#${id}" ${route===id?'aria-current="page"':''}>${label}</a>`).join('');heading.after(nav);}}
}

export function enhanceInterviewPages(main,hash=location.hash){
 const route=hash.replace(/^#/,'').split('/')[0],enabled=['interview','mock'].includes(route);
 main.classList.toggle('desk-interview',enabled);if(!enabled)return;main.dataset.interviewPage=route;
 if(!main.querySelector('.interview-tabs')){const heading=main.querySelector(':scope>.heading,:scope>h1');if(heading){const nav=document.createElement('nav');nav.className='interview-tabs';nav.setAttribute('aria-label','Interview practice');nav.innerHTML=[['interview','Interview prep'],['mock','Mock interview'],['topic-lessons','Topic lessons']].map(([id,label])=>`<a href="#${id}" ${route===id?'aria-current="page"':''}>${label}</a>`).join('');heading.after(nav);}}
 const clock=main.querySelector('#mock-clock');if(clock){clock.setAttribute('role','timer');clock.setAttribute('aria-label','Time remaining');const meta=clock.closest('.meta'),numbers=meta.textContent.match(/Question (\d+) of (\d+)/);if(numbers&&!main.querySelector('.mock-progress')){const bar=document.createElement('progress');bar.className='mock-progress';bar.max=Number(numbers[2]);bar.value=Number(numbers[1]);bar.setAttribute('aria-label','Interview question progress');meta.after(bar);}}
}

export function enhancePracticePages(main,hash=location.hash){
 const route=hash.replace(/^#/,'').split('/')[0],enabled=['practice','aptitude'].includes(route);
 main.classList.toggle('desk-practice',enabled);if(!enabled)return;main.dataset.practicePage=route;
 if(!main.querySelector('.practice-tabs')){const heading=main.querySelector(':scope>.heading,:scope>h1');if(heading){const nav=document.createElement('nav');nav.className='practice-tabs';nav.setAttribute('aria-label','Question practice');nav.innerHTML=[['practice','Additional practice'],['aptitude','Aptitude practice'],['revision','Revision']].map(([id,label])=>`<a href="#${id}" ${route===id?'aria-current="page"':''}>${label}</a>`).join('');heading.after(nav);}}
 const meta=main.querySelector('.review-card>.meta'),position=meta?.textContent.match(/\b(\d+) of (\d+)\b/);if(position&&!main.querySelector('.practice-position')){const progress=document.createElement('progress');progress.className='practice-position';progress.max=Number(position[2]);progress.value=Number(position[1]);progress.setAttribute('aria-label','Question position in this selection');meta.after(progress);}
}
