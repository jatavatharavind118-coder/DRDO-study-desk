import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {setupAptitudeStudy,aptitudeQuestions} from '../../DRDO-Preparation-Website/dist/aptitude-study.js';
import {setupCivilLiveProgress,replaceProgressInPlace} from '../../DRDO-Preparation-Website/dist/civil-live-progress.js';
const dom=new JSDOM('<main id="main"><article><textarea data-ce-notes="paper">local draft</textarea><details open><summary>Worked solution</summary>Steps</details></article></main>',{url:'https://test.invalid/#gate',pretendToBeVisual:true});
const w=dom.window;w.scrollTo=()=>{};Object.assign(globalThis,{window:w,document:w.document,localStorage:w.localStorage});
const key='gateblitzz:student:qa:ce',main=document.querySelector('main');
const state={saved:{old:true},solved:{},topicStudy:{seen:{}},civilPapers:{notes:{paper:'local draft'},positions:{paper:12},attempts:{}},aptitude:{answers:{},positions:{original:7},mode:'original'},revisionRoutines:{completed:{}}};
const refs={civil:state.civilPapers,notes:state.civilPapers.notes,apt:state.aptitude,topic:state.topicStudy};
let draws=0,saves=0;w.addEventListener('gateblitzz:progress-saved',()=>saves++);
function draw(){draws++;main.innerHTML='<article><textarea data-ce-notes="paper">'+(state.civilPapers.notes.paper||'')+'</textarea><details><summary>Worked solution</summary>Steps</details></article>';}
const ui=setupCivilLiveProgress(main,{state,storageKey:key,defaultState:{saved:{},solved:{},logs:{},attempts:{},done:{},wrong:{},mocks:[]},draw});
const wait=()=>new Promise(r=>setTimeout(r,220));
const receive=(data,detail={branch:'ce',key})=>{localStorage.setItem(key,JSON.stringify(data));w.dispatchEvent(new w.CustomEvent('gateblitzz:progress-updated',{detail}));};
receive({saved:{remote:true},civilPapers:{notes:{paper:'local draft',other:'remote note'},positions:{paper:2}},aptitude:{answers:{a:1},positions:{original:0},mode:'pyq'}});await wait();
assert.equal(draws,1);assert.equal(saves,0);assert.equal(state.civilPapers,refs.civil);assert.equal(state.civilPapers.notes,refs.notes);assert.equal(state.aptitude,refs.apt);assert.equal(state.topicStudy,refs.topic);assert.deepEqual(state.saved,{remote:true});assert.equal(state.civilPapers.positions.paper,12);assert.equal(state.aptitude.positions.original,7);assert.equal(state.aptitude.mode,'original');assert.equal(state.aptitude.answers.a,1);assert.ok(main.querySelector('details').open);
main.querySelector('textarea').focus();receive({saved:{new:true},civilPapers:{notes:{paper:'local draft',other:'changed remotely'}}});await wait();assert.equal(draws,1,'Typing must not lose its DOM/caret');assert.equal(document.activeElement.value,'local draft');assert.equal(state.civilPapers.notes.other,'changed remotely');main.querySelector('textarea').blur();await wait();assert.equal(draws,2);
// Some browsers omit/bypass bubbling focusout when a different window owns focus.
const editor=main.querySelector('textarea');editor.focus();receive({saved:{missedBlur:true}});await wait();assert.equal(draws,2);
editor.addEventListener('focusout',event=>event.stopPropagation(),{once:true});editor.blur();await new Promise(r=>setTimeout(r,650));assert.equal(draws,3,'Pending repaint must not rely only on a focusout event');
receive({saved:{wrong:true}},{branch:'ec',key});await wait();assert.equal(draws,3,'Other branches ignored');
localStorage.setItem(key,JSON.stringify({saved:{tab:true}}));w.dispatchEvent(new w.StorageEvent('storage',{key,newValue:'updated'}));await wait();assert.equal(draws,4);assert.equal(state.saved.tab,true);
ui.stop();receive({saved:{afterLogout:true}});await wait();assert.equal(draws,4);assert.equal(state.saved.afterLogout,undefined);
const object={a:{old:true},array:[1]};const a=object.a,arr=object.array;replaceProgressInPlace(object,{a:{new:true},array:[2,3]});assert.equal(object.a,a);assert.equal(object.array,arr);assert.deepEqual(object,{a:{new:true},array:[2,3]});replaceProgressInPlace(object,JSON.parse('{"__proto__":{"polluted":true}}'));assert.equal({}.polluted,undefined);
// A test submitted elsewhere must lock immediately even while an answer has focus.
state.civilPapers={attempts:{paper:{finished:false,cursor:1}}};main.innerHTML='<input data-ce-answer="paper">';main.querySelector('input').focus();let finishedDraw=false;
const ui2=setupCivilLiveProgress(main,{state,storageKey:key,defaultState:{},draw(){finishedDraw=state.civilPapers.attempts.paper.finished;main.innerHTML='<p>Submitted</p>';}});
receive({civilPapers:{attempts:{paper:{finished:true,cursor:2}}}});await wait();assert.ok(finishedDraw);ui2.stop();dom.window.close();
console.log('PASS Civil live UI preserves module references, merges remote answers, retains question position and open solutions, defers redraw during typing, resumes on blur, adopts same-browser tab updates, locks submitted tests and stops on logout without save loops');

const practiceState={aptitude:{answers:{},positions:{original:0,pyq:0},mode:'original'},attempts:{},wrong:{},saved:{}};
const apt=setupAptitudeStudy({state:practiceState,save(){},today:()=> '2027-01-02',escape:String,explanation:String,preserveSelection:true});
apt.handleClick({dataset:{action:'apt-select',id:'1'}});practiceState.aptitude.answers[aptitudeQuestions[0].id]=0;
assert.match(apt.render(),/class="choice selected" aria-pressed="true" data-action="apt-select" data-id="1"/);
apt.handleClick({dataset:{action:'apt-submit'}});assert.equal(practiceState.aptitude.answers[aptitudeQuestions[0].id],1);
console.log('PASS Civil unsubmitted aptitude selection survives a remote answer and can still be submitted explicitly');
