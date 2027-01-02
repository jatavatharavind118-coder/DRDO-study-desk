// Update the Civil desk in place; modules keep references to these progress maps.
const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const blocked=new Set(['__proto__','prototype','constructor']);
export function replaceProgressInPlace(target,source){
 for(const key of Object.keys(target))if(!Object.hasOwn(source,key))delete target[key];
 for(const [key,value]of Object.entries(source)){
  if(blocked.has(key))continue;
  if(object(value)&&object(target[key]))replaceProgressInPlace(target[key],value);
  else if(Array.isArray(value)&&Array.isArray(target[key]))target[key].splice(0,target[key].length,...structuredClone(value));
  else target[key]=structuredClone(value);
 }
 return target;
}
function normalized(remote,defaults){
 const result={...structuredClone(defaults),...remote};
 result.topicStudy={seen:{},answers:{},matches:{},scores:{},...remote.topicStudy};
 result.aptitude={answers:{},positions:{original:0,pyq:0},mode:'original',...remote.aptitude};
 result.civilPapers={attempts:{},notes:{},practice:{},positions:{},...remote.civilPapers};
 result.examSeries=remote.examSeries||{};
 const settings={weekly:{enabled:false,day:0,time:'18:00'},monthly:{enabled:false,day:1,time:'18:00'}};
 result.revisionRoutines={completed:{},...remote.revisionRoutines,settings:{...settings,...remote.revisionRoutines?.settings}};
 return result;
}
export function setupCivilLiveProgress(main,{state,storageKey,defaultState,draw}){
 let dirty=false,timer=null,stopped=false,force=false;
 const editable=()=>main.contains(document.activeElement)&&document.activeElement.matches('input,textarea,select,[contenteditable="true"]');
 const busy=()=>editable()||!!main.querySelector('dialog[open]');
 function paint(){
  clearTimeout(timer);timer=null;if(stopped||!dirty)return;
  if(!force&&document.visibilityState==='hidden')return;
  // Focus-out can be missed when another window owns focus; retry only a pending repaint.
  if(!force&&busy()){timer=setTimeout(paint,500);return;}
  const question=main.querySelector('[data-cq-form]')?.dataset.cqForm;
  const details=[...main.querySelectorAll('details')].map(x=>x.open),x=window.scrollX,y=window.scrollY;
  dirty=force=false;draw();
  if(question===main.querySelector('[data-cq-form]')?.dataset.cqForm)main.querySelectorAll('details').forEach((el,i)=>{if(i<details.length)el.open=details[i];});
  window.requestAnimationFrame(()=>{if(!stopped)window.scrollTo(x,y);});
 }
 function schedule(){clearTimeout(timer);timer=setTimeout(paint,150);}
 function receive(event){
  if(stopped)return;
  if(event.type==='storage'){if(event.key!==storageKey||event.newValue===null)return;}
  else if(event.detail?.branch!=='ce'||event.detail?.key!==storageKey)return;
  let remote;try{remote=JSON.parse(localStorage.getItem(storageKey));}catch{return;}if(!object(remote))return;
  const next=normalized(remote,defaultState);
  // A remote answer must not navigate away from the question currently being read.
  if(state.aptitude){next.aptitude.mode=state.aptitude.mode;next.aptitude.positions=structuredClone(state.aptitude.positions||{});}
  next.paperFilters=structuredClone(state.paperFilters||next.paperFilters||{});
  next.civilPapers.selected=state.civilPapers?.selected??next.civilPapers.selected;
  next.civilPapers.positions=structuredClone(state.civilPapers?.positions||{});
  next.civilPapers.pages=structuredClone(state.civilPapers?.pages||{});
  const answer=main.querySelector('[data-ce-answer]');
  if(answer){const id=answer.dataset.ceAnswer,before=state.civilPapers?.attempts?.[id],after=next.civilPapers.attempts[id];if(before&&after&&!after.finished)after.cursor=before.cursor;else if(after?.finished&&!before?.finished)force=true;}
  const form=main.querySelector('[data-series-form]');
  if(form){const id=form.dataset.seriesForm,before=state.examSeries?.[id],after=next.examSeries[id];if(before&&after&&!after.finished)after.cursor=before.cursor;else if(after?.finished&&!before?.finished)force=true;}
  replaceProgressInPlace(state,next);dirty=true;schedule();
 }
 function stop(){stopped=true;clearTimeout(timer);window.removeEventListener('gateblitzz:progress-updated',receive);window.removeEventListener('storage',receive);main.removeEventListener('focusout',schedule);main.removeEventListener('input',schedule);main.removeEventListener('click',schedule);document.removeEventListener('visibilitychange',schedule);}
 window.addEventListener('gateblitzz:progress-updated',receive);window.addEventListener('storage',receive);
 document.addEventListener('visibilitychange',schedule);
 main.addEventListener('focusout',schedule);main.addEventListener('input',schedule);main.addEventListener('click',schedule);
 window.addEventListener('gateblitzz:logging-out',stop,{once:true});
 return {stop};
}
