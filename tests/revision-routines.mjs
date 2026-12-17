import assert from 'node:assert/strict';
// Browser context is absent during module imports in the existing test harness.
import {periodKey,reminderDue,splitTime,calendarStamp} from '../DRDO-Preparation-Website/dist/revision-routines.js';
assert.equal(periodKey('weekly','2026-12-20'),'2026-12-14');
assert.equal(periodKey('weekly','2026-12-21'),'2026-12-21');
assert.equal(periodKey('monthly','2027-01-01'),'2027-01');
assert.equal(reminderDue('monthly',{enabled:true,day:31,time:'18:00'},'2027-02-28','18:01'),true);
assert.equal(reminderDue('weekly',{enabled:true,day:0,time:'18:00'},'2026-12-20','17:59'),false);
assert.equal(reminderDue('weekly',{enabled:false,day:0,time:'18:00'},'2026-12-20','19:00'),false);
assert.deepEqual(splitTime(Date.parse('2026-12-17T23:59:50+05:30'),Date.parse('2026-12-18T00:00:10+05:30')),{'2026-12-17':10000,'2026-12-18':10000});
console.log('Revision periods, reminders and midnight timer split passed');
const {startStudyClock,automaticMinutes,totalStudyMinutes}=await import('../DRDO-Preparation-Website/dist/revision-routines.js');
const memory=new Map();globalThis.localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)};
Object.defineProperty(globalThis,'navigator',{value:{onLine:true},configurable:true});
const events={},windows={};globalThis.document={visibilityState:'visible',addEventListener:(k,f)=>events[k]=f};globalThis.window={addEventListener:(k,f)=>windows[k]=f};
const originalNow=Date.now,originalInterval=globalThis.setInterval;let now=Date.parse('2026-12-17T10:00:00+05:30');Date.now=()=>now;let interval;globalThis.setInterval=f=>{interval=f;};
startStudyClock({querySelector:()=>null,querySelectorAll:()=>[]});for(let i=0;i<12;i++){now+=5000;interval();}assert.equal(automaticMinutes('2026-12-17'),1);
document.visibilityState='hidden';events.visibilitychange();now+=600000;interval();assert.equal(automaticMinutes('2026-12-17'),1,'hidden time excluded');
document.visibilityState='visible';events.visibilitychange();for(let i=0;i<12;i++){now+=5000;interval();}assert.equal(automaticMinutes('2026-12-17'),2);
windows.pagehide();now+=600000;windows.pageshow();interval();assert.equal(automaticMinutes('2026-12-17'),2,'closed time excluded');
navigator.onLine=false;windows.offline();now+=600000;interval();assert.equal(automaticMinutes('2026-12-17'),2,'offline time excluded');
navigator.onLine=true;windows.online();for(let i=0;i<12;i++){now+=5000;interval();}assert.equal(automaticMinutes('2026-12-17'),3,'online resumes without adding offline gap');
const manualState={logs:{'2026-12-17':{minutes:25}}};assert.equal(totalStudyMinutes(manualState,'2026-12-17'),28);assert.equal(manualState.logs['2026-12-17'].minutes,25,'automatic totals do not overwrite manual minutes');
Date.now=originalNow;globalThis.setInterval=originalInterval;console.log('PASS automatic timer persistence, hidden/offline pause, reconnect and close/reopen');

assert.equal(calendarStamp(new Date('2026-12-17T16:45:54.125Z')),'20261217T164554Z');
